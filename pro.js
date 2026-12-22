(function () {
  'use strict';
  var WA = '56951179298';
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var root = document.documentElement;

  /* ---------- Medición: GTM (dataLayer) + Meta Pixel ---------- */
  function enviar(d) { // Web3Forms: envía los datos al correo de Osvaldo. La clave es pública.
    var x = { access_key: '0cf197fc-e424-4ac2-9e50-ebeda0924fb4', from_name: 'cuando quieras' }, k;
    for (k in d) if (['_template', '_captcha', '_honey', '_subject'].indexOf(k) < 0) x[k] = d[k];
    x.subject = d._subject || 'Contacto web: cuando quieras';
    if (d.email || d.correo) x.replyto = d.email || d.correo;
    if (d._honey) x.botcheck = true;
    return fetch('https://api.web3forms.com/submit', { method: 'POST', headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' }, body: JSON.stringify(x) })
      .then(function (r) { return r.json().then(function (j) { if (!r.ok || String(j.success) !== 'true') throw new Error('send'); return r; }); });
  }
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
    if (typeof shares !== 'undefined') w.forEach(function (x, i) { shares[i] = (x / sum) * 100; });
    set('visits', fmt(1284 + Math.round(40 * Math.sin(t / 1.7)) + t * 3));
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


  /* ---------- Animaciones en canvas ---------- */
  var BRAND = ['#00E07A', '#9B8CFF', '#FFC83D', '#FF6B4A'];
  var isDark = function () { return root.getAttribute('data-theme') === 'dark'; };
  function setup(canvas) {
    var ctx = canvas.getContext('2d'), w = 0, h = 0;
    var size = function () {
      var r = canvas.getBoundingClientRect(), d = Math.min(window.devicePixelRatio || 1, 2);
      w = r.width; h = r.height; canvas.width = Math.round(w * d); canvas.height = Math.round(h * d);
      ctx.setTransform(d, 0, 0, d, 0, 0);
    };
    size(); window.addEventListener('resize', size);
    return { ctx: ctx, w: function () { return w; }, h: function () { return h; } };
  }
  function loop(canvas, draw) {
    var visible = true, raf = 0;
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { visible = es[0].isIntersecting; if (visible && !raf) raf = requestAnimationFrame(step); }).observe(canvas);
    function step(ts) { raf = 0; draw(ts || 0); if (visible && !reduce) raf = requestAnimationFrame(step); }
    raf = requestAnimationFrame(step);
  }
  var rgba = function (hex, a) { var n = parseInt(hex.slice(1), 16); return 'rgba(' + (n >> 16) + ',' + ((n >> 8) & 255) + ',' + (n & 255) + ',' + a + ')'; };

  /* Hero: red de datos con pulsos que viajan entre nodos */
  document.querySelectorAll('.fx-net').forEach(function (cv) {
    var S = setup(cv), ctx = S.ctx, nodes = [], pulses = [];
    var count = function () { return Math.max(18, Math.min(42, Math.round(S.w() * S.h() / 24000))); };
    var seed = function () {
      nodes = [];
      for (var i = 0; i < count(); i++) nodes.push({ x: Math.random() * S.w(), y: Math.random() * S.h(), vx: (Math.random() - .5) * .18, vy: (Math.random() - .5) * .18, c: BRAND[i % 7 === 0 ? 1 : 0] });
    };
    seed(); window.addEventListener('resize', seed);
    var LINK = 140;
    loop(cv, function () {
      var W = S.w(), H = S.h(), dark = isDark();
      ctx.clearRect(0, 0, W, H);
      nodes.forEach(function (n) {
        n.x += n.vx; n.y += n.vy;
        if (n.x < 0 || n.x > W) n.vx *= -1;
        if (n.y < 0 || n.y > H) n.vy *= -1;
      });
      for (var i = 0; i < nodes.length; i++) for (var j = i + 1; j < nodes.length; j++) {
        var a = nodes[i], b = nodes[j], dx = a.x - b.x, dy = a.y - b.y, d = Math.sqrt(dx * dx + dy * dy);
        if (d < LINK) {
          ctx.strokeStyle = dark ? 'rgba(243,243,239,' + (0.09 * (1 - d / LINK)) + ')' : 'rgba(11,11,12,' + (0.09 * (1 - d / LINK)) + ')';
          ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
          if (pulses.length < 6 && Math.random() < 0.0012) pulses.push({ a: a, b: b, t: 0, c: Math.random() < .7 ? BRAND[0] : BRAND[1] });
        }
      }
      nodes.forEach(function (n) { ctx.fillStyle = rgba(n.c, dark ? .45 : .55); ctx.beginPath(); ctx.arc(n.x, n.y, 1.8, 0, 6.283); ctx.fill(); });
      pulses = pulses.filter(function (p) {
        p.t += 0.01; if (p.t >= 1) return false;
        var x = p.a.x + (p.b.x - p.a.x) * p.t, y = p.a.y + (p.b.y - p.a.y) * p.t;
        var g = ctx.createRadialGradient(x, y, 0, x, y, 8); g.addColorStop(0, rgba(p.c, .6)); g.addColorStop(1, rgba(p.c, 0));
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, 8, 0, 6.283); ctx.fill();
        return true;
      });
    });
  });

  /* Inversión: tráfico que fluye hacia cada canal según el presupuesto */
  var shares = [45, 28, 17, 10];
  document.querySelectorAll('.fx-traffic').forEach(function (cv) {
    var S = setup(cv), ctx = S.ctx, dots = [];
    loop(cv, function () {
      var W = S.w(), H = S.h();
      ctx.clearRect(0, 0, W, H);
      if (Math.random() < 0.35) for (var k = 0; k < 1; k++) {
        var r = Math.random() * 100, ch = 0, acc = 0;
        for (var i = 0; i < 4; i++) { acc += shares[i]; if (r < acc) { ch = i; break; } }
        var start = 0; for (var q = 0; q < ch; q++) start += shares[q];
        var tx = W * (start + Math.random() * shares[ch]) / 100;
        dots.push({ x: Math.random() * W * .15, y: 4 + Math.random() * 18, tx: tx, ty: H - 2, t: 0, s: 0.005 + Math.random() * 0.005, c: BRAND[ch] });
      }
      dots = dots.filter(function (d) {
        d.t += d.s; if (d.t >= 1) return false;
        var e = d.t * d.t * (3 - 2 * d.t);
        var x = d.x + (d.tx - d.x) * e, y = d.y + (d.ty - d.y) * (d.t * d.t);
        ctx.fillStyle = rgba(d.c, 0.15 + 0.55 * (1 - Math.abs(d.t - .5) * 2));
        ctx.beginPath(); ctx.arc(x, y, 1.8, 0, 6.283); ctx.fill();
        return true;
      });
      if (dots.length > 260) dots.splice(0, dots.length - 260);
    });
  });

  /* Herramientas: gráfico de tráfico en vivo que avanza */
  document.querySelectorAll('.fx-live').forEach(function (cv) {
    var S = setup(cv), ctx = S.ctx, N = 60, a = [], b = [], off = 0, last = 0, base = 55;
    var next = function () {
      base += (Math.random() - .47) * 4; base = Math.max(30, Math.min(85, base));
      a.push(base + Math.sin(a.length / 3) * 4); b.push(base * .38 + (Math.random() - .5) * 6);
      if (a.length > N + 2) { a.shift(); b.shift(); }
    };
    for (var i = 0; i < N + 2; i++) next();
    var path = function (arr, W, H, step, fill, color) {
      ctx.beginPath();
      arr.forEach(function (v, i) { var x = i * step - off * step, y = H - (v / 100) * H; if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y); });
      if (fill) {
        ctx.lineTo((arr.length - 1) * step - off * step, H); ctx.lineTo(-off * step, H); ctx.closePath();
        var g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, rgba(color, .22)); g.addColorStop(1, rgba(color, 0));
        ctx.fillStyle = g; ctx.fill();
      } else { ctx.strokeStyle = color; ctx.lineWidth = 2; ctx.lineJoin = 'round'; ctx.stroke(); }
    };
    loop(cv, function (ts) {
      var W = S.w(), H = S.h(), step = W / N, dark = isDark();
      if (!last) last = ts;
      off += (ts - last) / 1100; last = ts;
      while (off >= 1) { off -= 1; next(); }
      ctx.clearRect(0, 0, W, H);
      ctx.strokeStyle = dark ? 'rgba(243,243,239,.06)' : 'rgba(11,11,12,.06)'; ctx.lineWidth = 1;
      for (var g = 1; g < 4; g++) { ctx.beginPath(); ctx.moveTo(0, H * g / 4); ctx.lineTo(W, H * g / 4); ctx.stroke(); }
      path(a, W, H, step, true, '#00E07A'); path(a, W, H, step, false, '#00E07A');
      path(b, W, H, step, true, '#9B8CFF'); path(b, W, H, step, false, '#9B8CFF');
      var lx = (a.length - 1) * step - off * step, ly = H - (a[a.length - 1] / 100) * H;
      ctx.fillStyle = '#00E07A'; ctx.beginPath(); ctx.arc(Math.min(lx, W - 4), ly, 4, 0, 6.283); ctx.fill();
      ctx.fillStyle = 'rgba(0,224,122,.25)'; ctx.beginPath(); ctx.arc(Math.min(lx, W - 4), ly, 7 + 1.5 * Math.sin(ts / 500), 0, 6.283); ctx.fill();
    });
  });

  /* ---------- Pestañas Monitor / Radar ---------- */
  var tabs = document.querySelectorAll('.tabs [role="tab"]');
  var TOOLS = {
    monitor: { url: 'monitor · tu-marca', live: 'https://ejemplo-ecosistema.vercel.app/', label: 'Ver Monitor en tiempo real', cls: 'btn-g',
      ai: 'Tus ventas desde Instagram subieron esta semana. Sugerencia: reforzar el conjunto de remarketing.' },
    radar: { url: 'radar · tu-categoría', live: 'https://radarejemplo.vercel.app/', label: 'Ver Radar en tiempo real', cls: 'btn-l',
      ai: 'Nadie en tu categoría usa video corto educativo. Ahí hay una oportunidad para tu marca.' },
    socialbrief: { url: 'socialbrief · tu-marca', live: 'https://wa.me/56951179298?text=' + encodeURIComponent('Hola Osvaldo, quiero ver una demo de SocialBrief'), label: 'Ver SocialBrief en tiempo real', cls: 'btn-s',
      ai: 'Tus reels educativos duplican el alcance del resto. Para el próximo mes, prioriza ese formato.' }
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
      go.classList.remove('btn-g', 'btn-l', 'btn-s'); go.classList.add(tool.cls);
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

  /* ---------- Formularios (Web3Forms) ---------- */
  var COURSES = {
    'ads': { title: 'Curso de Meta Ads', open: true },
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
      enviar(data).then(function (r) {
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
