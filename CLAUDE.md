# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Estado del repositorio

Sitio web de **Boutique Zepeda** (tienda de ropa en Mineral de Angangueo, Michoacán). Todavía **no hay código**: el repo contiene solo los recursos multimedia y `INIT.md`, que es la especificación completa del sitio. No existen aún comandos de build, lint ni tests; cuando se elija un stack, documentarlos aquí.

- Despliegue previsto: **Vercel** (plan gratuito), salvo que se proponga una opción gratuita mejor.
- Remoto: https://github.com/magic-town/boutique-zepeda-site
- Idioma del sitio, del contenido y de la documentación: español.

## Flujo de trabajo acordado (de `INIT.md`)

- **Proponer un plan antes de escribir código**, alineado con los objetivos de `INIT.md`. La paleta de colores, la tipografía y las skills de diseño están por definirse en ese plan (el usuario menciona la skill `impeccable`, que genera `PRODUCT.md` y `DESIGN.md`, y el comando `/design`).
- `INIT.md` es una referencia de entrada: al cerrar la planeación del MVP, extraer su contenido hacia `README.md`, `docs/`, `PRODUCT.md`, etc.

## Estructura del sitio

Sitio multipágina (un documento HTML por sección) con el mismo menú superior en todas las páginas: HOME, Catálogos, Acerca de nosotros, Servicios, Contacto. El elemento de menú activo lleva un efecto dinámico (subrayado que avanza o resaltado).

Las carpetas de recursos corresponden a cada página:

| Carpeta | Página | Uso |
|---|---|---|
| `HOME/1_SECCION/` | HOME | `encabezado.webp` (fondo del header), `logo_ocean.webp` (logo, a la izquierda), `hero.mp4` (hero en loop) |
| `HOME/2_SECCION/` | HOME | `portada.mp4`: video en loop del recuadro izquierdo (más ancho) junto al título "Boutique Zepeda / Angangueo, Michoacán" |
| `HOME/3_SECCION/` | HOME | Logos de marcas para la marquesina (de derecha a izquierda) |
| `CATALOGOS/` | Catálogos | `encabezado.webp` y `PORTADAS/<Proveedor>/*.webp`, agrupadas por proveedor: Price Shoes, Pakar, Cklass |
| `ABOUT_US/` | Acerca de nosotros | `encabezado.webp`, `cine_palacio.webp` (sección "Familia Zepeda - Cine Palacio y Centro Social") |
| `SERVICES/` | Servicios | `encabezado.webp` |

Contacto no tiene imagen de encabezado: se usa la paleta definida.

`INIT.md` tiene errores de escritura en algunas rutas (`CATALGOS/` → `CATALOGOS/`, `SERVICES/encabezdo.webp` → `SERVICES/encabezado.webp`); las rutas de esta tabla son las reales.

## Restricciones transversales

- **Botones de redes sociales en todas las páginas**: iconos redondos, en vertical, pegados a la barra de desplazamiento.
  - WhatsApp: 7151201476
  - Facebook: https://www.facebook.com/boutiquezepeda17
  - Instagram: https://www.instagram.com/boutiquezepeda17/
- **Pie de página solo en HOME** (Catálogos lo excluye de forma explícita). Datos: Nacional 14, col. Centro, Mineral de Angangueo, 61410 · WhatsApp 7151201476 · boutiquezepeda@gmail.com.
- **Formulario de Contacto** con longitudes máximas: Nombre 38, email 20, WhatsApp 12 (opcional), Comentarios 80, más la nota de privacidad de `INIT.md`.
- **Catálogos PDF fuera del repo**: hay unos 40 catálogos por temporada, 2 temporadas al año, de 10 a 320 MiB cada uno. No hacer commit de los PDF (GitHub rechaza archivos de más de 100 MiB y Vercel no está pensado para servirlos). El hosting gratuito de los PDF está pendiente de definir: forma parte del plan, y cada portada debe enlazar a la descarga de su catálogo.
- Los textos fijos (slogans del hero, bienvenida, historia del Cine Palacio) están literales en `INIT.md`; usar esos textos sin reescribirlos, salvo donde `INIT.md` pide redactar (Angangueo, Servicios).
