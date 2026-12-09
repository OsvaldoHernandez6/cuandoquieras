(function () {
  'use strict';
  var WA = '56951179298';
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var root = document.documentElement;

  /* ---------- Medición: GTM (dataLayer) + Meta Pixel ---------- */
  function track(gaEvent, fbEvent, params) {
    try { window.dataLayer = window.dataLayer || []; window.dataLayer.push(Object.assign({ event: gaEvent }, params || {})); } catch (e) {}
    try { if (window.fbq && fbEvent) window.fbq('track', fbEvent, params || {}); } catch (e) {}
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a');
    if (!a) return;
    var href = a.getAttribute('href') || '';
    var where = a.getAttribute('data-ubicacion') || 'otro';
    if (href.indexOf('wa.me') > -1) track('whatsapp_click', 'Contact', { ubicacion: where, pagina: location.pathname });
    else if (href.indexOf('instagram.com') > -1) track('instagram_click', null, { ubicacion: where });
    else if (a.hasAttribute('data-curso')) track('click_curso', null, { curso: a.getAttribute('data-curso') });
    else if (a.hasAttribute('data-tool')) track('click_herramienta', null, { herramienta: a.getAttribute('data-tool') });
  });

  /* ---------- Tema claro / oscuro (claro por defecto) ---------- */
  document.querySelectorAll('.theme').forEach(function (btn) {
    var label = function () {
      var dark = root.getAttribute('data-theme') === 'dark';
      btn.setAttribute('aria-label', dark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro');
      btn.title = btn.getAttribute('aria-label');
    };
    label();
    btn.addEventListener('click', function () {
      var dark = root.getAttribute('data-theme') !== 'dark';
      if (dark) root.setAttribute('data-theme', 'dark'); else root.removeAttribute('data-theme');
      try { localStorage.setItem('cq-theme', dark ? 'dark' : 'light'); } catch (e) {}
      document.querySelectorAll('.theme').forEach(function (b) { b.setAttribute('aria-label', dark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'); b.title = b.getAttribute('aria-label'); });
      var meta = document.querySelector('meta[name="theme-color"]'); if (meta) meta.content = dark ? '#0B0B0C' : '#F3F3EF';
      track('cambio_tema', null, { tema: dark ? 'oscuro' : 'claro' });
    });
  });

  /* ---------- Vistas de ejemplo "en vivo" ---------- */
  var t = 0;
  var fmt = function (n) { return Math.round(n).toLocaleString('es-CL'); };
  var bars = document.querySelectorAll('.bars');
  bars.forEach(function (b) {
    for (var i = 0; i < 16; i++) {
      var el = document.createElement('i');
      if (i >= 10) el.className = 'on';
      el.style.animationDuration = (2 + (i % 5) * 0.4) + 's';
      b.appendChild(el);
    }
  });
  function tick() {
    var set = function (k, v) { document.querySelectorAll('[data-live="' + k + '"]').forEach(function (el) { el.textContent = v; }); };
    set('secs', (t % 5) + 1);
    set('sessions', fmt(12480 + t * 7));
    set('sales', fmt(318 + Math.floor(t / 3)));
    set('spend', '$' + fmt(1240 + t) + 'K');
    set('roas', (4.4 + (t % 6) * 0.04).toFixed(1).replace('.', ',') + 'x');
    bars.forEach(function (b) {
      Array.prototype.forEach.call(b.children, function (el, i) { el.style.height = (30 + i * 4 + ((i * 37 + t * 13) % 18)) + '%'; });
    });
    var w = [42 + 6 * Math.sin(t / 2), 28 + 4 * Math.cos(t / 3), 18 + 4 * Math.sin(t / 2.5), 12];
    var sum = w.reduce(function (a, b) { return a + b; }, 0);
    w.forEach(function (x, i) {
      var p = Math.round((x / sum) * 100) + '%';
      document.querySelectorAll('[data-alloc="' + i + '"]').forEach(function (el) {
        if (el.tagName === 'I') el.style.width = p; else el.textContent = p;
      });
    });
    t++;
  }
  tick();
  if (!reduce) setInterval(tick, 1800);

  /* ---------- Pestañas Monitor / Radar ---------- */
  var tabs = document.querySelectorAll('.tabs [role="tab"]');
  var TOOLS = {
    monitor: { url: 'monitor · tu-marca', live: 'https://wa.me/' + WA + '?text=' + encodeURIComponent('Hola Osvaldo, quiero ver Monitor en tiempo real'), label: 'Pedir demo de Monitor en vivo', cls: 'btn-g',
      ai: 'Tus ventas desde Instagram subieron esta semana. Sugerencia: reforzar el conjunto de remarketing.' },
    radar: { url: 'radar · tu-categoría', live: 'https://radar.adsnotdead.digital', label: 'Ver Radar en tiempo real', cls: 'btn-l',
      ai: 'Nadie en tu categoría usa video corto educativo. Ahí hay una oportunidad para tu marca.' }
  };
  function show(name) {
    var tool = TOOLS[name];
    tabs.forEach(function (b) { b.setAttribute('aria-selected', b.getAttribute('data-tab') === name ? 'true' : 'false'); b.tabIndex = b.getAttribute('data-tab') === name ? 0 : -1; });
    document.querySelectorAll('[data-panel]').forEach(function (p) { p.hidden = p.getAttribute('data-panel') !== name; });
    var u = document.getElementById('tool-url'); if (u) u.textContent = tool.url;
    var ai = document.getElementById('tool-ai'); if (ai) ai.textContent = tool.ai;
    var go = document.getElementById('tool-live');
    if (go) {
      go.href = tool.live; go.setAttribute('data-tool', name);
      go.classList.remove('btn-g', 'btn-l'); go.classList.add(tool.cls);
      go.querySelector('span:last-child').textContent = tool.label + ' ↗';
    }
  }
  tabs.forEach(function (b, i) {
    b.addEventListener('click', function () { show(b.getAttribute('data-tab')); });
    b.addEventListener('keydown', function (e) {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      var n = tabs[(i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length];
      n.focus(); show(n.getAttribute('data-tab'));
    });
  });
  if (tabs.length) show('monitor');

  /* ---------- Formularios (FormSubmit) ---------- */
  var COURSES = {
    'ads': { title: 'Ads (Meta Ads)', open: true },
    'estrategia-de-contenidos': { title: 'Estrategia de contenido', open: false },
    'ga4-tag-manager': { title: 'GA4 + Tag Manager', open: false }
  };
  var startCurso = new URLSearchParams(location.search).get('curso');
  document.querySelectorAll('form.js-pro').forEach(function (form) {
    var kind = form.getAttribute('data-form');
    var err = form.querySelector('.err');
    var btn = form.querySelector('button[type="submit"]');
    var sel = form.querySelector('select[name="curso_slug"]');
    if (sel && startCurso && COURSES[startCurso]) sel.value = startCurso;
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (btn.disabled) return;
      var bad = Array.prototype.filter.call(form.querySelectorAll('[required]'), function (f) { return !f.checkValidity(); });
      if (bad.length) { err.textContent = 'Revisa tu nombre, WhatsApp y correo para poder contactarte.'; err.hidden = false; bad[0].focus(); return; }
      err.hidden = true;
      var data = {};
      new FormData(form).forEach(function (v, k) { data[k] = v; });
      var c = null;
      if (kind === 'academia') {
        c = COURSES[data.curso_slug] || COURSES.ads;
        data.curso = c.title; data.tipo = c.open ? 'Inscripción' : 'Lista de espera';
        data._subject = data.tipo + ': ' + c.title + ' — cuando quieras';
        delete data.curso_slug;
      } else {
        data._subject = 'Contacto web — Osvaldo Hernández / cuando quieras';
      }
      data.pagina = location.pathname;
      var label = btn.textContent;
      btn.disabled = true; btn.textContent = 'Enviando…';
      fetch(form.getAttribute('action').replace('formsubmit.co/', 'formsubmit.co/ajax/'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(data)
      }).then(function (r) {
        if (!r.ok) throw new Error('send');
        var done = form.parentNode.querySelector('.done');
        var first = (data.nombre || '').trim().split(' ')[0];
        done.querySelector('h3').textContent = '¡Listo' + (first ? ', ' + first : '') + '!';
        done.querySelector('p').textContent = c
          ? (c.open ? 'Recibí tu inscripción a ' + c.title + '. Te escribo por WhatsApp en menos de 24 h con los contenidos, valores y formas de pago.' : 'Quedaste en la lista de espera de ' + c.title + '. Te aviso primero cuando abran las inscripciones.')
          : 'Recibí tus datos. Te escribo por WhatsApp en menos de 24 h para agendar nuestra reunión de 30 minutos.';
        form.hidden = true; done.hidden = false;
        track('generate_lead', 'Lead', kind === 'academia'
          ? { form: 'academia', curso: c.title, tipo: data.tipo, pagina: location.pathname }
          : { form: 'contacto', necesidad: data.necesidad, pagina: location.pathname });
      }).catch(function () {
        err.textContent = 'No pude enviar el formulario. Escríbeme por WhatsApp al +56 9 5117 9298 o a osvaldo.hernandez.o@gmail.com.';
        err.hidden = false; btn.disabled = false; btn.textContent = label;
      });
    });
  });
})();
