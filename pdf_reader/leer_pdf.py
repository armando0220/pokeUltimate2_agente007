#!/usr/bin/env python3
"""
Lee PDFs con MarkItDown y usa Claude para responder preguntas sobre el contenido.

Uso:
    python leer_pdf.py documento.pdf
    python leer_pdf.py documento.pdf --pregunta "¿De qué trata este documento?"
    python leer_pdf.py documento.pdf --solo-markdown   # Solo convierte a Markdown sin Claude
"""

import argparse
import os
import sys
from pathlib import Path

from markitdown import MarkItDown
import anthropic


def convertir_pdf_a_markdown(ruta_pdf: str) -> str:
    """Convierte un PDF a texto Markdown usando MarkItDown."""
    md = MarkItDown()
    resultado = md.convert(ruta_pdf)
    return resultado.text_content


def preguntar_sobre_pdf(contenido_markdown: str, pregunta: str, nombre_archivo: str) -> str:
    """Usa Claude para responder una pregunta sobre el contenido del PDF."""
    client = anthropic.Anthropic()

    system_prompt = f"""Eres un asistente experto en análisis de documentos.
Se te proporcionará el contenido de un documento llamado "{nombre_archivo}" convertido a Markdown.
Responde las preguntas del usuario basándote únicamente en el contenido del documento.
Si la información no está en el documento, dilo claramente."""

    with client.messages.stream(
        model="claude-opus-4-6",
        max_tokens=4096,
        thinking={"type": "adaptive"},
        system=[
            {
                "type": "text",
                "text": system_prompt,
            },
            {
                "type": "text",
                "text": f"## Contenido del documento:\n\n{contenido_markdown}",
                "cache_control": {"type": "ephemeral"},
            },
        ],
        messages=[
            {"role": "user", "content": pregunta}
        ],
    ) as stream:
        respuesta = ""
        for event in stream:
            if event.type == "content_block_delta":
                if event.delta.type == "text_delta":
                    print(event.delta.text, end="", flush=True)
                    respuesta += event.delta.text
        print()  # Nueva línea al terminar

    return respuesta


def sesion_interactiva(contenido_markdown: str, nombre_archivo: str):
    """Modo interactivo: hace múltiples preguntas sobre el mismo PDF."""
    client = anthropic.Anthropic()

    print(f"\n✅ PDF convertido. Ahora puedes hacer preguntas sobre '{nombre_archivo}'.")
    print("   Escribe 'salir' para terminar.\n")

    historial = []

    system_prompt = f"""Eres un asistente experto en análisis de documentos.
Se te proporcionará el contenido de un documento llamado "{nombre_archivo}" convertido a Markdown.
Responde las preguntas del usuario basándote únicamente en el contenido del documento.
Si la información no está en el documento, dilo claramente.
Mantén el contexto de la conversación para respuestas de seguimiento."""

    system_con_cache = [
        {
            "type": "text",
            "text": system_prompt,
        },
        {
            "type": "text",
            "text": f"## Contenido del documento:\n\n{contenido_markdown}",
            "cache_control": {"type": "ephemeral"},  # Cache el PDF para ahorrar costos
        },
    ]

    while True:
        pregunta = input("📖 Tu pregunta: ").strip()

        if pregunta.lower() in ("salir", "exit", "quit", "q"):
            print("¡Hasta luego!")
            break

        if not pregunta:
            continue

        historial.append({"role": "user", "content": pregunta})

        print("\n🤖 Claude: ", end="")

        with client.messages.stream(
            model="claude-opus-4-6",
            max_tokens=4096,
            thinking={"type": "adaptive"},
            system=system_con_cache,
            messages=historial,
        ) as stream:
            respuesta = ""
            for event in stream:
                if event.type == "content_block_delta":
                    if event.delta.type == "text_delta":
                        print(event.delta.text, end="", flush=True)
                        respuesta += event.delta.text
            print("\n")

        historial.append({"role": "assistant", "content": respuesta})


def main():
    parser = argparse.ArgumentParser(
        description="Lee PDFs con MarkItDown y usa Claude para analizarlos"
    )
    parser.add_argument("pdf", help="Ruta al archivo PDF")
    parser.add_argument(
        "--pregunta", "-p",
        help="Pregunta específica sobre el PDF (modo no interactivo)",
        default=None,
    )
    parser.add_argument(
        "--solo-markdown", "-m",
        action="store_true",
        help="Solo convierte el PDF a Markdown sin usar Claude",
    )
    parser.add_argument(
        "--guardar", "-g",
        help="Guarda el Markdown en un archivo .md",
        default=None,
    )

    args = parser.parse_args()

    # Verificar que el archivo existe
    ruta_pdf = Path(args.pdf)
    if not ruta_pdf.exists():
        print(f"❌ Error: No se encontró el archivo '{args.pdf}'")
        sys.exit(1)

    if not ruta_pdf.suffix.lower() == ".pdf":
        print(f"⚠️  Advertencia: El archivo no tiene extensión .pdf, pero se intentará procesar.")

    # Convertir PDF a Markdown
    print(f"📄 Convirtiendo '{ruta_pdf.name}' a Markdown...")
    try:
        contenido = convertir_pdf_a_markdown(str(ruta_pdf))
    except Exception as e:
        print(f"❌ Error al convertir el PDF: {e}")
        sys.exit(1)

    if not contenido.strip():
        print("⚠️  El PDF parece estar vacío o no contiene texto extraíble.")
        sys.exit(1)

    print(f"✅ Conversión exitosa ({len(contenido)} caracteres)")

    # Guardar Markdown si se solicitó
    if args.guardar:
        ruta_salida = Path(args.guardar)
        ruta_salida.write_text(contenido, encoding="utf-8")
        print(f"💾 Markdown guardado en '{ruta_salida}'")

    # Modo solo Markdown: mostrar el contenido y salir
    if args.solo_markdown:
        print("\n" + "=" * 60)
        print(contenido)
        return

    # Verificar que hay API key de Anthropic
    if not os.environ.get("ANTHROPIC_API_KEY"):
        print("\n⚠️  No se encontró ANTHROPIC_API_KEY.")
        print("   Agrega tu clave con: export ANTHROPIC_API_KEY='tu-clave'")
        print("\n   Mostrando el Markdown extraído:\n")
        print("=" * 60)
        print(contenido[:3000])
        if len(contenido) > 3000:
            print(f"\n... (y {len(contenido) - 3000} caracteres más)")
        return

    # Modo pregunta única
    if args.pregunta:
        print(f"\n🤖 Claude respondiendo: '{args.pregunta}'\n")
        preguntar_sobre_pdf(contenido, args.pregunta, ruta_pdf.name)
    else:
        # Modo interactivo por defecto
        sesion_interactiva(contenido, ruta_pdf.name)


if __name__ == "__main__":
    main()
