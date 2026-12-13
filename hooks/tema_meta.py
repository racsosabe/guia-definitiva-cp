"""Cabecera de metadatos para los temas de la guía.

Una página se considera "tema" si en su cabecera YAML (front matter) tiene `creado`.
Se muestra justo debajo del título (H1) con:

  autor          quién escribió el tema (texto o lista)             -> front matter
  colaboradores  quién lo ha mejorado después (texto o lista)       -> front matter (opcional)
  creado         fecha de creación, AAAA-MM-DD                      -> front matter
  actualizado    fecha de última actualización, AAAA-MM-DD          -> front matter (opcional);
                 si falta, se toma de la última fecha de commit en git
                 y, si no hay git, se usa `creado`
  estado         borrador | revisado                                -> front matter (opcional)
  nivel          texto libre, por ejemplo "Nivel 1 · Temas básicos" -> front matter (opcional)
  silabo         códigos del sílabo de la IOI, por ejemplo "AL3a, DS5"  -> front matter (opcional);
                 en temas que no están en el sílabo: "Fuera del sílabo"

Las páginas que muestran el contenido de otra (`incluye:`, ver `incluir_contenido.py`) heredan estos
datos de la página original.

El tiempo de lectura se calcula solo a partir del texto de la página.
"""

import html
import math
import re
import subprocess
from pathlib import Path

MESES = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"]

ESTADOS = {
    "borrador": ("Borrador", "Aún sin revisión de la comunidad"),
    "revisado": ("Revisado", "Revisado por la comunidad"),
}

_FENCE = re.compile(r"```.*?```", re.S)
_H1 = re.compile(r"^# .+$", re.M)


def _fecha(valor):
    """Devuelve 'AAAA-MM-DD' a partir de una fecha YAML o de un texto; None si no hay."""
    if not valor:
        return None
    texto = str(valor).strip()[:10]
    return texto if re.fullmatch(r"\d{4}-\d{2}-\d{2}", texto) else None


def _bonita(iso):
    anio, mes, dia = iso.split("-")
    return f"{int(dia)} {MESES[int(mes) - 1]} {anio}"


def _fecha_git(archivo, raiz):
    """Fecha (AAAA-MM-DD) del último commit que tocó el archivo, o None."""
    try:
        salida = subprocess.run(
            ["git", "log", "-1", "--date=short", "--format=%ad", "--", str(archivo)],
            cwd=raiz, capture_output=True, text=True, timeout=10,
        ).stdout.strip()
        return _fecha(salida)
    except Exception:
        return None


def _lista(valor):
    if not valor:
        return []
    if isinstance(valor, (list, tuple)):
        return [str(v).strip() for v in valor if str(v).strip()]
    return [str(valor).strip()]


def _minutos(markdown):
    """Tiempo de lectura aproximado: ~180 palabras/min de texto y ~30 líneas/min de código."""
    codigo = sum(b.count("\n") for b in _FENCE.findall(markdown))
    palabras = len(_FENCE.sub(" ", markdown).split())
    return max(1, math.ceil(palabras / 180 + codigo / 30))


def _item(etiqueta, valor_html):
    return (
        f'<span class="tema-meta__item"><span class="tema-meta__k">{etiqueta}</span>'
        f'<span class="tema-meta__v">{valor_html}</span></span>'
    )


def on_page_markdown(markdown, page, config, files, **kwargs):
    meta = page.meta or {}
    creado = _fecha(meta.get("creado"))
    if not creado:
        return markdown

    raiz = Path(config["config_file_path"]).parent
    archivo = meta.get("_fuente") or page.file.abs_src_path  # páginas que incluyen a otra: usa el original
    actualizado = _fecha(meta.get("actualizado")) or _fecha_git(archivo, raiz) or creado
    if actualizado < creado:
        actualizado = creado

    e = html.escape
    items = []
    if meta.get("nivel"):
        items.append(_item("Nivel", e(str(meta["nivel"]))))
    if meta.get("silabo"):
        items.append(_item("Sílabo IOI", e(str(meta["silabo"]))))
    autores = _lista(meta.get("autor"))
    if autores:
        items.append(_item("Autor" if len(autores) == 1 else "Autores", e(", ".join(autores))))
    colab = _lista(meta.get("colaboradores"))
    if colab:
        items.append(_item("Colaboran", e(", ".join(colab))))
    items.append(_item("Creado", e(_bonita(creado))))
    items.append(_item("Actualizado", e(_bonita(actualizado))))
    items.append(_item("Lectura", f"≈ {_minutos(markdown)} min"))

    estado = str(meta.get("estado", "")).strip().lower()
    if estado in ESTADOS:
        nombre, ayuda = ESTADOS[estado]
        items.append(
            f'<span class="tema-meta__estado tema-meta__estado--{estado}" title="{e(ayuda)}">{e(nombre)}</span>'
        )

    cabecera = '<div class="tema-meta">' + "".join(items) + "</div>"
    # Se inserta justo debajo del primer título; el HTML en bloque necesita líneas en blanco alrededor.
    return _H1.sub(lambda m: m.group(0) + "\n\n" + cabecera + "\n", markdown, count=1)
