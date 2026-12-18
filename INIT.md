# Creación del sito web `Boutique Zepeda`

## Target

Creación de sitio-web para una boutique de ropa de nombre: `Boutique Zepeda`. La intención de la página es crear una identidad digital. Hoy día ya opera con pedidos, clientes, entrega, cobranza, etc. Los servicios se iran implementando gruadualmente. Lo que ya tengo es un contenedor de catalogos digitales (pdf), y plataformas de proveedores que se usan en la operación. Concretamente, el **objetivo** es una presencial digital de alto nivel, poner a disposición del cliente el hub de catalogos para su descarga, y un sitio que de identidad digital a la tienda. Los botones de Whatsapp, Facebook, e IG, son parte de este set de servicios.

## Índice

1. HOME
2. Catálogos
3. Acerca de nosotros
4. Servicios
5. Contacto

## 1. HOME

Para el diseño del Home vamos a dividir el documento html en secciones o paneles

1. Menu y Hero.
2. Segundo Hero con Presntación de Marca.
3. Marquesina dínamica seguida por Info y contacto.

La paleta de colores y las skills están por definirse a partir de la primera lectura que tengas de este docuemnto. Se que cuentas con pluggins especializados en diseño, tomalos en cuenta como sugerencia que propongas en modo plan. Tengo la skill `impeccable` lista para instalar, esta skill crea un fichero `PRODUCT.md`, `DESIGN.md` que fijan la memoria del diseño. También uso el comando `/design` el cual hace cosas similares. Antes de crear el código propon un plan alineado a los objetivos de este documento.

### 1. Menu y Hero

#### Encabezado y Menu

La página inicia de arriba hacia abajo con un primer elemento horizontal, el encabezado que usara el background `HOME/1_SECCION/encabezado.webp`, de lado izquierdo el logo de la empresa `HOME/1_SECCION/logo_ocean.webp`.

**Menu**. El sitio se compone de distintos documentos html de navegación entre ellos, a traves de un menu superior colocado en el encabezado. El menu tiene los vinculos, etiquetas del § Índice. Al seleccionar el elemnto del menu: HOME, Catálogos, Acerca de nosotros, Servicio, Contacto, incluye un efecto visual, como un subrayado con avance, o un resaltado, elegi alguno con efecto dinámico.

Enseguida del encabezado inicia el background o tema de la página, deja un espacio vertical suficiente entre el encabezado y el hero `HOME/1_SECCION/hero.mp4` en loop. Debajo del video se desplegaran slogan sobre tienda de ropa, belleza - shopping. Enunciados que se despliegan de manera de sobrescritura dinámica, usa las siguientes leyendas como ejemplo:

- Renueva tu imagen, estrena felicidad.
- Viste tu estilo, vive tu esencia.
- Tu estilo, con un toque de distinción

### 2. Segundo Hero y presentación de marca

Con un espacio vertical suficente entre el termino de los textos dinámicos y los siguentes 2 recuadros. El izquierdo ligeramente mas amplio horizontalmente que el de la derecha.

Recuadro izquierdo insertamos el video `HOME/2_SECCION/portada.mp4` en loop. El recuadro de la derecha, no es un recuadro como tal, es el espcio reservado para insetar la leyenda `Boutique Zepeda`, con tipografía estilizada que deben aparecer difuminadas, u algún efecto visual elegante, agrega un subtitulo `Angangueo, Michoacán`.

### 3. Marquesina dínamica seguida por Info y contacto.

Seguido de los dos recuadros anteriores, insertar un cuadro de texto estilizado de bienvenida, algo similar a:

```text
¡Bienvenid@s a Boutique Zepeda!

Donde la elegancia y el estilo se viven con naturalidad.

Descubre nuestra selección de marcas y productos para tu guardarropa, accesorios, hogar y estilo de vida.

Explora, elige y disfruta de nuestras opciones de compra, facilidades de pago y entregas.
```

Seguido colocamos una marquesina con los recuadros de `HOME/3_SECCION/*.webp`, que avance de derecha a izquierda, es decir, que los recuadros empecen saliendo a la derecha de la pantalla hasta salir por la izquierda.

Entre la marquesina y el texto de bienvenida, coloca los botones Whatsapp, Facebook, IG, con iconos redondo verticales pegados a la barra desplazadora veritcal.

**Enlaces de los botones**

- Whatsapp: 7151201476.
- Facebook: https://www.facebook.com/boutiquezepeda17
- IG: https://www.instagram.com/boutiquezepeda17/

En la parte inferior de la pantalla agrega un pie de pagina ancho verticalmente que incluya:

**Boutique Zepeda**

