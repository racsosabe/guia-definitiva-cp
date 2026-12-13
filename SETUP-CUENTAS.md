# Activar las cuentas (Firebase, plan gratuito)

Esta guía funciona sin cuentas. Si quieres que cada persona pueda iniciar sesión y tener su progreso asociado, sigue estos pasos **una sola vez**. No hace falta tarjeta: usa el plan gratuito *Spark*.

> Mientras `window.CP_FIREBASE` valga `null` en `docs/javascripts/firebase-config.js`, el botón de inicio de sesión no aparece y no se carga nada de Google.

## 1. Crear el proyecto

1. Entra a https://console.firebase.google.com con tu cuenta de Google.
2. **Crear un proyecto** (por ejemplo `guia-definitiva-cp`). Puedes desactivar Google Analytics.

## 2. Activar el inicio de sesión con Google

1. *Compilación → Authentication → Comenzar*.
2. En *Método de acceso* elige **Google**, actívalo, elige un correo de asistencia y guarda.
3. En *Authentication → Configuración → Dominios autorizados* agrega:
   - `racsosabe.github.io` (el sitio publicado).
   - Para probar en tu computadora, `localhost` ya viene autorizado: abre el sitio en `http://localhost:8000` (no en `127.0.0.1`).

## 3. Crear la base de datos con reglas seguras

1. *Compilación → Firestore Database → Crear base de datos*.
2. Elige una ubicación cercana (por ejemplo `southamerica-east1`) y el modo **producción**.
3. Abre la pestaña **Reglas**, pega el contenido de `firestore.rules` (en la raíz de este repositorio) y pulsa **Publicar**.

Las reglas hacen que cada persona solo pueda leer y escribir **su propio** documento `progress/{su uid}`.

## 4. Conectar el sitio

1. *Configuración del proyecto (engranaje) → Tus apps → icono web `</>`*, registra una app web.
2. Copia el objeto `firebaseConfig` que te muestra.
3. Pégalo en `docs/javascripts/firebase-config.js`, reemplazando `window.CP_FIREBASE = null;`:

```js
window.CP_FIREBASE = {
  apiKey: "...",
  authDomain: "TU-PROYECTO.firebaseapp.com",
  projectId: "TU-PROYECTO",
  appId: "..."
};
```

4. Haz `commit` y `push` a `main`. El sitio se vuelve a publicar solo.

Esos valores **no son secretos** (van en el navegador de todos); la seguridad la dan las reglas del paso 3.

## Límites del plan gratuito

Firestore (plan Spark) incluye, por día, 50 000 lecturas, 20 000 escrituras y 1 GiB de almacenamiento. La guía hace una lectura al iniciar sesión y una escritura por cada cambio de casillas (agrupadas con una espera de menos de un segundo). Para una comunidad de cientos de personas sobra. Revisa los límites vigentes en la consola de Firebase.

## Alternativa

Si prefieres Supabase (Postgres con reglas por fila y login con GitHub o Google), la idea es la misma: una tabla `progress(user_id, data)` con una política que solo permita ver y escribir las filas propias. Habría que reescribir la parte de `initCloud` en `docs/javascripts/progress.js`. Los proyectos gratuitos de Supabase se pausan tras una semana sin actividad.
