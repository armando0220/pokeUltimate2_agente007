#!/usr/bin/env python3
"""
Lee estados de cuenta bancarios en PDF y los sube a Notion.

╔══════════════════════════════════════════════════════════════════╗
║  CONFIGURACIÓN (una sola vez)                                    ║
║                                                                  ║
║  1. Crea una integración en notion.so/my-integrations            ║
║     → Guarda el "Internal Integration Token"                     ║
║                                                                  ║
║  2. Comparte tu página de Notion con esa integración             ║
║     → Abre la página → ··· → Connections → agrega tu integración ║
║                                                                  ║
║  3. Copia el ID de tu página de Notion:                          ║
║     URL: notion.so/Mi-Pagina-abc123def456...                     ║
║     ID  = los últimos 32 caracteres de la URL                    ║
║                                                                  ║
║  4. Configura las variables de entorno:                          ║
║     export ANTHROPIC_API_KEY="sk-ant-..."                        ║
║     export NOTION_API_KEY="secret_..."                           ║
║     export NOTION_PAGE_ID="abc123def456..."                      ║
╚══════════════════════════════════════════════════════════════════╝

Uso:
    python estado_cuenta.py enero.pdf
    python estado_cuenta.py enero.pdf --pagina "abc123..."
    python estado_cuenta.py enero.pdf --bd-id  "def456..."   ← agrega a BD existente
    python estado_cuenta.py enero.pdf --preview              ← muestra datos sin subir
"""

import argparse
import json
import os
import sys
from pathlib import Path

from markitdown import MarkItDown
import anthropic
from notion_client import Client as NotionClient
from notion_client.errors import APIResponseError


# ─── Schema JSON para extracción estructurada ─────────────────────────────────

SCHEMA_ESTADO_CUENTA = {
    "type": "object",
    "additionalProperties": False,
    "required": ["banco", "cuenta_ultimos_4", "periodo_inicio", "periodo_fin", "transacciones"],
    "properties": {
        "banco": {
            "type": "string",
            "description": "Nombre del banco (ej: Banamex, BBVA, Santander, HSBC)"
        },
        "cuenta_ultimos_4": {
            "type": "string",
            "description": "Solo los últimos 4 dígitos del número de cuenta o tarjeta"
        },
        "periodo_inicio": {
            "type": "string",
            "description": "Fecha de inicio del periodo en formato YYYY-MM-DD"
        },
        "periodo_fin": {
            "type": "string",
            "description": "Fecha de fin del periodo en formato YYYY-MM-DD"
        },
        "saldo_inicial": {
            "anyOf": [{"type": "number"}, {"type": "null"}],
            "description": "Saldo al inicio del periodo (número sin comas ni signos)"
        },
        "saldo_final": {
            "anyOf": [{"type": "number"}, {"type": "null"}],
            "description": "Saldo al final del periodo (número sin comas ni signos)"
        },
        "transacciones": {
            "type": "array",
            "description": "Lista completa de todas las transacciones del periodo",
            "items": {
                "type": "object",
                "additionalProperties": False,
                "required": ["fecha", "descripcion"],
                "properties": {
                    "fecha": {
                        "type": "string",
                        "description": "Fecha de la transacción en formato YYYY-MM-DD"
                    },
                    "descripcion": {
                        "type": "string",
                        "description": "Descripción o concepto de la transacción"
                    },
                    "cargo": {
                        "anyOf": [{"type": "number"}, {"type": "null"}],
                        "description": "Monto debitado/cargado como número positivo. Null si es abono."
                    },
                    "abono": {
                        "anyOf": [{"type": "number"}, {"type": "null"}],
                        "description": "Monto acreditado/abonado como número positivo. Null si es cargo."
                    },
                    "saldo": {
                        "anyOf": [{"type": "number"}, {"type": "null"}],
                        "description": "Saldo de la cuenta después de esta transacción"
                    },
                    "referencia": {
                        "anyOf": [{"type": "string"}, {"type": "null"}],
                        "description": "Número de referencia o folio si aparece en el estado"
                    }
                }
            }
        }
    }
}


# ─── Paso 1: PDF → Markdown ───────────────────────────────────────────────────

def pdf_a_markdown(ruta: str) -> str:
    """Convierte un PDF a texto Markdown usando MarkItDown."""
    md = MarkItDown()
    resultado = md.convert(ruta)
    return resultado.text_content


