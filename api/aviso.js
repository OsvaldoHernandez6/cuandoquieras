// Aviso por WhatsApp a Osvaldo cuando llega un contacto por cualquier formulario del sitio.
// Usa la API oficial de WhatsApp (Meta). Variables en Vercel > Settings > Environment Variables:
//   WHATSAPP_TOKEN     token permanente de un usuario del sistema (secreto: nunca va en el código)
//   WHATSAPP_PHONE_ID  identificador del número que envía
//   WHATSAPP_TEMPLATE  opcional, por defecto nuevo_contacto
//   WHATSAPP_LANG      opcional, por defecto es
const DESTINO = '56951179298'; // fijo: este servicio solo puede escribirle a este número
const ORIGENES = ['https://www.cuandoquieras.cl', 'https://cuandoquieras.cl'];
let recientes = [];

// Meta no acepta saltos de línea ni espacios repetidos dentro de una variable
const limpio = (v, max) => String(v == null ? '' : v).replace(/[\u0000-\u001f\u007f]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, max) || '-';

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') return res.status(405).json({ ok: false });
  if (!ORIGENES.includes(req.headers.origin)) return res.status(403).json({ ok: false });
  const { WHATSAPP_TOKEN, WHATSAPP_PHONE_ID, WHATSAPP_TEMPLATE, WHATSAPP_LANG } = process.env;
  if (!WHATSAPP_TOKEN || !WHATSAPP_PHONE_ID) return res.status(503).json({ ok: false, motivo: 'sin configurar' });

  let b;
  try { b = typeof req.body === 'string' ? JSON.parse(req.body) : req.body; } catch (e) { b = null; }
  if (!b || typeof b !== 'object' || !b.nombre) return res.status(400).json({ ok: false });

  // Freno simple contra abuso: máximo 10 avisos por minuto
  const ahora = Date.now();
  recientes = recientes.filter((t) => ahora - t < 60000);
  if (recientes.length >= 10) return res.status(429).json({ ok: false });
  recientes.push(ahora);

  const campos = { nombre: limpio(b.nombre, 80), contacto: limpio(b.contacto, 140), detalle: limpio(b.detalle, 160), origen: limpio(b.origen, 120) };
  try {
    const r = await fetch(`https://graph.facebook.com/v23.0/${WHATSAPP_PHONE_ID}/messages`, {
      method: 'POST',
      signal: AbortSignal.timeout(8000),
      headers: { Authorization: `Bearer ${WHATSAPP_TOKEN}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        messaging_product: 'whatsapp', to: DESTINO, type: 'template',
        template: {
          name: WHATSAPP_TEMPLATE || 'nuevo_contacto', language: { code: WHATSAPP_LANG || 'es' },
          components: [{ type: 'body', parameters: Object.entries(campos).map(([k, text]) => ({ type: 'text', parameter_name: k, text })) }]
        }
      })
    });
    if (!r.ok) {
      const e = await r.json().catch(() => ({}));
      console.error('WhatsApp rechazó el aviso', r.status, e.error && e.error.code, e.error && e.error.message);
      return res.status(502).json({ ok: false });
    }
    return res.status(200).json({ ok: true });
  } catch (e) {
    console.error('No se pudo enviar el aviso de WhatsApp', e.name);
    return res.status(502).json({ ok: false });
  }
};
