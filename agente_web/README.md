# Plugins para el Agente web

Uso el término `plugins` para darle un nombre a las tools agenticas que necesita `CLAUDE CODE` para navegar en la web, internet, https. Si lo que ocupa es un plugin, una skill, u otra tool, tu debes identificarlo. Para ello describo la tarea a realizar.

## Target

Vincular la tienda de ropa a Google Maps. El tipico punto de referencia de un negocio que es identificado por Google Maps.


## Negocio Boutique-Zepeda

```yaml
negocio: Boutique de ropa y  accesiorios de moda
ubicación: Mineral de Angangueo, 61410
propietaria: Maria Arcelia Zepeda
email: novedadeszepeda@gmail.com
operador_digital: Gabriel Rosas
email: fernando.rozepeda@gmail.com
parentezco: hijo
DOmicilio: Nacional 14, col. Centro. Municipio Angangueo Michoacan.
```

El negocio ya lleva mas de 25 años operando, el local es propiedad de Maía Arcelia. He intentado repetidas veces solicitar el registro a Google Maps, y no tengo respuesta o actualización. O la respuesta tiene status de, en revisión, pero esa revisión lleva años.

Te comparto con datos y mapas cual es la situación actual.

## Ubicación en Google Maps

### Ubicacion incorrecta en Maps

Al consultar el domicilio en el buscador de la aplicación, este es el resultado:

url: https://www.google.com/maps/place/Nacional+14,+Centro,+61410+Centro,+Mich./@19.6196127,-100.2866239,17.7z/data=!4m6!3m5!1s0x85d2bfb9d864e683:0x83ce935eeb0078fb!8m2!3d19.6185727!4d-100.2860962!16s%2Fg%2F11thqfnb95?entry=ttu&g_ep=EgoyMDI2MTIwOS4wIKXMDSoASAFQAw%3D%3D

<br>

<p align="center">
  <img src="images/nacional_17.png" alt="Descripción" width="450">
</p>

<br>

La imagen y la ubicación que Google esta asignando, no corresponde con la real.

### Nacional 17, col. Centro. Mineral de Angangueo

En frente de `Nacional 14` esta el domicilio Nacional 17, col Centro, 61410. Este es el domiciliio particular de Maria Arcelia Zepeda dueña de la boutique de ropa, lo comparto por que, ademas de referencia, se nota que varioa locales han logrado con éxito la ubicación de sus negocios en Google Maps.

url: https://www.google.com/maps/place/Nacional+17,+1ra+de+Ju%C3%A1rez,+61410+Mineral+de+Angangueo,+Mich./@19.6186887,-100.2860313,21z/data=!4m6!3m5!1s0x85d2bfb9d9d9f3c5:0x793d7e82571f31e1!8m2!3d19.6188009!4d-100.2859248!16s%2Fg%2F11c2h5m1q1?entry=ttu&g_ep=EgoyMDI2MTIwOS4wIKXMDSoASAFQAw%3D%3D

<br>

<p align="center">
  <img src="images/nacional_14.png" alt="Descripción" width="450">
</p>

<br>

En la imagen anterior el punto rojo que indica mi ubicación en tiempo real, es la de Nacional 17. La flecha roja indica la fachada que reconoce correctamente Google Maps, la flecha azul es la ubicación reconocida correctamente del hotel que esta a lado del domicilio de Maria Arcelia. El recuadro verde es el lugar donde esta ubicada la tienda, Nacional 14, asignada incorrectamente por Google Maps.

<br>

<p align="center">
  <img src="images/satelital.png" alt="Descripción" width="450">
</p>

<br>

La imagen anterior es la misma señalando con la flecha roja la ubicación de la tienda.

Por último te comparto la fachada de la tienda tal como la da Google Maps

<br>

<p align="center">
  <img src="images/fachada_tienda.png" alt="Descripción" width="450">
</p>

<br>

**Nota**: Los domicilios Nacional 17, Nacional 14, los tomo del recibo de luz se considera un documento oficial. Desconzco los criterios de Google para asignar direcciones.

## Solicitud intermedia para el tarjet

Antes de que me des o intentes hacer una serie de pasos, lo que quiero saber es que necesitas para usar el navegador con mis cuentas de manera libre y responsable. Mi experiencia me dice que usas Chrome, pero no es mi navegador predeterminado y si te asigno esta tarea o la que sea no quiero que tengas resctricciones de acceso, si tuvieras que hacer tareas programadas agenticas en el browser y tuvieras el navegador cerrado, no debe ser un stopper para que las realices.

Si configuramos las tools para que entres y hagas cambios autonomos lo mejor que te sea posible, incluyendo validaciones de autenticacion, etc. Entonces si conjuntamente me dices que necesitamos para que Google Maps me libere la visibilidad de la tienda.

## Conexión del navegador

- **Paso crítico:** abrir Claude Code en la terminal con `claude --chrome`. Para seguir una conversación anterior: `claude --chrome --resume` y elegir la conversación.
- `--chrome` vincula la extensión Claude in Chrome. Sin esa opción no hay acceso al navegador, aunque las cuentas estén abiertas en Chrome.
- Si la sesión ya se abrió sin `--chrome`, se puede intentar `/chrome` dentro de la sesión. Lo que funcionó de forma confiable fue reiniciar con la opción.
- Requisitos: Chrome abierto y la extensión iniciada con la misma cuenta de Claude.
- Probado el 15 dic 2026: entró a la bandeja de `fernando.rozepeda@gmail.com`.