# ─── Paso 2: Markdown → Datos estructurados con Claude ───────────────────────

PROMPT_EXTRACCION = """Eres un experto en análisis de estados de cuenta bancarios.
Tu tarea es extraer TODAS las transacciones del estado de cuenta proporcionado.

Reglas importantes:
- Extrae ABSOLUTAMENTE TODAS las transacciones, sin omitir ninguna
- Las fechas deben estar en formato YYYY-MM-DD
- Los montos son números positivos sin comas ni signos de moneda (ej: 1234.56)
- "cargo" = dinero que SALIÓ de la cuenta (pago, compra, retiro, transferencia enviada)
- "abono" = dinero que ENTRÓ a la cuenta (depósito, transferencia recibida, devolución)
- Una transacción tiene cargo O abono, nunca ambos
- Solo incluye los últimos 4 dígitos del número de cuenta
- Si un campo opcional no aparece en el estado, devuelve null"""

def extraer_datos(markdown: str, nombre_archivo: str) -> dict:
    """Usa Claude para extraer transacciones y metadata del estado de cuenta."""
    client = anthropic.Anthropic()

    response = client.messages.create(
        model="claude-opus-4-6",
        max_tokens=8192,
        system=[
            {
                "type": "text",
                "text": PROMPT_EXTRACCION,
            },
            {
                # El contenido del PDF se cachea para ahorrar en llamadas repetidas
                "type": "text",
                "text": f"Archivo: {nombre_archivo}\n\n{markdown}",
                "cache_control": {"type": "ephemeral"},
            },
        ],
        messages=[
            {
                "role": "user",
                "content": "Extrae todos los datos y transacciones de este estado de cuenta.",
            }
        ],
        output_config={
            "format": {
                "type": "json_schema",
                "schema": SCHEMA_ESTADO_CUENTA,
            }
        },
    )

    texto = next(b.text for b in response.content if b.type == "text")
    return json.loads(texto)


# ─── Paso 3: Crear / encontrar base de datos en Notion ───────────────────────

def nombre_bd(estado: dict) -> str:
    """Genera el nombre de la base de datos: 'BBVA ****1234 — 2025-01'"""
    mes_anio = estado["periodo_inicio"][:7]
    return f"{estado['banco']} ****{estado['cuenta_ultimos_4']} — {mes_anio}"


SCHEMA_BD_NOTION = {
    "Descripción":  {"title": {}},
    "Fecha":        {"date": {}},
    "Cargo":        {"number": {"format": "number"}},
    "Abono":        {"number": {"format": "number"}},
    "Saldo":        {"number": {"format": "number"}},
    "Tipo":         {"select": {
        "options": [
            {"name": "Cargo",  "color": "red"},
            {"name": "Abono",  "color": "green"},
        ]
    }},
    "Referencia":   {"rich_text": {}},
    "Banco":        {"select": {}},
}


def buscar_bd(notion: NotionClient, estado: dict) -> str | None:
    """Busca si ya existe una base de datos con el mismo nombre."""
    nombre = nombre_bd(estado)
    try:
        resultados = notion.search(
            query=nombre,
            filter={"value": "database", "property": "object"},
        )
        for item in resultados.get("results", []):
            titulo = item.get("title", [])
            if titulo and titulo[0].get("plain_text") == nombre:
                return item["id"]
    except APIResponseError:
        pass
    return None


def crear_bd(notion: NotionClient, page_id: str, estado: dict) -> str:
    """Crea una nueva base de datos en Notion para este estado de cuenta."""
    result = notion.databases.create(
        parent={"type": "page_id", "page_id": page_id},
        title=[{"type": "text", "text": {"content": nombre_bd(estado)}}],
        properties=SCHEMA_BD_NOTION,
    )
    return result["id"]


# ─── Paso 4: Subir transacciones ─────────────────────────────────────────────

