# Portafolio de Jaider Posso

Código editable del portafolio de **Jaider Santiago Posso Mosquera**, desarrollador full stack.

## Ejecutar en tu computador

Necesitas Node.js 18 o posterior. Abre una terminal dentro de esta carpeta y ejecuta:

```sh
npm start
```

Abre **http://127.0.0.1:5500**. Detén el servidor con `Ctrl+C`.

No necesitas ejecutar `npm install`: el servidor utiliza únicamente módulos incluidos en Node.js. Después de editar un archivo, guarda y recarga la página en tu navegador.

Como alternativa, si tienes Python:

```sh
python3 -m http.server 5500 --bind 127.0.0.1
```

Con Python, usa los enlaces que terminan en `.html`.

## Archivos principales

- `index.html`: página de inicio en español.
- `index-en.html`: página de inicio en inglés.
- `proyectos.html` y `proyectos-en.html`: catálogo con filtros.
- `proyecto-*.html`: casos de estudio en ambos idiomas.
- `style.css`: colores, tipografía, diseño adaptable y transiciones.
- `app.js`: menú móvil, filtros, galerías y copia del correo.
- `assets/`: foto, hoja de vida PDF, capturas y videos de los proyectos.
- `scripts/serve.mjs`: servidor local, con soporte de rutas sin extensión y reproducción de video.
- `robots.txt` y `sitemap.xml`: configuración para buscadores.

## Personalizar

Edita los textos en los archivos HTML correspondientes. Cada página en español tiene su equivalente en inglés; mantén ambas versiones actualizadas.

Reemplaza `assets/Jaider-Posso-CV.pdf` para actualizar la hoja de vida conservando los enlaces. Puedes reemplazar fotos, capturas y videos en `assets/`, o modificar sus rutas en el HTML.

La galería usa los atributos `data-gallery-src` y `data-gallery-caption`. Los filtros usan `data-filter` en los botones y `data-category` en las fichas.

Las imágenes de gestión contienen datos de demostración. Los videos muestran capturas de los proyectos; esta carpeta no incluye los sistemas SICA, Jardinería, JP Cinema ni el portal educativo como aplicaciones independientes.

## Publicar en otro alojamiento

Es un sitio estático: publica el contenido de esta carpeta en un alojamiento que sirva HTML, CSS, JavaScript y archivos multimedia. No necesita compilación ni base de datos.

Antes de cambiar de dominio, actualiza las direcciones canónicas y los metadatos de las páginas, además de `sitemap.xml` y `robots.txt`. El servidor local es para desarrollo.

La tipografía se carga desde Google Fonts; sin conexión se utiliza la fuente alternativa del sistema. Las capturas, videos y hoja de vida están incluidos localmente.
