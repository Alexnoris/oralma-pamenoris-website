# Oralma Clínica Dental

Sitio estático bilingüe construido con Astro, TypeScript y Montserrat local. La portada en español vive en `/` y la versión en inglés en `/en/`.

## Desarrollo

Requiere Node.js 22.12 o una versión compatible superior.

```sh
npm ci
npm run dev
npm run check
npm run build
npm run preview
```

## Publicación

GitHub Actions comprueba y compila el proyecto al subir cambios a la rama `main`. En VS Code, haz un commit y pulsa **Sincronizar cambios** para activar el despliegue. Puedes consultar el resultado en [GitHub Actions](https://github.com/Alexnoris/oralma-pamenoris-website/actions). La versión publicada se actualiza en [GitHub Pages](https://alexnoris.github.io/oralma-pamenoris-website/).

Para una compilación manual, usa `SITE_URL` para el origen público y `SITE_BASE` si el sitio vive bajo una subruta. Astro genera las páginas y sus recursos en `dist/`.

## Cambios por negocio

- `src/content/business.ts` contiene los datos de contacto y los destinos de WhatsApp y mapas.
- `src/content/locales.ts` contiene los textos, servicios y metadatos de ambos idiomas.
- `src/styles/global.css` contiene los colores, la tipografía y las reglas de diseño.
- `src/assets/oralma/` contiene las imágenes optimizadas y el logotipo de la clínica.
- `src/layouts/SiteLayout.astro` y `src/components/` contienen el layout, la página compartida y el botón de cita. Al incorporar un proveedor de citas, se puede cambiar el destino del botón en un solo lugar.

Los servicios de la primera versión se tomaron del catálogo del sitio anterior y se redactaron en ambos idiomas. El número de contacto y la dirección de los mapas se tomaron de las tarjetas de presentación.