def subir_transacciones(notion: NotionClient, db_id: str, estado: dict):
    """Inserta cada transacción como una fila en la base de datos de Notion."""
    txs = estado["transacciones"]
    total = len(txs)
    errores = 0

    for i, tx in enumerate(txs, 1):
        # Determinar tipo (Cargo / Abono)
        if tx.get("cargo") is not None:
            tipo = "Cargo"
        elif tx.get("abono") is not None:
            tipo = "Abono"
        else:
            tipo = None

        props = {
            "Descripción": {
                "title": [{"text": {"content": tx["descripcion"][:200]}}]
            },
            "Banco": {
                "select": {"name": estado["banco"]}
            },
        }

        if tx.get("fecha"):
            props["Fecha"] = {"date": {"start": tx["fecha"]}}
        if tx.get("cargo") is not None:
            props["Cargo"] = {"number": tx["cargo"]}
        if tx.get("abono") is not None:
            props["Abono"] = {"number": tx["abono"]}
        if tx.get("saldo") is not None:
            props["Saldo"] = {"number": tx["saldo"]}
        if tipo:
            props["Tipo"] = {"select": {"name": tipo}}
        if tx.get("referencia"):
            props["Referencia"] = {
                "rich_text": [{"text": {"content": str(tx["referencia"])[:200]}}]
            }

        try:
            notion.pages.create(
                parent={"database_id": db_id},
                properties=props,
            )
            desc_corta = tx["descripcion"][:45]
            print(f"  [{i:>4}/{total}] ✅ {tx.get('fecha', '??-??-??')} | {desc_corta:<45}", end="\r")
        except APIResponseError as e:
            errores += 1
            print(f"\n  ⚠️  Error en transacción {i}: {e.message}")

    estado_final = "con errores" if errores else "correctamente"
    print(f"\n  📌 {total - errores}/{total} transacciones subidas {estado_final}.")
    if errores:
        print(f"  ⚠️  {errores} transacciones fallaron. Revisa los mensajes de error.")


# ─── Preview (sin subir a Notion) ────────────────────────────────────────────

def mostrar_preview(estado: dict):
    """Muestra los datos extraídos sin subir a Notion."""
    txs = estado["transacciones"]

    print(f"\n{'═' * 60}")
    print(f"  Banco:         {estado['banco']}")
    print(f"  Cuenta:        ****{estado['cuenta_ultimos_4']}")
    print(f"  Periodo:       {estado['periodo_inicio']} → {estado['periodo_fin']}")
    if estado.get("saldo_inicial") is not None:
        print(f"  Saldo inicial: ${estado['saldo_inicial']:>12,.2f}")
    if estado.get("saldo_final") is not None:
        print(f"  Saldo final:   ${estado['saldo_final']:>12,.2f}")
    print(f"  Transacciones: {len(txs)}")
    print(f"{'═' * 60}\n")

    # Primeras 10 transacciones como muestra
    muestra = txs[:10]
    print(f"  {'FECHA':<12} {'TIPO':<7} {'MONTO':>12}  DESCRIPCIÓN")
    print(f"  {'-'*12} {'-'*7} {'-'*12}  {'-'*35}")
    for tx in muestra:
        if tx.get("cargo") is not None:
            tipo = "Cargo"
            monto = f"-${tx['cargo']:>10,.2f}"
        elif tx.get("abono") is not None:
            tipo = "Abono"
            monto = f"+${tx['abono']:>10,.2f}"
        else:
            tipo = "?"
            monto = f"{'?':>12}"
        print(f"  {tx.get('fecha', '?'): <12} {tipo:<7} {monto}  {tx['descripcion'][:35]}")

    if len(txs) > 10:
        print(f"\n  ... y {len(txs) - 10} transacciones más.")
    print()


# ─── Main ─────────────────────────────────────────────────────────────────────