Domicilio: Nacional 14, col. Centro. Mineral de Angangueo, 61410.
Whatssapp: 7151201476
email: boutiquezepeda@gmail.com

## 2. Catálogos

Como encabezado colocamos `CATALOGOS/encabezado.webp` el menú debe estar en cada pagina como esta en HOME.

Para el contenido de la página debes agrupar 3 proveedores: `Price Shoes`, `Pakar`, `Cklass`. La pagina muestra las portadas que te comparto en:

  - `CATALGOS/PORTADAS/Price_Shoes/*.webp` 
  - `CATALGOS/PORTADAS/Pakar/*.webp`
  - `CATALGOS/PORTADAS/Cklass/*.webp`

Lo que no tengo definido y debes proponer la ruta correcta. ¿Donde se hospeda el catalogo real?, el completo, i.e., el libro pdf. Manejo al rededor de 40 catálogos por temporada, 2 temporadas al año, el peso de cada fichero va entre 10 MiB a los 320 MiB. Por ejemplo el sitio del cual los descargo siempre tiene todo en linea, quiero replicar su funcionalidad aclarando que mi hostign es Vercel. Un LLM me propueso guardar los catalogos en GitHub pages y que el enlace solo descargara el catalogo elegido, revisa que opciones existen y cual seria la optima en mi caso (sin pagar).

Los enlaces a redes sociales se conservan como en HOME, esta página ya no lleva un pie de página. El diseño de esta y las demás paginas esta pendiente, aunque si tienes que asignar alguno, que este alineado a los heros y colores de encabezados, logo que hemos usado.

## Acerca de nosotros

Dos bloques de contenido:

- Mineral de Angagueo
- Familia Zepeda - Cine Palacio y centro social.

### Mineral de Angangueo

Vas a redactar el contenido de manera breve, concreta, e inspiradora. Ideas centrales, resaltar a Angangueo como centro turistico del estado, por su importancia, historica, minera, biosfera, patrimonio de la humanidad nombrada por la UNESCO. Cuando me digo breve es que distribuyas el contenido de la página en 2 secciones, esta primera sección agrega 3 imagenes que reflejen el atractivo turistico de Angangueo.

## Familia Zepeda - Cine Palacio y Centro Social.

Agrega el siguiente texto

---

El local se encuentra ubicado en el inmueble que alguna vez albergó el **Cine Palacio**, cuya historia coincide con la época dorada del cine mexicano y el auge de la explotación minera en el municipio.

En su momento, fue un centro de entretenimiento innovador que reflejaba la importancia de Angangueo como punto de referencia en el estado. Con el paso del tiempo, el inmueble evolucionó y albergó diferentes negocios, hasta convertirse en un espacio de convivencia social que conserva una tradición cultural muy arraigada: el juego de billar.

La familia Zepeda ha sido anfitriona y responsable de este inmueble durante más de 90 años. Por su parte, hace ya 24 años incursionó en un nuevo giro comercial: la venta de artículos de vestir y moda.

Hoy, el negocio se encuentra consolidado, respaldado por una trayectoria familiar y una visión sólida de crecimiento y posicionamiento comercial, manteniendo el vínculo con la historia y la identidad de Angangueo.

---

Te comparto la imagen `ABOUT_US/cine_palacio.webp`, colocala de manera bien distribuida seccion `Familia Zepeda - Cine Palacio, Centro Social`.

Todas las páginas llevan los iconos de redes sociales.

## Servicios

Coloca como encabezado `SERVICES/encabezdo.webp`

Redacta un contenido generico ya que este modulo esta en construcción. Solo te doy los conceptos que hoy dia ya manejamos:

- Apertura de línea de crédito
- Plan de pagos
- Entrega a domicilio
- Aceptamos diferentes formas de pago

## Contacto

Un encabezado con la paleta de colores definida. LLenalo de manera generica con los datos que ya tienes.

En la parte inferior, agrega un formulario generico para que los visitantes nos compartan sus datos con las siguintes caracteristicas:

Titulo: Dejanos tu comentarios.
Nombre: String (38)
email: String (20)
Whatsapp: String (12) (opcional)
Comentarios: String (80)

Una nota al final del formulario: Solo usamos tu correo para anteder tu solicitud, no enviamos spam, ni subscripciones.

## Comentarios adicionales

GitHub: https://github.com/magic-town/boutique-zepeda-site
Sera desplegado en Vercel a menos que propongas una mejor opcion gratuita.

Este fichero `INIT.md` es una referencia, al terminar la planeación y definir el MVP en esta iteración, tu extraes lo que ocupes para cada elemento de la documentación, `README.md`, `docs/`, spec (de necesitarlo), `PRODUCT.md`, etc.
