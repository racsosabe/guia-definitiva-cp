"""Páginas que muestran el contenido de otra, sin copiarlo.

Un tema puede estar en dos tracks (por ejemplo, Dijkstra en el IOI y en el ICPC). Para que haya un
solo texto, la página del segundo track es un archivo casi vacío con esta cabecera YAML:

    ---
    title: Caminos mínimos: Dijkstra
    incluye: ioi/nivel-2/dijkstra.md
    nivel: "Nivel 1 · Temas básicos"
    ---

Al construir el sitio, el cuerpo de `incluye` se muestra directamente en esa página (no es un
enlace). Se aplica lo siguiente:

  - Se descarta la cabecera YAML de la fuente, pero se toman de ella `autor`, `colaboradores`,
    `creado`, `actualizado` y `estado` para la cabecera del tema. `nivel` y `title` los define la
    página que incluye; `silabo` no se copia, porque es del sílabo de la IOI.
  - Los enlaces relativos del texto se reescriben para que sigan funcionando desde la nueva
    ubicación. Si el destino también tiene una página en este track, el enlace va a esa página,
    para que quien lee no cambie de track sin querer.
  - Los bloques de código no se tocan.

Este hook debe ir ANTES de `tema_meta.py` en `mkdocs.yml`, porque la cabecera usa esos datos.
"""

import posixpath
import re
from pathlib import Path

import yaml

_FM = re.compile(r"\A---\r?\n(.*?)\r?\n---\r?\n", re.S)
_ENLACE = re.compile(r"(\]\()([^)\s]+)(\))")
_ABSOLUTO = re.compile(r"^([a-zA-Z][a-zA-Z0-9+.-]*:|#|/)")
_CODIGO = re.compile(r"(```.*?```)", re.S)

# fuente ("ioi/nivel-2/dijkstra.md") -> página que la incluye ("icpc/nivel-1/dijkstra.md")
_ESPEJO = {}


def _separar(texto):
    """Devuelve (metadatos, cuerpo) de un archivo Markdown con cabecera YAML opcional."""
    m = _FM.match(texto)
    if not m:
        return {}, texto
    try:
        meta = yaml.safe_load(m.group(1)) or {}
    except yaml.YAMLError:
        meta = {}
    return meta, texto[m.end():]


def on_files(files, config, **kwargs):
    _ESPEJO.clear()
    for f in files.documentation_pages():
        try:
            with open(f.abs_src_path, encoding="utf-8") as fh:
                inicio = fh.read(2000)
        except OSError:
            continue
        meta, _ = _separar(inicio)
        fuente = meta.get("incluye") if isinstance(meta, dict) else None
        if fuente:
            _ESPEJO[posixpath.normpath(str(fuente))] = f.src_uri
    return files


def _reescribir(cuerpo, origen_dir, destino_dir):
    def arreglar(m):
        destino = m.group(2)
        if _ABSOLUTO.match(destino):
            return m.group(0)
        ruta, _, ancla = destino.partition("#")
        if not ruta:
            return m.group(0)
        absoluta = posixpath.normpath(posixpath.join(origen_dir, ruta))
        absoluta = _ESPEJO.get(absoluta, absoluta)
        relativa = posixpath.relpath(absoluta, destino_dir)
        return m.group(1) + relativa + ("#" + ancla if ancla else "") + m.group(3)

    partes = _CODIGO.split(cuerpo)
    for i in range(0, len(partes), 2):  # los índices pares están fuera de los bloques de código
        partes[i] = _ENLACE.sub(arreglar, partes[i])
    return "".join(partes)


def on_page_markdown(markdown, page, config, files, **kwargs):
    meta = page.meta or {}
    fuente = meta.get("incluye")
    if not fuente:
        return markdown
    fuente = posixpath.normpath(str(fuente))
    origen = Path(config["docs_dir"]) / fuente
    if not origen.is_file():
        raise FileNotFoundError(f"{page.file.src_uri}: 'incluye' apunta a un archivo que no existe: {fuente}")

    meta_fuente, cuerpo = _separar(origen.read_text(encoding="utf-8"))
    for clave in ("autor", "colaboradores", "creado", "actualizado", "estado"):
        if clave in meta_fuente and clave not in meta:
            meta[clave] = meta_fuente[clave]
    meta["_fuente"] = str(origen)  # para que la fecha de actualización salga del archivo original

    cuerpo = _reescribir(cuerpo, posixpath.dirname(fuente), posixpath.dirname(page.file.src_uri))
    extra = markdown.strip()
    return (extra + "\n\n" if extra else "") + cuerpo