def main():
    parser = argparse.ArgumentParser(
        description="Lee un estado de cuenta PDF y lo sube a Notion",
        formatter_class=argparse.RawDescriptionHelpFormatter,
    )
    parser.add_argument("pdf", help="Ruta al estado de cuenta en PDF")
    parser.add_argument(
        "--pagina", "-p",
        help="ID de la página de Notion donde crear la BD (o usa NOTION_PAGE_ID)",
        default=None,
    )
    parser.add_argument(
        "--bd-id", "-b",
        help="ID de una base de datos Notion existente (agrega las transacciones a ella)",
        default=None,
    )
    parser.add_argument(
        "--preview",
        action="store_true",
        help="Solo muestra los datos extraídos sin subir a Notion",
    )
    args = parser.parse_args()

    # ── Verificar entorno ──────────────────────────────────────────────────────
    if not os.environ.get("ANTHROPIC_API_KEY"):
        print("❌ Falta: export ANTHROPIC_API_KEY='sk-ant-...'")
        sys.exit(1)

    if not args.preview:
        if not os.environ.get("NOTION_API_KEY"):
            print("❌ Falta: export NOTION_API_KEY='secret_...'")
            sys.exit(1)

        page_id = args.pagina or os.environ.get("NOTION_PAGE_ID")
        if not page_id and not args.bd_id:
            print("❌ Indica --pagina, --bd-id, o define NOTION_PAGE_ID")
            print("   export NOTION_PAGE_ID='abc123def456...'")
            sys.exit(1)
    else:
        page_id = None

    ruta = Path(args.pdf)
    if not ruta.exists():
        print(f"❌ Archivo no encontrado: {args.pdf}")
        sys.exit(1)

    # ── Paso 1: PDF → Markdown ────────────────────────────────────────────────
    print(f"\n📄 [1/4] Leyendo '{ruta.name}' con MarkItDown...")
    try:
        markdown = pdf_a_markdown(str(ruta))
    except Exception as e:
        print(f"❌ Error al leer el PDF: {e}")
        sys.exit(1)

    if not markdown.strip():
        print("❌ El PDF no contiene texto extraíble (¿es un PDF escaneado?).")
        sys.exit(1)
    print(f"   {len(markdown):,} caracteres extraídos ✅")

    # ── Paso 2: Extraer datos con Claude ─────────────────────────────────────
    print("🤖 [2/4] Extrayendo transacciones con Claude Opus...")
    try:
        estado = extraer_datos(markdown, ruta.name)
    except json.JSONDecodeError as e:
        print(f"❌ Claude devolvió un JSON inválido: {e}")
        sys.exit(1)
    except Exception as e:
        print(f"❌ Error al extraer datos: {e}")
        sys.exit(1)

    n_tx = len(estado.get("transacciones", []))
    print(f"   Banco:         {estado.get('banco', '?')}")
    print(f"   Cuenta:        ****{estado.get('cuenta_ultimos_4', '????')}")
    print(f"   Periodo:       {estado.get('periodo_inicio', '?')} → {estado.get('periodo_fin', '?')}")
    if estado.get("saldo_inicial") is not None:
        print(f"   Saldo inicial: ${estado['saldo_inicial']:,.2f}")
    if estado.get("saldo_final") is not None:
        print(f"   Saldo final:   ${estado['saldo_final']:,.2f}")
    print(f"   Transacciones: {n_tx} ✅")

    if n_tx == 0:
        print("⚠️  No se encontraron transacciones. ¿Es realmente un estado de cuenta?")
        sys.exit(1)

    # ── Preview ───────────────────────────────────────────────────────────────
    if args.preview:
        print("\n👁️  [PREVIEW] Datos extraídos (no se sube a Notion):")
        mostrar_preview(estado)
        print("   Usa sin --preview para subir a Notion.")
        return

    # ── Paso 3: Base de datos en Notion ───────────────────────────────────────
    notion = NotionClient(auth=os.environ["NOTION_API_KEY"])

    print("📊 [3/4] Preparando base de datos en Notion...")
    if args.bd_id:
        db_id = args.bd_id
        print(f"   Usando base de datos existente: {db_id[:8]}...")
    else:
        db_id = buscar_bd(notion, estado)
        if db_id:
            print(f"   Base de datos encontrada: {nombre_bd(estado)}")
        else:
            try:
                db_id = crear_bd(notion, page_id, estado)
                print(f"   Base de datos creada: {nombre_bd(estado)} ✅")
            except APIResponseError as e:
                print(f"❌ Error al crear la base de datos en Notion: {e.message}")
                print("   Verifica que compartiste la página con tu integración.")
                sys.exit(1)

    # ── Paso 4: Subir transacciones ───────────────────────────────────────────
    print(f"⬆️  [4/4] Subiendo {n_tx} transacciones a Notion...")
    subir_transacciones(notion, db_id, estado)

    print(f"\n🎉 ¡Listo! '{ruta.name}' subido a Notion.")
    print(f"   BD ID: {db_id}\n")


if __name__ == "__main__":
    main()