## Corrección del pin

| Punto | Coordenadas | Nota |
|---|---|---|
| "Nacional 14" según Google | `19.6185727, -100.2860962` | Incorrecto: queda del mismo lado de la calle que Nacional 17, unos 30 m al suroeste |
| Nacional 17 (casa) | `19.6188009, -100.2859248` | Correcto |
| **Tienda (real)** | **`19.618693, -100.285778`** | Frente al Hotel Juárez, del lado oriente de la calle Nacional. Tomada con pulsación larga en vista satélite |

## Estado (14 dic 2026)

- El perfil **ya existe** y está en la cuenta `fernando.rozepeda@gmail.com`: "Novedades Zepeda", Calle Nacional 14-A.
  - ID del perfil: `17096604980002055050`
  - Código de tienda: `09043755568694161035`
- Estado: *"Google is processing your verification. It may take up to five days"* y *Not publicly visible*. Lleva así unos 2 años.
- Google se contradice: el formulario de soporte lo marca como "Sin verificar" y la herramienta de estado como "Verificado".
- **No crear otro perfil ni otro correo**: un perfil duplicado empeora el caso.

### Acciones hechas

| Fecha | Acción | Seguimiento |
|---|---|---|
| 14 dic 2026 | Pregunta en el foro de la Comunidad de Perfil de Empresa | https://support.google.com/business/thread/481426712 (llega aviso por correo cuando alguien responde) |
| 14 dic 2026 | Corrección en Maps de "Nacional 14": pin del lado oriente, CP 61410, ciudad Mineral de Angangueo | Google avisa por correo cuando la revisa. Se ve en Maps → Tus contribuciones → Ediciones |
| 15 dic 2026 | Respuesta en el foro de Anabel LMM (Diamond Product Expert): sin otro método de verificación, la única vía es el formulario de soporte (motivo "otro" o "no hay más métodos de verificación"). Hay que **responder al primer correo automático del ticket** para que lo atienda un técnico. Contestamos en el hilo que abriremos la solicitud con documentos | Siguiente paso: Plan B |

### 14-A y 14-B

- La corrección en Maps mueve el punto de la dirección base "Nacional 14" (dónde está el edificio). Si ese punto queda bien, sirve igual para 14-A que para 14-B.
- Cada perfil de negocio tiene su propio pin y su propio número interior. Un futuro local 14-B necesitaría solo su propio perfil.
- Google no "aparta" direcciones: que haya varios negocios con la misma dirección es normal.
- Riesgo de "14-A": el recibo de luz dice "Nacional 14". Si se presentan documentos, **la dirección de la ficha debe coincidir con ellos**.

## Plan B: soporte con documentos

Usar este plan si el foro y la corrección en Maps no destraban el perfil y se consiguen los documentos.

1. **Igualar la ficha con los documentos antes de enviar nada.** Si el recibo o la licencia dicen "Nacional 14", cambiar la ficha de "14-A" a "14". El nombre también debe coincidir con el documento o con el letrero.
2. **Ruta del formulario que revisa una persona.** Las opciones "no verificado" o "verificación en revisión" solo regresan a la herramienta automática; esta es la que llega a una persona:
   `support.google.com/business/gethelp` → empresa **Novedades Zepeda** → descripción libre → categoría **Otros** → *Siguiente paso* (dos veces) → **Correo electrónico** → problema: **"Necesito asistencia en relación con otro problema"**.
3. **Campos del formulario:**
   - Nombre: Gabriel Fernando Rosas
   - Relación con la empresa: administrador (hijo de la dueña)
   - Correo: fernando.rozepeda@gmail.com
   - Teléfono: el de la tienda (requerido)
   - Nombre de la empresa: Novedades Zepeda
   - Dirección: la misma de los documentos
   - ID del perfil: `17096604980002055050`
   - URL de Maps: la del perfil, cuando sea visible. Si no, `https://www.google.com/maps?q=19.618693,-100.285778`
   - IDs de casos relacionados: mencionar el hilo 481426712 del foro
4. **Descripción, lista para pegar:**

   > Nuestro Perfil de Negocio (ID 17096604980002055050), una tienda de ropa con más de 25 años en Mineral de Angangueo, Michoacán, muestra "Google is processing your verification" desde hace alrededor de 2 años y no es visible públicamente. El formulario de soporte lo marca como "Sin verificar" y la herramienta de estado como "Verificado". La ubicación exacta del local es 19.618693, -100.285778, del lado oriente de la calle Nacional, frente al Hotel Juárez. Adjuntamos documentos con el nombre y la dirección del negocio. Solicitamos revisar manualmente la verificación; también podemos hacer una verificación por video desde el local. Caso relacionado en la comunidad: hilo 481426712.

5. **Documentos (obligatorios, mínimo 2):**
   - Licencia o registro del negocio con nombre y dirección: licencia municipal de funcionamiento, constancia de situación fiscal (SAT) o similar.
   - Recibo de un servicio (luz, agua, teléfono o internet) con la misma dirección.
   - Complemento útil: fotos del letrero y de la fachada mostrando el número.

## Pendiente

- Registrar el billar de Arcelia (esquina del callejón) cuando el pin de la tienda ya esté resuelto.
- Diseñar automatizaciones agénticas en el navegador que funcionen aunque el navegador esté cerrado.

