# cuando quieras — Osvaldo Hernández: marketing digital con IA + academia

Sitio estático (HTML + CSS + JS, sin build). Se despliega en Vercel con `cleanUrls`, así que cada curso tiene su link directo.

## Páginas
| Archivo | URL |
|---|---|
| `index.html` | cuandoquieras.cl (home personal: servicios, herramientas IA, certificaciones, contacto) |
| `academia.html` | cuandoquieras.cl/academia (cursos: Ads, Estrategia de contenido, GA4 + Tag Manager) |
| `meta-ads.html` | cuandoquieras.cl/meta-ads |
| `estrategia-de-contenidos.html` | cuandoquieras.cl/estrategia-de-contenidos |
| `google-analytics.html` | cuandoquieras.cl/google-analytics |
| `google-tag-manager.html` | cuandoquieras.cl/google-tag-manager |
| `inscripcion.html` | cuandoquieras.cl/inscripcion?curso=meta-ads |
| `servicios-marketing.html` | cuandoquieras.cl/servicios-marketing (link "Servicios" en el menú del home) |
| `competencia.html` | cuandoquieras.cl/competencia (landing del informe de competencia, $65.000; imágenes y fuente en `competencia-img/`) |
| `privacidad.html` | cuandoquieras.cl/privacidad (link para formularios de Meta) |

`styles.css` tiene todo el diseño y `main.js` la medición, las animaciones y el formulario.

## Formulario de inscripción
- Está en el hero de cada landing (curso fijo), al final del home (con selector de curso) y en /inscripcion.
- Usa FormSubmit y llega a osvaldo.hernandez.o@gmail.com. El asunto dice si es "Inscripción" o "Lista de espera" y el curso.
- El primer envío desde el sitio publicado manda un correo de activación: hay que confirmarlo una vez.
- `?curso=` preselecciona el curso (meta-ads, estrategia-de-contenidos, google-analytics, google-tag-manager).

## Abrir inscripciones de un curso nuevo
En `main.js` cambia `open: false` a `open: true` en ese curso, y actualiza su landing y la tarjeta en `index.html`.

## Eventos (GTM / dataLayer)
`view_curso`, `click_curso`, `click_inscribirme`, `whatsapp_click`, `generate_lead` (con `curso` y `tipo`). En Meta Pixel: ViewContent, Contact y Lead.


## Servicios de marketing
- Página `servicios-marketing.html` con estilos propios en `svc.css`.
- Su formulario (`form.js-svc`) usa FormSubmit, llega a osvaldo.hernandez.o@gmail.com con asunto "Servicios de marketing — cuando quieras" e incluye los servicios marcados.
- Evento: `generate_lead` con `form: servicios` y `servicios` (Meta Pixel: Lead).


## Home y Academia (diseño 2026)
- `index.html` y `academia.html` usan `pro.css` y `pro.js` (el resto de las páginas sigue con `styles.css` y `main.js`).
- Tema claro por defecto; el botón de sol/luna activa el modo oscuro y lo recuerda en `localStorage` (`cq-theme`).
- Formularios (`form.js-pro`) por FormSubmit a osvaldo.hernandez.o@gmail.com. Home: asunto "Contacto web"; Academia: "Inscripción" o "Lista de espera" + curso. `?curso=` preselecciona el curso en /academia.
- Eventos: `whatsapp_click`, `instagram_click`, `click_curso`, `click_herramienta`, `cambio_tema`, `generate_lead` (`form: contacto | academia`). Meta Pixel: Contact y Lead.
- Herramientas: "Quiero ver Monitor" → ejemplo-ecosistema.vercel.app, "Quiero ver Radar" → radarejemplo.vercel.app, "Quiero ver SocialBrief" → WhatsApp.
- Las cifras de Monitor, Radar y presupuesto son de ejemplo (rotulado en la página).


## Landing /competencia
- Página independiente: estilos y código dentro de `competencia.html`. Orden: pregunta, ejemplo (radarejemplo.vercel.app), precio con formulario y detalle.
- Formulario por FormSubmit a osvaldo.hernandez.o@gmail.com, asunto "Nuevo informe de competencia: [marca]". Incluye los UTM.
- `utm_content=aviso-1`, `2`, `4`, `5`, `6` o `7` cambia el titular y el color del inicio para calzar con cada aviso. Ejemplo: `/competencia?utm_source=meta&utm_medium=paid&utm_campaign=informe_competencia&utm_content=aviso-1`
- Los eventos van directo a GA4 (G-FHV4Q61F4X): no crear en GTM otra etiqueta GA4 para los mismos eventos en esta página, se duplicarían.

| Acción | GA4 | Meta |
|---|---|---|
| Ve la oferta | `view_item` | ViewContent |
| Abre el informe de ejemplo | `ver_ejemplo` | VerEjemplo |
| Empieza el formulario | `form_inicio` | InicioFormulario |
| Envía el formulario | `generate_lead` (65000 CLP) | Lead (65000 CLP) |
| Clic en WhatsApp | `whatsapp_click` | Contact |


## Aviso por WhatsApp de cada contacto
- `api/aviso.js` escribe al +56 9 5117 9298 cuando se envía cualquier formulario del sitio. Es un aviso adicional: el correo de FormSubmit sigue igual y, si WhatsApp falla, el formulario no se ve afectado.
- Usa la API oficial de WhatsApp (Meta). Variables en Vercel: `WHATSAPP_TOKEN` y `WHATSAPP_PHONE_ID`. Sin ellas no envía nada.
- Plantilla `nuevo_contacto`, categoría Utilidad, idioma Español (`es`), variables con nombre:

```
Nuevo contacto en cuandoquieras.cl

Nombre: {{nombre}}
Contacto: {{contacto}}
Detalle: {{detalle}}
Origen: {{origen}}

Ya tienes sus datos en tu correo.
```

- Si no llega un aviso, revisa en Vercel > Logs las llamadas a `/api/aviso`: ahí queda el motivo que entrega Meta.
