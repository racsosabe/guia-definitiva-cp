# Cómo contribuir

Esta guía mejora cuando más gente la corrige y la amplía, así que toda ayuda cuenta.

## Formas de ayudar

- **Reportar un error o un enlace roto:** abre un *issue* en el repositorio.
- **Actualizar datos de la OPI o el ICPC:** cada edición cambia; si tienes la convocatoria nueva, ayúdanos a actualizar las páginas de [Perú](peru/panorama.md).
- **Escribir un tema:** usa la [plantilla de tema](base/plantilla-tema.md) y toma uno de la lista de pendientes.
- **Proponer problemas:** con una nota de qué enseña cada uno.
- **Compartir tu experiencia:** relatos de quienes pasaron por la OPI o el regional ayudan a los que vienen.

## Flujo de trabajo

1. Hacemos un *fork* del repositorio.
2. Creamos una rama con el tema (`tema/dijkstra`, `fix/enlace-opi`).
3. Escribimos o corregimos en `docs/`.
4. Probamos que el sitio compila:

    ```powershell
    pip install -r requirements.txt
    mkdocs serve
    ```

5. Abrimos un *pull request* describiendo el cambio.

## Criterios para aceptar un cambio

- El código **compila y pasa el ejemplo**.
- Los datos del circuito peruano tienen **fuente enlazada y fecha**.
- Sigue la plantilla de tema y el estilo (español claro, términos técnicos explicados).
- Un tema nuevo lleva su **cabecera** (`autor`, `creado` y, si aplica, `estado`); ver [Cabecera del tema](base/plantilla-tema.md#cabecera-del-tema-metadatos).
- No incluye soluciones completas de problemas de concursos activos o vigentes.

## Idea para el futuro

- Un archivo `datos/` con fechas y requisitos del circuito, para actualizar un solo lugar.
- Una página por país, con el mismo formato que la sección de Perú (olimpiada nacional, regional del ICPC, fuentes oficiales).
- Un mapa de clubes y grupos de entrenamiento por ciudad.
- Traducciones de editoriales de la OPI de años anteriores.
