# La guía definitiva para programación competitiva

Guía en español para entrar a las olimpiadas (IOI) y al ICPC. Está pensada para competidores de Perú (con su circuito como ejemplo concreto: OPI, OII, ICPC), pero es abierta y útil para cualquiera. Gratis y de código abierto.

## Ver el sitio en tu computadora

```powershell
pip install -r requirements.txt
mkdocs serve
```

Abre http://127.0.0.1:8000.

## Publicar en GitHub Pages

1. Crea un repositorio en GitHub y sube esta carpeta a la rama `main`.
2. En *Settings → Pages*, elige como fuente la rama `gh-pages` (se crea sola tras el primer despliegue).
3. Cada `push` a `main` vuelve a publicar el sitio gracias a `.github/workflows/deploy.yml`.
4. Si usas otro usuario o nombre de repositorio, ajusta `site_url`, `repo_url` y `edit_uri` en `mkdocs.yml`.

## Estructura

- `docs/peru/`: el circuito peruano (OPI, OII, ICPC).
- `docs/ioi/` y `docs/icpc/`: los dos tracks.
- `docs/base/`: temas técnicos que usan ambos tracks (use `plantilla-tema.md` para escribir uno nuevo).
- `practica-cpp/`: proyecto CMake para practicar en CLion (no se publica en el sitio).

## Cuentas y progreso (opcional)

Sin configuración, el progreso se guarda en el navegador. Para que cada persona pueda iniciar sesión con Google y tener su progreso en su cuenta, sigue [SETUP-CUENTAS.md](SETUP-CUENTAS.md). Las reglas de seguridad están en `firestore.rules`.
