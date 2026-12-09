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
- Botón "en vivo" de herramientas (`TOOLS` en `pro.js`): Monitor → ejemplo-ecosistema.vercel.app, Radar → radarejemplo.vercel.app, SocialBrief → traki-gules.vercel.app.
- Las cifras de Monitor, Radar y presupuesto son de ejemplo (rotulado en la página).
