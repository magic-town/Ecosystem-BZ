# Estado del proyecto y próximos pasos

_Última actualización: 2026-12-18_

## Hecho

### HOME (`index.html`): MVP completo

- Encabezado fijo con la fachada de fondo, el logo y un menú con subrayado animado; hamburguesa en móvil.
- Hero en video (`hero.mp4`) y texto dinámico con los 3 slogans.
- Segundo hero: video `portada.mp4` y "Boutique Zepeda · Angangueo, Michoacán", que aparece desenfocado y luego se enfoca.
- Tarjeta de bienvenida, marquesina de 6 marcas (de derecha a izquierda), botones de redes fijos y footer con datos de contacto.
- Correcciones: el encabezado temblaba al abrir la página (era `sticky` y al compactarse entraba en un bucle; ahora es `fixed` con su alto reservado) y la marquesina dejaba un hueco en pantallas de más de ~1200 px y se quedaba en pausa tras un toque en móvil. Ambas tienen prueba en `scripts/check.mjs`.
- Accesibilidad: enlace "Saltar al contenido", `aria-current`, alternativa para lectores de pantalla del texto dinámico y soporte completo de `prefers-reduced-motion`.
- Posters `.webp` de los dos videos (primer fotograma).
- Miniatura para compartir (Open Graph y Twitter Card) en `index.html`: `HOME/miniatura.jpg` (890×490; el original está en `HOME/miniatura.webp`), con URLs absolutas a `https://boutique-zepeda-site.vercel.app/`.

### Despliegue

- Publicado en **https://boutique-zepeda-site.vercel.app/** (Vercel, preset "Other", sin build, raíz `./`). Cada push a `main` se publica.
- Comprobado en producción: `/` responde 200, y `INIT.md` y `scripts/` responden 404 gracias a `.vercelignore`.
- **No crear una carpeta `public/`**: con el preset "Other", Vercel la usa como directorio de salida y publicaría solo su contenido.
- Verificado con `node scripts/check.mjs` (normal y `--reduced`): todas las pruebas pasan, y se revisaron capturas a 1440 px y a 390 px.

### Cimientos para las demás páginas

- `css/styles.css` y `js/main.js` son compartidos: encabezado, menú, redes y tokens.
- `vercel.json` con `cleanUrls` y `.vercelignore`.
- Documentación: `PRODUCT.md`, `DESIGN.md`, `README.md` y `CLAUDE.md`.

## Decisiones tomadas

| Decisión | Motivo |
|---|---|
| HTML/CSS/JS puro, sin build | Sitio de 5 páginas; Vercel lo sirve tal cual y no hay dependencias que mantener |
| El encabezado, el menú y las redes se **copian** en cada `.html` | Es la consecuencia de no usar build. Si cambian, hay que editar las 5 páginas |
| Rutas limpias: `/catalogos`, `/acerca`, `/servicios`, `/contacto` | Los archivos deben llamarse `catalogos.html`, `acerca.html`, `servicios.html` y `contacto.html` |
| PRODUCT.md y DESIGN.md escritos a mano (sin la skill impeccable) | Lo eligió el usuario |
| Footer solo en HOME | Lo pide `INIT.md` |

## Pendientes

Los enlaces del menú a las 4 páginas restantes **dan 404** hasta que se construyan.

1. **Catálogos** (`catalogos.html`): encabezado `CATALOGOS/encabezado.webp` (1279×340), portadas agrupadas por proveedor (`CATALOGOS/PORTADAS/{Price_Shoes,Pakar,Cklass}`), cada una con su enlace de descarga. Sin footer. **Depende de decidir el hosting de los PDF** (ver abajo).
2. **Acerca de nosotros** (`acerca.html`): encabezado `ABOUT_US/encabezado.webp`. Bloque "Mineral de Angangueo" (texto breve por redactar, y **faltan 3 imágenes** turísticas de Angangueo, que no están en el repo) y bloque "Familia Zepeda: Cine Palacio y Centro Social", con el texto literal de `INIT.md` y `ABOUT_US/cine_palacio.webp`.
3. **Servicios** (`servicios.html`): encabezado `SERVICES/encabezado.webp`. Texto genérico sobre crédito, plan de pagos, entrega a domicilio y formas de pago.
4. **Contacto** (`contacto.html`): encabezado con la paleta, sin imagen. Datos de contacto y formulario con `maxlength` (38/20/12/80). **Falta decidir a dónde se envía el formulario**: el sitio es estático, así que necesita un servicio de formularios gratuito o una función serverless de Vercel.
5. **Hosting de los catálogos PDF.** Propuesta a validar: **GitHub Releases** en un repositorio aparte, por ejemplo `boutique-zepeda-catalogos`, con un release por temporada. Acepta archivos de hasta 2 GiB, la descarga es directa y gratuita, y no ocupa espacio del repo ni de Vercel. GitHub Pages no sirve, porque tiene un límite de 100 MiB por archivo y de 1 GB por sitio. Revisar los límites vigentes antes de decidir.
6. **Revisar en un celular real** el sitio publicado: autoplay en iOS y rendimiento de los videos. Comprobar la miniatura con el Sharing Debugger de Facebook (https://developers.facebook.com/tools/debug/) y pegando el enlace en WhatsApp. Si se cambia la imagen, conviene renombrarla, porque WhatsApp y Facebook la guardan en caché.
   - Plan Hobby de Vercel: verificar si sus términos permiten un sitio comercial. Si no, una alternativa gratuita es Cloudflare Pages, sin cambios en el código.
   - Si se usa un dominio propio, actualizar las URLs absolutas de `og:url`, `og:image`, `twitter:image` y `canonical` en cada página.
7. Opcionales:
   - Comprimir más los videos (3.4 y 5.8 MB) con `ffmpeg` (CRF 28, 720p) si la carga en datos móviles se siente lenta.
   - Copiar el bloque de metadatos para compartir en cada página nueva, cambiando `og:url`, `canonical`, título y descripción.

## Orden sugerido

Hosting de PDF (decisión) → Catálogos → Acerca de nosotros (conseguir las 3 imágenes) → Servicios → Contacto (decidir el envío del formulario) → revisión en un celular real y optimización de videos.

## Cómo retomar

1. Leer este archivo, `DESIGN.md` y la sección correspondiente de `INIT.md`.
2. Partir de `index.html`: copiar el `<head>`, el encabezado (cambiando `--header-bg`) y el bloque de redes; quitar el footer.
3. Agregar los estilos nuevos de la página en `css/styles.css` y extender `scripts/check.mjs` si hace falta.
4. Al terminar, actualizar este archivo.
