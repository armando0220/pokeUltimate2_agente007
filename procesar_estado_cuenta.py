#!/usr/bin/env python3
"""
Procesador de Estados de Cuenta → Notion
El Maravillas / OpenClaw - Agente Finanzas
"""
import os
import sys
import json
import re
import argparse
from pathlib import Path
from datetime import datetime

# ─── CONFIGURACIÓN ────────────────────────────────────────────────────────────
NOTION_TOKEN = os.environ.get("NOTION_TOKEN")
DATABASE_ID = "2c621e1b-36f1-816c-9c5e-000be2675f37"
# ──────────────────────────────────────────────────────────────────────────────


def instalar_dependencias():
    import subprocess
    print("📦 Instalando dependencias...")
    subprocess.run([sys.executable, "-m", "pip", "install", "markitdown", "notion-client", "anthropic"])
    print("✅ Dependencias listas\n")


def pdf_a_markdown(ruta_pdf: str) -> str:
    from markitdown import MarkItDown
    print(f"📄 Convirtiendo PDF: {ruta_pdf}")
    md = MarkItDown()
    resultado = md.convert(ruta_pdf)
    print(f"✅ PDF convertido ({len(resultado.text_content)} caracteres)\n")
    return resultado.text_content


def extraer_transacciones(texto_md: str, nombre_archivo: str) -> list[dict]:
    import anthropic
    cliente = anthropic.Anthropic()

    TAMANO_BLOQUE = 80000
    bloques = [texto_md[i:i+TAMANO_BLOQUE] for i in range(0, len(texto_md), TAMANO_BLOQUE)]
    total_bloques = len(bloques)
    print(f"🤖 Extrayendo transacciones con IA ({total_bloques} bloque(s) de texto)...")

    todas = []
    for idx, bloque in enumerate(bloques, 1):
        print(f"   → Procesando bloque {idx}/{total_bloques}...")
        prompt = f"""Eres un experto en análisis de estados de cuenta bancarios mexicanos (BBVA y similares).
Se te proporciona un fragmento de un estado de cuenta en formato markdown.
Extrae TODAS las transacciones individuales y devuelve ÚNICAMENTE un JSON válido, sin texto adicional.
Si no hay transacciones en este fragmento, devuelve un arreglo vacío: []

Formato requerido:
[
  {{
    "fecha": "YYYY-MM-DD",
    "dia_del_mes": "YYYY-MM-DD",
    "descripcion_original": "texto exacto de la transacción",
    "cargo": 0.00,
    "abono": 0.00,
    "transaccion": "Cargo" o "Abono"
  }}
]

Reglas:
- fecha y dia_del_mes deben ser el mismo valor en formato YYYY-MM-DD
- cargo: monto si es un egreso, 0 si no aplica
- abono: monto si es un ingreso, 0 si no aplica
- transaccion: "Cargo" si es egreso, "Abono" si es ingreso
- Ignora líneas de saldo, totales o encabezados
- Si el año no aparece, inferirlo del período del estado de cuenta

Fragmento del estado de cuenta:
{bloque}
"""
        respuesta = cliente.messages.create(
            model="claude-sonnet-4-5",
            max_tokens=16000,
            messages=[{"role": "user", "content": prompt}]
        )
        raw = respuesta.content[0].text.strip()
        raw = re.sub(r"^```json\s*", "", raw)
        raw = re.sub(r"^```\s*", "", raw)
        raw = re.sub(r"\s*```$", "", raw)
        parcial = json.loads(raw)
        todas.extend(parcial)

    print(f"✅ {len(todas)} transacciones extraídas en total\n")
    return todas


def subir_a_notion(transacciones: list[dict], nombre_archivo: str):
    from notion_client import Client
    notion = Client(auth=NOTION_TOKEN)
    print(f"☁️  Subiendo {len(transacciones)} registros a Notion...")
    exitosos = 0
    errores = 0

    for i, tx in enumerate(transacciones):
        try:
            propiedades = {
                "Fecha": {
                    "date": {"start": tx["fecha"]}
                },
                "Día del Mes": {
                    "date": {"start": tx["dia_del_mes"]}
                },
                "Transacción": {
                    "select": {"name": tx["transaccion"]}
                },
                "Descripción original": {
                    "rich_text": [{"text": {"content": tx["descripcion_original"][:2000]}}]
                },
                "Documento": {
                    "rich_text": [{"text": {"content": nombre_archivo}}]
                }
            }
            # Solo agregar Cargo si tiene valor
            if tx.get("cargo", 0) > 0:
                propiedades["Cargo"] = {"number": float(tx["cargo"])}
            # Solo agregar Abono si tiene valor
            if tx.get("abono", 0) > 0:
                propiedades["Abono"] = {"number": float(tx["abono"])}

            notion.pages.create(
                parent={"database_id": DATABASE_ID},
                properties=propiedades
            )
            exitosos += 1
            # Progreso cada 10 registros
            if (i + 1) % 10 == 0:
                print(f"   → {i+1}/{len(transacciones)} subidos...")
        except Exception as e:
            errores += 1
            print(f"   ⚠️  Error en transacción {i+1}: {e}")

    print(f"\n✅ Completado: {exitosos} registros subidos, {errores} errores")


def procesar(ruta_pdf: str):
    if not NOTION_TOKEN:
        print("❌ ERROR: La variable NOTION_TOKEN no está configurada en el entorno.")
        print("   Ve a Claude Code → entorno 'estados-de-cuenta' → Variables de entorno")
        sys.exit(1)

    if not Path(ruta_pdf).exists():
        print(f"❌ ERROR: No se encontró el archivo: {ruta_pdf}")
        sys.exit(1)

    nombre_archivo = Path(ruta_pdf).name
    print(f"\n{'='*50}")
    print(f"🏦 PROCESANDO: {nombre_archivo}")
    print(f"{'='*50}\n")

    texto = pdf_a_markdown(ruta_pdf)
    transacciones = extraer_transacciones(texto, nombre_archivo)
    subir_a_notion(transacciones, nombre_archivo)
    print(f"\n🎉 ¡Listo! Estado de cuenta '{nombre_archivo}' procesado correctamente.")


if __name__ == "__main__":
    instalar_dependencias()
    parser = argparse.ArgumentParser(description="Procesa un estado de cuenta PDF y lo sube a Notion")
    parser.add_argument("pdf", help="Ruta al archivo PDF del estado de cuenta")
    args = parser.parse_args()
    procesar(args.pdf)
