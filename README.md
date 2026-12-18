# Boutique Zepeda: sitio web

Sitio estático (HTML, CSS y JS sin dependencias) de Boutique Zepeda, Mineral de Angangueo, Michoacán.

- **Estado actual y próximos pasos:** [`docs/ESTADO.md`](docs/ESTADO.md)
- Producto y páginas: [`PRODUCT.md`](PRODUCT.md)
- Sistema de diseño: [`DESIGN.md`](DESIGN.md)
- Especificación original: [`INIT.md`](INIT.md)

## Previsualizar

Las rutas son absolutas (`/css/...`, `/HOME/...`), así que hay que servir la raíz del repo; abrir el archivo directamente no sirve:

```bash
python3 -m http.server 8000
# http://localhost:8000/
```

## Pruebas

Con el servidor corriendo y Google Chrome instalado (Node 22 o superior):

```bash
node scripts/check.mjs            # comportamiento normal
node scripts/check.mjs --reduced  # con prefers-reduced-motion
node scripts/check.mjs -v         # con detalle de cada prueba
```

Revisan, en Chrome sin ventana, que no haya errores de consola ni recursos 4xx, que los videos se reproduzcan, que el texto dinámico cambie, que la marquesina avance, el menú móvil, los enlaces de redes y que no haya desbordamiento horizontal en móvil.

## Estructura

```
index.html          HOME
css/styles.css      tokens + componentes compartidos + secciones
js/main.js          menú, enlace activo, texto dinámico, apariciones, movimiento reducido
HOME/ CATALOGOS/ ABOUT_US/ SERVICES/   recursos por página
vercel.json         cleanUrls (/catalogos → catalogos.html)
.vercelignore       excluye documentación y scripts del despliegue
```

## Despliegue

En Vercel, importar el repo `magic-town/boutique-zepeda-site` como proyecto **sin framework** (no hay comando de build y el directorio de salida es la raíz). Cada push a `main` se publica.
