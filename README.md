# Rezando el Rosario — PWA

Versión web instalable (PWA) de la app Android, con sección de Navidad, Posadas y Villancicos. Funciona 100 % sin internet después de la primera visita.

## Estructura
```
index.html  styles.css  data-rosario.js  data-navidad.js  villancicos-extra.js  app.js  manifest.json  sw.js  README.md
icons/  icon-192.png  icon-512.png  icon-maskable-512.png  apple-touch-icon.png  favicon.svg
```

## Publicar en GitHub Pages
1. Crea un repositorio nuevo en GitHub (por ejemplo `rosario`) y sube **el contenido** de esta carpeta a la raíz (que `index.html` quede en la raíz, no dentro de otra carpeta).
2. Ve a **Settings → Pages**.
3. En **Build and deployment → Source** elige **Deploy from a branch**, rama `main` y carpeta `/ (root)`. Guarda.
4. En 1–2 minutos tu app estará en `https://TU-USUARIO.github.io/rosario/`.

## Instalar
- **iPhone (Safari):** abre el enlace → botón Compartir → **Añadir a pantalla de inicio**.
- **Android (Chrome):** menú ⋮ → **Instalar aplicación**.

Abre la app una vez con internet; después funciona sin conexión.

## Actualizar
Al cambiar cualquier archivo, sube el número de versión en `sw.js` (`const CACHE_NAME = "rosario-pwa-v12"`) para que los teléfonos descarguen la versión nueva.
