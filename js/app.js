/* =====================================================================
   INSTAFOLIO — funcionamiento
   (El contenido se edita en js/contenido.js y js/marcas.js, o desde editor.html.)
   ===================================================================== */
(() => {
  'use strict';
  const D = window.INSTAFOLIO;
  // vista previa desde editor.html: usa el borrador guardado en este navegador
  const BORRADOR = /[?&]borrador\b/.test(location.search);
  if (BORRADOR) { try { const b = JSON.parse(localStorage.getItem('if-editor-marcas')); if (Array.isArray(b)) D.marcas = b; } catch (e) {} }
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const isPh = s => typeof s === 'string' && /^\[.*\]$/.test(s.trim());
  // lo que sigue [entre corchetes] solo se ve en la vista previa del editor
  const listo = s => s && (BORRADOR || !isPh(s)) ? s : '';
  const t = s => isPh(s) ? `<span class="ph">${esc(s)}</span>` : esc(s);
  // si una imagen falla por un corte de conexión, se vuelve a pedir hasta 3 veces
  addEventListener('error', e => {
    const i = e.target; if (!i || i.tagName !== 'IMG' || (i._n = (i._n || 0) + 1) > 3) return;
    setTimeout(() => { i.src = i.src.split('?')[0] + '?r=' + i._n; }, 300 * i._n);
  }, true);
  const safe = (fn, fb = null) => { try { return fn(); } catch (e) { return fb; } };
  const local = { get: k => safe(() => localStorage.getItem(k)), set: (k, v) => safe(() => localStorage.setItem(k, v)) };
  const session = { get: k => safe(() => sessionStorage.getItem(k)), set: (k, v) => safe(() => sessionStorage.setItem(k, v)) };

  /* ---------- Íconos ---------- */
  const P = {
    perfil: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/>',
    marcas: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
    tijera: '<circle cx="6" cy="6.5" r="2.8"/><circle cx="6" cy="17.5" r="2.8"/><path d="M8.4 8 20 17M8.4 16 20 7"/>',
    cv: '<path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5M10 13h6M10 17h6"/>',
    avion: '<path d="M21 3L10 14"/><path d="M21 3l-7 18-4-7-7-4z"/>',
    luna: '<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/>',
    sol: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    pin: '<path d="M12 21s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="9" r="2.5"/>',
    izq: '<path d="M15 5l-7 7 7 7"/>',
    der: '<path d="M9 5l7 7-7 7"/>',
    cerrar: '<path d="M6 6l12 12M18 6L6 18"/>',
    maletin: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18"/>',
    chispa: '<path d="M12 3l2.2 5.8L20 11l-5.8 2.2L12 19l-2.2-5.8L4 11l5.8-2.2z"/>',
    lapiz: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M14 6l4 4"/>',
    birrete: '<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5"/>',
    foto: '<rect x="4" y="4" width="16" height="16" rx="2.5"/><circle cx="9" cy="9.5" r="1.5"/><path d="M20 15l-4.5-4.5L6 20"/>',
    galeria: '<rect x="7" y="7" width="13" height="13" rx="2"/><path d="M4 16V6a2 2 0 0 1 2-2h10"/>',
    play: '<path d="M8 5v14l11-7z" fill="currentColor" stroke="none"/>',
    externo: '<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
    navegador: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M6.5 6.5h.01M9.5 6.5h.01"/>',
    campana: '<path d="M6 16v-5a6 6 0 0 1 12 0v5l2 2H4z"/><path d="M10 20a2 2 0 0 0 4 0"/>',
    correo: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3.5 7l8.5 6 8.5-6"/>',
    valla: '<rect x="3" y="4" width="18" height="10" rx="1"/><path d="M8 14v6M16 14v6"/>',
    mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
    ojo: '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    corazon: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',
    comentario: '<path d="M20 12a8 8 0 0 1-11.8 7L4 20l1.1-4A8 8 0 1 1 20 12z"/>',
    compartir: '<path d="M21 3L10 14"/><path d="M21 3l-7 18-4-7-7-4z"/>',
    guardar: '<path d="M6 3h12v18l-6-4-6 4z"/>',
    folder: '<path d="M4 9.5a2 2 0 0 1 2-2h5.2l2.3 2.6H24a2 2 0 0 1 2 2V22a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z" transform="scale(.8)" stroke="#fff" stroke-width="2.6"/><path d="M10 11v5l4.2-2.5z" fill="#fff" stroke="none"/>'
  };
  const icon = (n, cls = 'ico') => `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true">${P[n] || ''}</svg>`;
  const paintIcons = (root = document) => $$('[data-icon]', root).forEach(el => { el.outerHTML = icon(el.dataset.icon); });
  paintIcons();

  const toast = (() => {
    const el = $('#toast'); let tm;
    return msg => { el.textContent = msg; el.classList.add('on'); clearTimeout(tm); tm = setTimeout(() => el.classList.remove('on'), 2600); };
  })();

  /* =====================================================================
     1. INTRO
     ===================================================================== */
  const intro = $('#intro');
  const skipIntro = BORRADOR || location.hash.startsWith('#/') || session.get('if-intro') === '1';

  function startIntro() {
    const notif = $('#notif'), hint = $('#hint');
    // Fondo líquido que reacciona al mouse
    const cv = $('#bg'), ctx = cv.getContext('2d');
    let CW, CH;
    const fit = () => { CW = 320; CH = Math.round(320 * innerHeight / Math.max(innerWidth, 1)); cv.width = CW; cv.height = CH; };
    fit(); addEventListener('resize', fit);
    const blobs = [
      { c: '190,140,255', r: .58, ax: .30, ay: .25, fx: .21, fy: .17, p: 0.0, cx: .15, cy: .20, pull: .25 },
      { c: '126,95,208', r: .65, ax: .25, ay: .30, fx: .16, fy: .23, p: 1.7, cx: .85, cy: .45, pull: .15 },
      { c: '192,140,255', r: .55, ax: .28, ay: .22, fx: .19, fy: .14, p: 3.1, cx: .40, cy: .95, pull: .30 },
      { c: '24,17,52', r: .52, ax: .22, ay: .28, fx: .24, fy: .19, p: 4.4, cx: .50, cy: .40, pull: -.20 },
      { c: '28,20,60', r: .48, ax: .30, ay: .20, fx: .13, fy: .26, p: 5.2, cx: .80, cy: .90, pull: -.15 }
    ];
    let mx = .5, my = .55, sx = .5, sy = .55, energy = 0, tt = 0, hasMouse = false, pmx = null, pmy = null, prevT = performance.now();
    const onMove = e => {
      const nx = e.clientX / innerWidth, ny = e.clientY / innerHeight;
      if (pmx !== null) energy = Math.min(energy + Math.hypot(nx - pmx, ny - pmy) * 6, 3);
      pmx = mx = nx; pmy = my = ny; hasMouse = true;
    };
    addEventListener('pointermove', onMove);
    function paint(now) {
      if (intro.hidden) return;
      const dt = Math.min((now - prevT) / 1000, .05); prevT = now;
      energy *= Math.pow(.25, dt); tt += dt * (1 + energy * 1.6);
      const tx = hasMouse ? mx : .5 + .2 * Math.sin(tt * .3), ty = hasMouse ? my : .6 + .15 * Math.cos(tt * .25);
      sx += (tx - sx) * Math.min(1, dt * 2.2); sy += (ty - sy) * Math.min(1, dt * 2.2);
      ctx.fillStyle = '#2B2350'; ctx.fillRect(0, 0, CW, CH);
      const S = Math.max(CW, CH);
      for (const b of blobs) {
        const x = (b.cx + b.ax * Math.sin(tt * b.fx * 2 + b.p) + (sx - .5) * b.pull) * CW;
        const y = (b.cy + b.ay * Math.cos(tt * b.fy * 2 + b.p) + (sy - .5) * b.pull) * CH;
        const r = b.r * S * (1 + .08 * Math.sin(tt * .5 + b.p));
        const g = ctx.createRadialGradient(x, y, 0, x, y, r);
        g.addColorStop(0, `rgba(${b.c},1)`); g.addColorStop(.5, `rgba(${b.c},.85)`); g.addColorStop(1, `rgba(${b.c},0)`);
        ctx.fillStyle = g; ctx.fillRect(0, 0, CW, CH);
      }
      const g = ctx.createRadialGradient(sx * CW, sy * CH, 0, sx * CW, sy * CH, S * (.32 + energy * .05));
      g.addColorStop(0, 'rgba(205,160,255,.85)'); g.addColorStop(1, 'rgba(205,160,255,0)');
      ctx.fillStyle = g; ctx.fillRect(0, 0, CW, CH);
      if (!reduce) requestAnimationFrame(paint);
    }
    requestAnimationFrame(paint);

    // Hora del momento en que la están viendo
    const clockEl = $('#clock'), dateEl = $('#date');
    const h12 = /h1[12]/.test(new Intl.DateTimeFormat([], { hour: 'numeric' }).resolvedOptions().hourCycle || '');
    const tick = () => {
      const d = new Date(); let h = d.getHours(); if (h12) h = h % 12 || 12;
      clockEl.textContent = h + ':' + String(d.getMinutes()).padStart(2, '0');
      const f = d.toLocaleDateString('es', { weekday: 'long', day: 'numeric', month: 'long' });
      dateEl.textContent = f.charAt(0).toUpperCase() + f.slice(1);
    };
    tick(); const clockTimer = setInterval(tick, 1000);

    // Llega la notificación
    setTimeout(() => notif.classList.add('in'), 700);
    notif.addEventListener('animationend', e => {
      if (e.animationName === 'drop') { notif.classList.remove('in'); notif.classList.add('ready'); }
      if (e.animationName === 'buzz') notif.classList.remove('buzz');
    });
    if (matchMedia('(hover: hover)').matches) hint.textContent = 'Pasa el mouse o haz clic para abrirla';
    setTimeout(() => hint.classList.add('show'), 2600);
    const buzzTimer = setInterval(() => { if (notif.classList.contains('ready') && !notif.matches(':hover')) notif.classList.add('buzz'); }, 4500);

    // Abrir con clic, o dejando el mouse encima (solo si se mueve de verdad)
    let opened = false, hoverTimer = null, lastX = null, lastY = null;
    notif.addEventListener('click', open);
    document.addEventListener('mousemove', e => {
      const real = lastX !== null && (e.clientX !== lastX || e.clientY !== lastY);
      lastX = e.clientX; lastY = e.clientY;
      if (real && notif.contains(e.target) && !hoverTimer) hoverTimer = setTimeout(open, 650);
    });
    notif.addEventListener('mouseleave', () => { clearTimeout(hoverTimer); hoverTimer = null; });
    if (reduce) { notif.classList.add('ready'); }

    function open() {
      if (opened || !notif.classList.contains('ready')) return;
      opened = true; clearInterval(buzzTimer); clearInterval(clockTimer); clearTimeout(hoverTimer);
      removeEventListener('pointermove', onMove);
      const r = notif.getBoundingClientRect();
      const sheet = document.createElement('div');
      sheet.className = 'sheet';
      Object.assign(sheet.style, { top: r.top + 'px', left: r.left + 'px', width: r.width + 'px', height: r.height + 'px', borderRadius: '28px' });
      document.body.appendChild(sheet);
      notif.style.opacity = '0'; hint.style.opacity = '0';
      const bg = getComputedStyle(document.body).backgroundColor;
      requestAnimationFrame(() => requestAnimationFrame(() => {
        Object.assign(sheet.style, { top: '0px', left: '0px', width: '100vw', height: '100vh', borderRadius: '0px', backgroundColor: bg });
      }));
      setTimeout(() => {
        intro.hidden = true; document.body.classList.remove('locked'); session.set('if-intro', '1');
        revealApp();
        sheet.style.transition = 'opacity .45s'; sheet.style.opacity = '0';
        setTimeout(() => sheet.remove(), 500);
      }, reduce ? 0 : 780);
    }
  }

  /* =====================================================================
     2. PERFIL
     ===================================================================== */
  const P0 = D.perfil;
  const H = D.historias.filter(h => !h.oculta);
  // todos los videos editados: los de contenido.js y los de marcas.js cuyo tipo incluya "edición"
  const EDICION = [
    ...(D.edicion || []).flatMap(m => m.proyectos.map(p => ({ ...p, _marca: m, herramientas: m.herramientas }))),
    ...D.marcas.flatMap(m => (m.proyectos || []).filter(p => /edici/i.test(p.tipo)).map(p => ({ ...p, _marca: m })))
  ];
  // proyectos de todas las marcas reunidos por tipo (se abren desde la historia Skills)
  const porTipo = re => D.marcas.flatMap(m => (m.proyectos || []).filter(p => re.test(p.tipo) && !isPh(p.titulo)).map(p => ({ ...p, _marca: m })));
  D.colecciones = [
    { id: 'guiones', nombre: 'Guiones', icono: 'play', re: /guion/i },
    { id: 'carruseles', nombre: 'Carruseles', icono: 'galeria', re: /carrusel/i },
    { id: 'landing', nombre: 'Landing pages', icono: 'navegador', re: /landing/i }
  ].map(c => ({ ...c, color: '#6A2BE0', coleccion: true, proyectos: porTipo(c.re) }));
  D.colecciones.forEach(c => { const n = new Set(c.proyectos.map(p => p._marca.id)).size; c.resumen = n > 1 ? `De ${n} marcas distintas.` : ''; });
  const seen = new Set((session.get('if-seen') || '').split(',').filter(Boolean));

  function renderProfile() {
    const n = P0.indicadores;
    const marcas = n.marcas === 'auto' ? D.marcas.length : n.marcas;
    const allSeen = H.every(h => seen.has(h.id));
    $('#profile').innerHTML = `
      <button class="avatar ${allSeen ? 'seen' : ''}" data-story="0" aria-label="Ver historias de ${esc(P0.nombre)}">
        <img src="${esc(P0.foto)}" alt="Foto de ${esc(P0.nombre)}" width="168" height="168">
      </button>
      <div class="pf-info">
        <div class="pf-top"><h1 class="pf-user">@${esc(P0.usuario)}</h1><span class="pf-role">${t(P0.cargo)}</span></div>
        <ul class="pf-stats">
          <li><b>${t(String(marcas))}</b>marcas</li>
          <li><b>${t(n.anios)}</b>años de experiencia</li>
        </ul>
        <div class="pf-bio">
          <p class="pf-name">${t(P0.nombre)}</p>
          <p>${t(P0.bio)}</p>
          <p class="pf-loc">${icon('pin')}${t(P0.ubicacion)}</p>
        </div>
        <div class="pf-actions">
          <button class="btn btn-main" data-action="contacto">Trabajemos juntos</button>
          ${P0.cv ? '<button class="btn btn-soft" data-action="cv">Ver CV</button>' : ''}
        </div>
      </div>`;
    // En el celular, la bio y los botones van debajo a todo lo ancho
    const info = $('.pf-info'), bio = $('.pf-bio'), act = $('.pf-actions');
    const place = () => {
      const mobile = innerWidth < 768;
      const prof = $('#profile');
      if (mobile && bio.parentElement === info) { prof.append(bio, act); }
      if (!mobile && bio.parentElement === prof) { info.append(bio, act); }
    };
    place(); addEventListener('resize', place);
  }

  function renderHighlights() {
    $('#highlights').innerHTML = H.map((h, i) => `
      <button class="hl ${seen.has(h.id) ? 'seen' : ''}" data-story="${i}">
        <span class="hl-ring"><span class="hl-in">${h.portada ? `<img src="${esc(h.portada)}" alt="" loading="lazy">` : icon(h.icono || 'chispa')}</span></span>
        <span class="hl-label">${t(h.titulo)}</span>
      </button>`).join('');
  }

  function openCV() {
    if (P0.cv) window.open(P0.cv, '_blank', 'noopener');
    else toast('[CV pendiente: agrega el archivo en js/contenido.js]');
  }

  /* =====================================================================
     3. PESTAÑAS Y FEED
     ===================================================================== */
  const TABS = {
    marcas: { lista: () => D.marcas, ruta: 'marca', intro: 'Trabajos realizados por marca' },
    edicion: { intro: 'Videos editados por mí' }
  };
  let currentTab = 'marcas';

  const tags = arr => (arr || []).filter(Boolean).map(s => `<span>${t(s)}</span>`).join('');
  const cover = (item, src) => src
    ? `<img src="${esc(src)}" alt="" loading="lazy" decoding="async">`
    : `<span class="type-cover"><span class="tc-name">${t(item.nombre)}</span><span class="tc-note">Portada pendiente</span></span>`;

  // color de marca: acepta "CDF5A3" o "#CDF5A3" y elige texto claro u oscuro según el fondo
  function brandVars(color, fb = '#333333') {
    let c = String(color || '').trim();
    if (/^[0-9a-f]{3}([0-9a-f]{3})?$/i.test(c)) c = '#' + c;
    if (!/^#[0-9a-f]{3}([0-9a-f]{3})?$/i.test(c)) c = fb;
    let h = c.slice(1); if (h.length === 3) h = h.replace(/./g, x => x + x);
    const [r, g, b] = [0, 2, 4].map(i => parseInt(h.substr(i, 2), 16) / 255).map(v => v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4));
    const L = .2126 * r + .7152 * g + .0722 * b;
    return `--c:${c};--on-c:${L > .45 ? '#111113' : '#ffffff'};`;
  }
  // feed de marcas: logo centrado sobre el color de la marca (o el nombre si aún no hay logo)
  const logoCover = item => `<span class="logo-cover">${item.logo
    ? `<img src="${esc(item.logo)}" alt="${esc(item.nombre)}" loading="lazy">`
    : `<span class="lc-name">${t(item.nombre)}</span><span class="lc-note">Logo pendiente</span>`}</span>`;

  function tileHTML(item, ruta, src, extra = '', i = 0, label = '') {
    return `<a class="tile rise" href="#/${ruta}/${encodeURIComponent(item.id)}${extra}" style="${brandVars(item.color, '#3a3a3c')}${item.fondo ? `--tile-bg:${esc(item.fondo)};` : ''}--d:${(i % 3) * 0.06}s"
        aria-label="${esc(label || item.nombre)}: ${esc(item.categoria)}">
      ${ruta === 'marca' ? logoCover(item) : cover(item, src)}
      ${(item.proyectos || []).length > 1 ? `<span class="badge">${icon('galeria')}</span>` : ''}
      <span class="ov">
        <span class="ov-name">${t(label || item.nombre)}</span>
        <span class="ov-cat">${t(item.categoria)}</span>
        <span class="ov-tags">${tags(item.especialidades)}</span>
        <span class="ov-go">${(item.proyectos || []).length > 1 ? 'Explorar proyectos' : 'Explorar proyecto'}</span>
      </span>
    </a>`;
  }

  const reelHTML = (p, i) => `<button class="reel rise" data-reel="${i}" style="${brandVars(p._marca.color)}--d:${(i % 4) * 0.06}s" aria-label="${esc(p.titulo)}, ${esc(p._marca.nombre)}. Ver video">
      ${projCover(p) ? `<img src="${esc(projCover(p))}" alt="" loading="lazy" decoding="async">` : ''}
      <span class="reel-pill">${icon('tijera')}${t(p.tipo)}</span>
      <span class="reel-b"><b>${t(p.titulo)}</b><span class="reel-l"><span>${t(p._marca.nombre)}</span>${metricsHTML(p, 'reel-m', 1)}</span></span>
    </button>`;

  function renderFeed(tab, animate) {
    currentTab = tab;
    const cfg = TABS[tab], feed = $('#feed');
    const firstCover = it => it.portada || ((it.proyectos || []).map(p => p.portada || (p.piezas && p.piezas[0])).find(Boolean)) || '';
    const html = tab === 'edicion' ? EDICION.map(reelHTML).join('') : cfg.lista().map((it, i) => tileHTML(it, cfg.ruta, firstCover(it), '', i)).join('');
    feed.className = 'feed' + (tab === 'edicion' ? ' reels' : '') + (animate && !reduce ? ' swap' : '');
    feed.innerHTML = html;
    feed.setAttribute('aria-labelledby', 'tab-' + tab);
    $('#tab-intro').textContent = cfg.intro;
    $$('.tab').forEach(b => { const on = b.dataset.tab === tab; b.setAttribute('aria-selected', on); b.tabIndex = on ? 0 : -1; });
    moveTabBar();
    observeRise();
    setNavCurrent(tab);
  }

  function moveTabBar() {
    const b = $(`.tab[data-tab="${currentTab}"]`), bar = $('#tab-bar'), tabs = $('#tabs');
    if (!b) return;
    const r = b.getBoundingClientRect(), tr = tabs.getBoundingClientRect();
    bar.style.left = (r.left - tr.left) + 'px'; bar.style.width = r.width + 'px';
  }
  addEventListener('resize', moveTabBar);

  let io;
  function observeRise() {
    const els = $$('.rise:not(.on)');
    if (reduce || !('IntersectionObserver' in window)) { els.forEach(e => e.classList.add('on')); return; }
    io = io || new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('on'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -40px 0px' });
    els.forEach(e => io.observe(e));
  }

  $('#tabs').addEventListener('click', e => { const b = e.target.closest('.tab'); if (b && b.dataset.tab !== currentTab) renderFeed(b.dataset.tab, true); });
  $('#tabs').addEventListener('keydown', e => {
    if (!['ArrowLeft', 'ArrowRight'].includes(e.key)) return;
    const keys = Object.keys(TABS), i = keys.indexOf(currentTab);
    const nx = keys[(i + (e.key === 'ArrowRight' ? 1 : keys.length - 1)) % keys.length];
    renderFeed(nx, true); $(`.tab[data-tab="${nx}"]`).focus();
  });

  /* ---------- Barra lateral ---------- */
  if (!P0.cv) $$('[data-nav="cv"]').forEach(b => { b.parentElement.hidden = true; });
  function setNavCurrent(key) {
    $$('.side .nav-btn[data-nav]').forEach(b => b.setAttribute('aria-current', String(b.dataset.nav === key)));
  }
  document.addEventListener('click', e => {
    const n = e.target.closest('[data-nav]');
    if (n) {
      e.preventDefault();
      const k = n.dataset.nav;
      if (k === 'perfil') { scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }); setNavCurrent('perfil'); }
      else if (TABS[k]) { if (k !== currentTab) renderFeed(k, true); $('#tabs').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' }); }
      else if (k === 'cv') openCV();
      else if (k === 'contacto') Stories.open(H.findIndex(h => h.id === 'contacto'));
      return;
    }
    const a = e.target.closest('[data-action]');
    if (a) { a.dataset.action === 'cv' ? openCV() : Stories.open(H.findIndex(h => h.id === 'contacto')); return; }
    const rl = e.target.closest('[data-reel]');
    if (rl) { Detail.open({ nombre: 'Edición', proyectos: EDICION }, +rl.dataset.reel); return; }
    const s = e.target.closest('[data-story]');
    if (s) Stories.open(+s.dataset.story);
  });

  /* ---------- Modo claro / oscuro ---------- */
  const isDark = () => {
    const a = document.documentElement.getAttribute('data-theme');
    return a ? a === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
  };
  function paintTheme() {
    $$('[data-theme-toggle]').forEach(b => {
      const dark = isDark();
      b.querySelector('svg').outerHTML = icon(dark ? 'sol' : 'luna');
      const l = b.querySelector('.lbl'); if (l) l.textContent = dark ? 'Modo claro' : 'Modo oscuro';
    });
  }
  $$('[data-theme-toggle]').forEach(b => b.addEventListener('click', () => {
    const next = isDark() ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next); local.set('if-theme', next); paintTheme();
  }));
  paintTheme();

  /* =====================================================================
     4. CARRUSEL (reutilizable)
     ===================================================================== */
  function slideHTML(m, item) {
    if (!m) return `<div class="slide"><p class="empty-media"><span class="ph">[Agrega aquí las piezas de ${esc(item.nombre)}]</span></p></div>`;
    const cap = m.pie ? `<p class="cap">${t(m.pie)}</p>` : '';
    if (m.tipo === 'embed') return `<div class="slide"><iframe data-src="${esc(m.src)}" title="${esc(m.pie || 'Video')}" allowfullscreen loading="lazy"></iframe></div>`;
    if (m.tipo === 'video') return `<div class="slide"><video src="${esc(m.src)}" ${m.poster ? `poster="${esc(m.poster)}"` : ''} controls playsinline preload="none"></video>${cap}</div>`;
    if (m.tipo === 'enlace') return `<div class="slide"><div class="ext">
        ${m.miniatura ? `<img src="${esc(m.miniatura)}" alt="${esc(m.pie || '')}" loading="lazy">` : ''}
        <a class="play" href="${esc(m.url)}" target="_blank" rel="noopener" aria-label="Ver video: ${esc(m.pie || '')} (se abre en otra pestaña)"><span>${icon('play')}</span></a>
      </div>${cap}</div>`;
    return `<div class="slide"><img src="${esc(m.src)}" alt="${esc(m.pie || item.nombre)}" loading="lazy" decoding="async">${cap}</div>`;
  }

  function Carousel(root, items, item, start = 0) {
    const list = items.length ? items : [null];
    root.innerHTML = `
      <div class="track">${list.map(m => slideHTML(m, item)).join('')}</div>
      ${list.length > 1 ? `<span class="counter" aria-live="polite"></span>
        <button class="car-btn l" aria-label="Imagen anterior">${icon('izq')}</button>
        <button class="car-btn r" aria-label="Imagen siguiente">${icon('der')}</button>` : ''}`;
    const track = $('.track', root), counter = $('.counter', root), L = $('.car-btn.l', root), R = $('.car-btn.r', root);
    let i = Math.min(Math.max(start, 0), list.length - 1);
    function go(n) {
      i = Math.min(Math.max(n, 0), list.length - 1);
      track.style.transform = `translateX(${-i * 100}%)`;
      if (counter) counter.textContent = `${i + 1} / ${list.length}`;
      if (L) L.disabled = i === 0; if (R) R.disabled = i === list.length - 1;
      // carga perezosa de reels incrustados y pausa de videos ocultos
      $$('.slide', root).forEach((s, k) => {
        const f = $('iframe[data-src]', s); if (f && Math.abs(k - i) <= 1) { f.src = f.dataset.src; f.removeAttribute('data-src'); }
        const v = $('video', s); if (v && k !== i) v.pause();
      });
    }
    if (L) L.onclick = () => go(i - 1);
    if (R) R.onclick = () => go(i + 1);
    // deslizar con el dedo o el mouse
    let x0 = null;
    track.addEventListener('pointerdown', e => { x0 = e.clientX; });
    track.addEventListener('pointerup', e => { if (x0 === null) return; const dx = e.clientX - x0; x0 = null; if (Math.abs(dx) > 45) go(i + (dx < 0 ? 1 : -1)); });
    if (reduce) track.style.transition = 'none';
    go(i);
    return { next: () => go(i + 1), prev: () => go(i - 1) };
  }

  /* =====================================================================
     5. UNIVERSO DE MARCA (arco de proyectos) + DETALLE DE PROYECTO
     ===================================================================== */
  const LISTS = { marca: 'marcas', tipo: 'colecciones' };
  const typeIcon = tipo => {
    const k = String(tipo || '').toLowerCase();
    if (/carrusel/.test(k)) return 'galeria';
    if (/^post/.test(k)) return 'foto';
    if (/guion|edici|reel|video|motion|presentaci/.test(k)) return 'play';
    if (/landing|web/.test(k)) return 'navegador';
    if (/push|notific/.test(k)) return 'campana';
    if (/whatsapp/.test(k)) return 'comentario';
    if (/in-?app|banner/.test(k)) return 'foto';
    if (/mail|correo/.test(k)) return 'correo';
    if (/valla|ooh|roll/.test(k)) return 'valla';
    if (/cuña|radio|locuci/.test(k)) return 'mic';
    if (/art[ií]culo|reportaje|copy/.test(k)) return 'cv';
    return 'chispa';
  };
  const initials = n => String(n).replace(/[\[\]]/g, '').split(/\s+/).filter(w => w.length > 2 || /^[A-Z]/.test(w)).slice(0, 2).map(w => w[0]).join('').toUpperCase() || 'N';
  const mono = (it, cls = 'mono') => `<span class="${cls}" style="${brandVars(it.color)}">${it.logo ? `<img src="${esc(it.logo)}" alt="">` : it.icono ? icon(it.icono) : esc(initials(it.nombre))}</span>`;
  const projCover = p => p.portada || (p.piezas && p.piezas[0] && (p.piezas[0].src || p.piezas[0])) || '';

  // país de cada publicación (dibujado, porque en Windows los emojis de banderas no se ven)
  const PAISES = {
    ec: ['Ecuador', '<path fill="#FFDD00" d="M0 0h30v20H0z"/><path fill="#034EA2" d="M0 10h30v10H0z"/><path fill="#ED1C24" d="M0 15h30v5H0z"/><path d="M8.5 5.6Q12 3.6 15 5.4q3-1.8 6.5.2-3 .3-4.6 2.2h-3.8Q11.5 5.9 8.5 5.6z" fill="#3B2A1A"/><ellipse cx="15" cy="10.8" rx="3" ry="4" fill="#8FC7E8" stroke="#7A5A14" stroke-width=".9"/><path d="M12.5 12.2 15 9l2.5 3.2Q17 14.5 15 14.6q-2-.1-2.5-2.4z" fill="#3E7D3A"/>'],
    co: ['Colombia', '<path fill="#FCD116" d="M0 0h30v20H0z"/><path fill="#003893" d="M0 10h30v10H0z"/><path fill="#CE1126" d="M0 15h30v5H0z"/>'],
    do: ['República Dominicana', '<path fill="#fff" d="M0 0h30v20H0z"/><path fill="#002D62" d="M0 0h12.5v7.5H0zM17.5 12.5H30V20H17.5z"/><path fill="#CE1126" d="M17.5 0H30v7.5H17.5zM0 12.5h12.5V20H0z"/><circle cx="15" cy="10" r="1.5" fill="#2F7D3B"/>'],
    pe: ['Perú', '<path fill="#D91023" d="M0 0h30v20H0z"/><path fill="#fff" d="M10 0h10v20H10z"/>'],
    br: ['Brasil', '<path fill="#009C3B" d="M0 0h30v20H0z"/><path fill="#FFDF00" d="M15 2l12 8-12 8L3 10z"/><circle cx="15" cy="10" r="4.2" fill="#002776"/><path d="M11 9.2q4.3-.6 7.9 2.3" fill="none" stroke="#fff" stroke-width="1"/>']
  };
  const flag = p => PAISES[p.pais] ? `<svg class="flag" viewBox="0 0 30 20" aria-hidden="true">${PAISES[p.pais][1]}</svg>` : '';
  const paisNombre = p => PAISES[p.pais] ? PAISES[p.pais][0] : '';

  // Instagram, TikTok y YouTube se previsualizan solos a partir del link
  function embedFor(p) {
    if (p.sinVistaPrevia) return null;
    const u = p.url || ''; let m;
    // TikTok: el reproductor (player/v1) muestra el video; el embed/v2 a veces solo invita a abrir la app
    if ((m = `${p.embed || ''} ${u}`.match(/tiktok\.com\/(?:embed\/v2|player\/v1|(?:@[^/]*\/)?video)\/(\d+)/))) return { src: `https://www.tiktok.com/player/v1/${m[1]}?rel=0`, kind: 'v' };
    if (p.embed) return { src: p.embed, kind: /youtube/.test(p.embed) ? 'yt' : 'v' };
    if ((m = u.match(/instagram\.com\/(reel|p|tv)\/([\w-]+)/))) return { src: `https://www.instagram.com/${m[1]}/${m[2]}/embed/`, kind: m[1] === 'p' ? 'v' : 'reel' };
    if ((m = u.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/shorts\/)([\w-]{11})/))) return { src: `https://www.youtube.com/embed/${m[1]}`, kind: /shorts/.test(u) ? 'v' : 'yt' };
    return null;
  }
  const linkLabel = u => /instagram/.test(u) ? 'Ver en Instagram' : /tiktok/.test(u) ? 'Ver en TikTok' : /youtu/.test(u) ? 'Ver en YouTube' : 'Abrir enlace';

  // métricas de la publicación: { vistas, likes, comentarios, compartidos, guardados }
  const METRICAS = [['vistas', 'ojo', 'vistas'], ['likes', 'corazon', 'likes'], ['comentarios', 'comentario', 'comentarios'], ['compartidos', 'compartir', 'compartidos'], ['guardados', 'guardar', 'guardados']];
  const fmtNum = v => {
    if (typeof v === 'string' && !/^\d+$/.test(v.trim())) return v.trim();
    const n = Number(v);
    if (!isFinite(n)) return String(v);
    if (n >= 1e6) return (n / 1e6).toLocaleString('es', { maximumFractionDigits: 1 }) + ' M';
    if (n >= 1e4) return (n / 1e3).toLocaleString('es', { maximumFractionDigits: 1 }) + ' mil';
    return n.toLocaleString('es');
  };
  const metricList = p => METRICAS.filter(([k]) => p.metricas && p.metricas[k] !== undefined && p.metricas[k] !== '');
  function metricsHTML(p, cls, max = 5) {
    const ms = metricList(p).slice(0, max);
    if (!ms.length) return '';
    return `<span class="${cls}">${ms.map(([k, ic, lab]) => `<span title="${lab}">${icon(ic)}<b>${esc(fmtNum(p.metricas[k]))}</b><i class="sr">${lab}</i></span>`).join('')}</span>`;
  }
  // transcripción (cuñas, menciones, guiones): una línea por renglón; (entre paréntesis) = acotación
  const scriptHTML = txt => String(txt).split(/\n{2,}/).map(bloque => `<div class="sc-b">${bloque.split('\n').map(l => {
    const x = l.trim(); if (!x) return '';
    if (/^\(.*\)$/.test(x)) return `<p class="sc-acot">${esc(x.slice(1, -1))}</p>`;
    if (/^#\s*/.test(x)) return `<p class="sc-h">${esc(x.replace(/^#\s*/, ''))}</p>`;
    return `<p>${esc(x)}</p>`;
  }).join('')}</div>`).join('');

  function trapFocus(e, root) {
    const f = $$('a[href], button:not([disabled]), iframe, video, [tabindex]:not([tabindex="-1"])', root).filter(el => el.offsetParent !== null && !el.closest('[hidden]'));
    if (!f.length) return;
    const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }

  /* ---------- Detalle de un proyecto ---------- */
  const Detail = (() => {
    const box = $('#pv'), panel = $('#pv-panel');
    let brand = null, idx = 0, car = null, lastFocus = null, onIndex = null;

    // piezas mostradas en el canal donde se publican
    const pieza = (p, s, k) => `<img src="${esc(s.src || s)}" alt="${esc(s.pie || `${p.titulo}, pieza ${k + 1}`)}" decoding="async">`;
    const CANALES = {
      whatsapp: (p, b) => `<div class="cn cn-wa" tabindex="0"><header>${mono(b)}<b>${esc(b.nombre)}</b></header><div>${p.piezas.map((s, k) => `<figure>${pieza(p, s, k)}</figure>`).join('')}</div></div>`,
      inapp: (p, b) => `<div class="cn cn-app" tabindex="0"><div class="cel"><header>${b.logo ? `<img src="${esc(b.logo)}" alt="${esc(b.nombre)}">` : esc(b.nombre)}</header>${p.piezas.map((s, k) => pieza(p, s, k)).join('')}${'<i></i>'.repeat(6)}</div></div>`,
      mailing: p => `<div class="cn cn-mail" tabindex="0">${p.piezas.map((s, k) => pieza(p, s, k)).join('')}</div>`,
      articulo: p => `<div class="cn cn-art" tabindex="0">${p.piezas.map((s, k) => pieza(p, s, k)).join('')}</div>`,
      rollup: p => `<div class="cn cn-roll"><div>${pieza(p, p.piezas[0], 0)}</div></div>`
    };

    // si la pieza es más larga que la pantalla, invita a deslizar (se va al empezar a bajar)
    function avisoDeslizar(el, p) {
      const c = $('.cn', el); if (!c) return;
      const b = document.createElement('button');
      b.className = 'cn-baja'; b.hidden = true;
      b.innerHTML = `<span>${{ mailing: 'Desliza para ver el correo completo', articulo: 'Desliza para leer el artículo' }[p.canal] || 'Desliza para ver más'}${icon('der')}</span>`;
      c.append(b);
      const ver = () => { b.hidden = c.scrollHeight - c.clientHeight < 60; };
      ver(); $$('img', c).forEach(i => i.addEventListener('load', ver));
      c.addEventListener('scroll', () => b.classList.toggle('ido', c.scrollTop > 30), { passive: true });
      b.onclick = () => c.scrollBy({ top: c.clientHeight * .8, behavior: reduce ? 'auto' : 'smooth' });
    }

    function media(p) {
      if (p.notificaciones && p.notificaciones.length) {
        return `<div class="push-stage"><div class="push-stack">${p.notificaciones.map((n, k) => `
          <div class="pn" style="--k:${k}"><span class="app-icon sm" aria-hidden="true">${icon('folder')}</span>
            <span class="pn-b"><span class="pn-r"><b>${esc((p._marca || brand).nombre)}</b><small>ahora</small></span><strong>${t(n.titulo)}</strong><span>${t(n.texto)}</span></span></div>`).join('')}
        </div></div>`;
      }
      if (p.transcripcion) return `<div class="script-stage"><div class="script-paper"><span class="sc-label">${icon(typeIcon(p.tipo))}${t(p.tipo)}</span>${scriptHTML(p.transcripcion)}</div></div>`;
      if (p.canal && CANALES[p.canal] && (p.piezas || []).length) return CANALES[p.canal](p, p._marca || brand);
      const em = embedFor(p);
      // en los reels se recorta la franja de abajo: Instagram pone ahí un conteo de likes atrasado
      if (em && em.kind === 'reel') return `<div class="embed-stage"><div class="ig-reel"><div><iframe src="${esc(em.src)}" title="${esc(p.titulo)}" loading="lazy" scrolling="no" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe></div></div></div>`;
      if (em) return `<div class="embed-stage"><iframe class="${em.kind === 'yt' ? 'wide' : ''}" src="${esc(em.src)}" title="${esc(p.titulo)}" loading="lazy" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe></div>`;
      if (p.piezas && p.piezas.length) return null; // carrusel
      if (p.sinVistaPrevia && p.portada && p.url) return `<div class="embed-stage"><a class="cover-link" href="${esc(p.url)}" target="_blank" rel="noopener"><img src="${esc(p.portadaDetalle || p.portada)}" alt="${esc(p.titulo)}"><span>${linkLabel(p.url)}${icon('externo')}</span></a></div>`;
      if (p.portada) return `<div class="slide solo"><img src="${esc(p.portada)}" alt="${esc(p.titulo)}"></div>`;
      return `<div class="type-stage" style="${brandVars((p._marca || brand).color)}">${icon(typeIcon(p.tipo))}<b>${t(p.titulo)}</b><span>${t(p.tipo)}</span></div>`;
    }

    function render() {
      const p = brand.proyectos[idx], n = brand.proyectos.length;
      const links = [];
      if (p.url) links.push({ texto: linkLabel(p.url), url: p.url });
      if (p.enlace && p.enlace.url) links.push(p.enlace);
      panel.innerHTML = `
        <button class="pv-close" data-close aria-label="Cerrar proyecto">${icon('cerrar')}</button>
        <div class="media" id="pv-media"></div>
        <div class="body">
          <header class="pv-head">${mono(p._marca || brand)}<div><p class="pv-cat">${t((p._marca || brand).nombre)}</p></div></header>
          <span class="type-chip">${icon(typeIcon(p.tipo))}${t(p.tipo)}</span>${flag(p) ? `<span class="type-chip pais">${flag(p)}${paisNombre(p)}</span>` : ''}
          <h2 class="pv-title" id="pv-title">${t(p.titulo)}</h2>
          ${listo(p.descripcion) ? `<p class="pv-desc">${t(p.descripcion)}</p>` : ''}
          ${metricsHTML(p, 'pv-metrics')}
          ${(p.herramientas || []).length ? `<div class="pv-tools"><span>Editado con</span><div class="chips">${tags(p.herramientas)}</div></div>` : ''}
          ${p.resultado ? `<div class="result-line"><span>Resultado</span><b>${t(p.resultado)}</b></div>` : ''}
          ${links.length ? `<div class="pv-links">${links.map((l, k) => `<a class="btn ${k ? 'btn-soft' : 'btn-main'}" href="${esc(l.url)}" target="_blank" rel="noopener">${t(l.texto)}${icon('externo')}</a>`).join('')}</div>` : ''}
          ${n > 1 ? `<footer class="pv-foot">
            <button data-go="-1">Anterior<b>${t(brand.proyectos[(idx - 1 + n) % n].titulo)}</b></button>
            <button class="nx" data-go="1">Siguiente<b>${t(brand.proyectos[(idx + 1) % n].titulo)}</b></button>
          </footer>` : ''}
        </div>`;
      const m = media(p), mediaEl = $('#pv-media');
      if (m === null) { car = Carousel(mediaEl, p.piezas.map(s => typeof s === 'string' ? { src: s, pie: '' } : s), brand, 0); }
      else { car = null; mediaEl.innerHTML = m; avisoDeslizar(mediaEl, p); }
      $('#pv-prev').hidden = $('#pv-next').hidden = n < 2;
      if (onIndex) onIndex(idx);
    }

    function open(b, i, cb) {
      brand = b; idx = i; onIndex = cb;
      if (box.hidden) { lastFocus = document.activeElement; box.hidden = false; document.body.classList.add('locked'); requestAnimationFrame(() => box.classList.add('open')); }
      render(); $('.pv-close', panel).focus();
    }
    function close() {
      if (box.hidden) return;
      box.classList.remove('open');
      if (!Universe.isOpen()) document.body.classList.remove('locked');
      setTimeout(() => { box.hidden = true; panel.innerHTML = ''; }, reduce ? 0 : 300);
      if (lastFocus) lastFocus.focus({ preventScroll: true });
    }
    const step = d => { const n = brand.proyectos.length; idx = (idx + d + n) % n; render(); };
    box.addEventListener('click', e => {
      if (e.target.closest('[data-close]')) close();
      const g = e.target.closest('[data-go]'); if (g) step(+g.dataset.go);
    });
    $('#pv-prev').onclick = () => step(-1);
    $('#pv-next').onclick = () => step(1);
    document.addEventListener('keydown', e => {
      if (box.hidden || !$('#sv').hidden) return;
      e.stopImmediatePropagation();
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') car ? car.next() : step(1);
      if (e.key === 'ArrowLeft') car ? car.prev() : step(-1);
      if (e.key === 'Tab') trapFocus(e, box);
    }, true);
    return { open, close, isOpen: () => !box.hidden };
  })();

  /* ---------- Fondo vivo de cada marca: degradado granulado que fluye y sigue al mouse ---------- */
  const BrandBg = (() => {
    const cv = document.createElement('canvas');
    cv.className = 'uv-bg'; cv.setAttribute('aria-hidden', 'true');
    let gl = null, U = {}, raf = 0, on = false, host = null, last = 0, idleAt = -1e9, tick = 0;
    const col = [.5, .5, .5], want = [.5, .5, .5], base = [1, 1, 1];
    const mouse = { x: .5, y: .62, tx: .5, ty: .62, s: 0 };
    const rgb = hex => {
      let c = String(hex || '').trim().replace(/^#/, '');
      if (c.length === 3) c = c.replace(/./g, x => x + x);
      if (!/^[0-9a-f]{6}$/i.test(c)) c = '777777';
      return [0, 2, 4].map(i => parseInt(c.substr(i, 2), 16) / 255);
    };
    const FS = `precision highp float;
      uniform vec2 R,M; uniform float T,S,K; uniform vec3 C,B;
      float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
      float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
        return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
      float fb(vec2 p){float v=0.,a=.5;for(int i=0;i<4;i++){v+=a*n(p);p=p*2.03+vec2(1.7,9.2);a*=.5;}return v;}
      void main(){
        vec2 uv=gl_FragCoord.xy/R; float asp=R.x/R.y;
        vec2 p=vec2(uv.x*asp,uv.y), m=vec2(M.x*asp,M.y), d=p-m;
        float r=length(d), f=exp(-r*r*2.6), t=T*.045;
        p+=d/(r+1e-4)*f*(.16+S*.4);
        vec2 q=vec2(fb(p*1.+vec2(0.,t)),fb(p*1.+vec2(5.2,1.3)-t));
        float v=fb(p*.7+q*1.7+vec2(t*.6,-t*.4));
        float band=smoothstep(.4,1.,1.-abs(sin(v*6.+T*.1)));
        float g=band*.9+f*.3;
        g*=1.-.5*exp(-((uv.x-.5)*(uv.x-.5)*5.+(uv.y-.4)*(uv.y-.4)*9.));
        vec3 c=mix(B,C,clamp(g*K,0.,1.));
        c+=(h(floor(gl_FragCoord.xy)+fract(T*7.)*91.)-.5)*.045;
        gl_FragColor=vec4(c,1.);
      }`;
    function init() {
      if (gl !== null) return !!gl;
      try {
        gl = cv.getContext('webgl', { antialias: false, alpha: false }) || false;
        if (!gl) return false;
        const sh = (type, src) => { const o = gl.createShader(type); gl.shaderSource(o, src); gl.compileShader(o); return o; };
        const pr = gl.createProgram();
        gl.attachShader(pr, sh(gl.VERTEX_SHADER, 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'));
        gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr);
        if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) { gl = false; return false; }
        gl.useProgram(pr);
        gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
        const loc = gl.getAttribLocation(pr, 'a'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
        ['R', 'M', 'T', 'S', 'K', 'C', 'B'].forEach(k => (U[k] = gl.getUniformLocation(pr, k)));
      } catch (e) { gl = false; }
      return !!gl;
    }
    function palette() {
      const dark = isDark();
      const bg = getComputedStyle(document.documentElement).getPropertyValue('--bg').trim() || (dark ? '#0b0b0c' : '#ffffff');
      base.splice(0, 3, ...rgb(bg));
      return dark;
    }
    function setColor(hex) {
      const dark = palette();
      let c = rgb(hex);
      const L = .2126 * c[0] + .7152 * c[1] + .0722 * c[2];
      if (dark) c = c.map(v => v * .75 + .25 * .85);          // en oscuro: brillo suave, como luz sobre negro
      else if (L > .6) c = c.map(v => v * .78);                 // colores muy claros: un poco más de cuerpo sobre blanco
      want.splice(0, 3, ...c);
      U.k = dark ? .7 : .62;
    }
    function size() {
      const s = .6, w = Math.max(2, Math.round(cv.clientWidth * s)), h = Math.max(2, Math.round(cv.clientHeight * s));
      if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; gl.viewport(0, 0, w, h); }
    }
    function draw(now) {
      size();
      const dt = Math.min(.05, (now - (last || now)) / 1000); last = now;
      if (++tick % 60 === 0) palette();
      if (now - idleAt > 3000) { const k = now / 1000; mouse.tx = .5 + Math.sin(k * .21) * .3; mouse.ty = .6 + Math.cos(k * .17) * .2; }
      const ox = mouse.x, oy = mouse.y, e = reduce ? 1 : Math.min(1, dt * 2.6);
      mouse.x += (mouse.tx - mouse.x) * e; mouse.y += (mouse.ty - mouse.y) * e;
      const sp = Math.hypot(mouse.x - ox, mouse.y - oy) / (dt || .016);
      mouse.s += (Math.min(1.2, sp * .8) - mouse.s) * Math.min(1, dt * 2.5);
      for (let i = 0; i < 3; i++) col[i] += (want[i] - col[i]) * (reduce ? 1 : Math.min(1, dt * 3));
      gl.uniform2f(U.R, cv.width, cv.height); gl.uniform2f(U.M, mouse.x, mouse.y);
      gl.uniform1f(U.T, reduce ? 12 : now / 1000); gl.uniform1f(U.S, mouse.s); gl.uniform1f(U.K, U.k);
      gl.uniform3fv(U.C, col); gl.uniform3fv(U.B, base);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    }
    function loop(now) { if (!on) return; draw(now); if (!reduce) raf = requestAnimationFrame(loop); }
    function move(e) {
      const r = host.getBoundingClientRect();
      mouse.tx = (e.clientX - r.left) / r.width; mouse.ty = 1 - (e.clientY - r.top) / r.height; idleAt = performance.now();
    }
    return {
      // se llama en cada render del universo: vuelve a poner el canvas y cambia al color de la marca
      show(box, hex) {
        if (!init()) return;
        if (host !== box) { host = box; box.addEventListener('pointermove', move, { passive: true }); box.addEventListener('pointerdown', move, { passive: true }); }
        box.prepend(cv); box.classList.add('has-bg');
        const first = !on; setColor(hex);
        if (first) { col.splice(0, 3, ...want); on = true; last = 0; cancelAnimationFrame(raf); raf = requestAnimationFrame(loop); }
        else if (reduce) requestAnimationFrame(loop);
      },
      hide() { on = false; cancelAnimationFrame(raf); }
    };
  })();

  /* ---------- Universo de una marca ---------- */
  const Universe = (() => {
    const box = $('#uv');
    let ruta = null, lista = null, idx = 0, item = null, cards = [], raf = 0, lastFocus = null, openedHere = false;
    let view = local.get('if-view') || 'arco';
    // estado del arco (off, vel y pitch van en px medidos a lo largo del arco)
    let W, H, cx, cy, rx, ry, pitch = 0, period, arc = [], size, N, loop, off = 0, vel = 0, hover = false, drag = null, dragged = false, prevT = 0, target = null;

    function cardHTML(p, i) {
      const src = projCover(p);
      return `<button class="card${src && /^art[ií]culo/i.test(p.tipo) ? ' con-titulo' : ''}" data-i="${i}" style="${brandVars(item.color)}" aria-label="${esc(p.tipo)}: ${esc(p.titulo)}${flag(p) ? `, ${paisNombre(p)}` : ''}">
        ${src ? `<img src="${esc(src)}" alt="" loading="lazy" decoding="async" draggable="false">` : p.transcripcion ? `<span class="card-script">${esc(String(p.transcripcion).replace(/^#.*$/m, '').replace(/\s+/g, ' ').trim().slice(0, 170))}…</span>` : `<span class="card-ph">${icon(typeIcon(p.tipo))}<b>${t(p.titulo)}</b></span>`}
        <span class="card-type"${flag(p) ? ` title="${paisNombre(p)}"` : ''}>${icon(typeIcon(p.tipo))}${t(p.tipo)}${flag(p)}</span>
        <span class="card-title">${t(p.titulo)}</span>
        ${metricsHTML(p, 'card-metrics', 2)}
      </button>`;
    }

    function render() {
      item = lista[idx];
      const ps = item.proyectos || [];
      const prev = lista[(idx - 1 + lista.length) % lista.length], next = lista[(idx + 1) % lista.length];
      const tipos = [...new Set(ps.map(p => p.tipo).filter(x => !isPh(x)))];
      box.innerHTML = `
        <div class="uv-top">
          <span class="uv-pill">${mono(item, 'mono sm')}<span>${t(item.nombre)}</span></span>
          <div class="uv-switch" role="group" aria-label="Forma de ver los proyectos">
            <button data-view="arco" aria-pressed="${view === 'arco'}">Arco</button>
            <button data-view="grid" aria-pressed="${view === 'grid'}">Cuadrícula</button>
          </div>
          <button class="uv-close" data-uv-close aria-label="Volver al perfil">${icon('cerrar')}</button>
        </div>
        <div class="uv-scroll">
          <div class="uv-center">
            ${tipos.length && !item.coleccion ? `<p class="uv-eyebrow">${tipos.slice(0, 4).map(esc).join(', ')}</p>` : ''}
            <h2 class="uv-title" id="uv-title">${t(item.nombre)}</h2>
            <p class="uv-text">${t(item.resumen || item.descripcion)}</p>
            <div class="uv-actions">
              ${item.coleccion ? '' : '<button class="btn btn-main" data-case>Ver caso completo</button>'}
              <span class="uv-hint">${view === 'arco' ? 'Arrastra el arco o toca una tarjeta' : 'Toca una tarjeta para verla'}</span>
            </div>
          </div>
          <div class="orbit" id="orbit">${ps.map(cardHTML).join('')}</div>
        </div>
        ${lista.length > 1 ? `<nav class="uv-nav" aria-label="Otras marcas">
          <button data-brand="-1">${icon('izq')}<span>${t(prev.nombre)}</span></button>
          <button data-brand="1"><span>${t(next.nombre)}</span>${icon('der')}</button>
        </nav>` : ''}
        <aside class="case" id="case" hidden aria-label="Caso completo"></aside>`;
      cards = $$('.card', box);
      box.classList.toggle('grid', view === 'grid');
      N = cards.length; loop = N > 5; off = 0; pitch = 0; vel = 0; target = null;
      measure();
      if (view === 'arco') { position(); start(); } else stop();
      BrandBg.show(box, item.color);
      if (!reduce) $('.uv-center', box).animate([{ opacity: 0, translate: '0 10px' }, { opacity: 1, translate: '0 0' }], { duration: 500, easing: 'cubic-bezier(.2,.8,.2,1)' });
    }

    function measure() {
      W = box.clientWidth; H = box.clientHeight;
      const mobile = W < 700;
      cx = W / 2; cy = mobile ? H * .5 : H * .6;
      rx = mobile ? W * .72 : W * .5; ry = mobile ? H * .26 : H * .46;
      size = loop
        ? Math.min(Math.max(2 * Math.PI / Math.min(Math.max(N, 9), 11) * (rx + ry) / 2, mobile ? 110 : 170), mobile ? 150 : 270)
        : (mobile ? 140 : 240);
      // ventanas bajas: que la tarjeta de arriba no se esconda bajo la barra
      size = Math.min(size, Math.max(96, H * .3));
      ry = Math.max(40, Math.min(ry, cy - size / 2 - 76));
      const before = pitch;
      // tarjetas siempre juntas: la distancia sale de su tamaño, no de cuántas hay
      pitch = size * 1.08;
      const clear = 330 + size * .65; // radio en que las tarjetas de los lados no pisan el texto
      if (!mobile) rx = Math.max(rx, clear);
      if (!loop) pitch = Math.min(pitch, Math.max(rx * (mobile ? .34 : .36), (W - size - 40) / Math.max(1, N - 1)));
      if (loop) {
        // con pocos proyectos el arco se cierra hasta que la fila lo llena, sin huecos
        const min = mobile ? rx : clear;
        while (rx > min && seen() > N * pitch) rx = Math.max(min, rx - 10);
        pitch = Math.max(pitch, seen() / N);
      }
      period = N * pitch;
      arc = arcTable(Math.PI);
      if (before) { off *= pitch / before; target = null; }
      box.style.setProperty('--card', size + 'px');
    }

    // largo del arco desde arriba hasta cada ángulo, para repartir las tarjetas a la misma distancia
    function arcTable(max) {
      const n = 180, h = max / n, out = [0];
      for (let k = 1; k <= n; k++) { const a = (k - .5) * h; out.push(out[k - 1] + Math.hypot(rx * Math.cos(a), ry * Math.sin(a)) * h); }
      return out;
    }
    const seen = () => 2 * arcTable(1.83).pop(); // tramo donde las tarjetas se ven (después se desvanecen)
    function angleAt(len) {
      const d = Math.abs(len), n = arc.length - 1;
      if (d >= arc[n]) return Math.PI;
      let lo = 0, hi = n;
      while (hi - lo > 1) { const m = (lo + hi) >> 1; if (arc[m] <= d) lo = m; else hi = m; }
      return Math.sign(len) * (lo + (d - arc[lo]) / (arc[hi] - arc[lo])) * Math.PI / n;
    }
    const baseOf = i => loop ? i * pitch : (i - (N - 1) / 2) * pitch;

    function position() {
      for (let i = 0; i < N; i++) {
        let len = baseOf(i) + off;
        if (loop) len -= period * Math.round(len / period);
        const th = angleAt(len);
        const c = Math.cos(th), s = Math.sin(th);
        const x = cx + rx * s - size / 2, y = cy - ry * c - size / 2;
        const o = Math.min(1, Math.max(0, (c + .25) / .45));
        const el = cards[i];
        el.style.transform = `translate(${x}px, ${y}px) rotate(${s * 26}deg) scale(${.88 + .12 * o})`;
        el.style.opacity = o;
        el.style.zIndex = Math.round(o * 100);
        el.style.pointerEvents = o < .35 ? 'none' : '';
        el.tabIndex = o < .35 ? -1 : 0;
      }
    }

    function frame(now) {
      const dt = Math.min((now - (prevT || now)) / 1000, .05); prevT = now;
      if (!drag) {
        if (target !== null) { const d = target - off; off += d * Math.min(1, dt * 6); if (Math.abs(d) < .5) target = null; }
        else {
          off += vel * dt; vel *= Math.pow(.08, dt);
          if (loop && !hover && !reduce && Math.abs(vel) < .05 * rx) off += .07 * rx * dt;
          if (!loop) { const lim = Math.max(.5 * rx, (N - 1) / 2 * pitch); if (off > lim) off += (lim - off) * Math.min(1, dt * 8); if (off < -lim) off += (-lim - off) * Math.min(1, dt * 8); }
        }
      }
      position();
      raf = requestAnimationFrame(frame);
    }
    const start = () => { cancelAnimationFrame(raf); prevT = 0; raf = requestAnimationFrame(frame); };
    const stop = () => { cancelAnimationFrame(raf); cards.forEach(c => { c.style.transform = ''; c.style.opacity = ''; c.style.zIndex = ''; c.style.pointerEvents = ''; c.tabIndex = 0; }); };

    // girar hasta que una tarjeta quede arriba
    function bringToTop(i) {
      if (view !== 'arco') return;
      let goal = -baseOf(i);
      if (loop) goal += Math.round((off - goal) / period) * period;
      target = goal; vel = 0;
    }

    // arrastrar
    box.addEventListener('pointerdown', e => {
      if (view !== 'arco' || !e.target.closest('.uv-scroll') || e.target.closest('.uv-center') || e.button > 0) return;
      drag = { x: e.clientX, off, t: performance.now(), lx: e.clientX }; dragged = false; target = null; vel = 0;
    });
    addEventListener('pointermove', e => {
      if (!drag) return;
      const dx = e.clientX - drag.x;
      if (Math.abs(dx) > 6) dragged = true;
      const now = performance.now(), dt = Math.max((now - drag.t) / 1000, .008);
      vel = (e.clientX - drag.lx) / dt; drag.lx = e.clientX; drag.t = now;
      off = drag.off + dx;
    });
    addEventListener('pointerup', () => { if (drag) { drag = null; vel = Math.max(-3 * rx, Math.min(3 * rx, vel)); } });
    box.addEventListener('wheel', e => {
      if (view !== 'arco' || e.target.closest('.case')) return;
      e.preventDefault(); target = null; vel = 0; off -= (e.deltaY + e.deltaX) * .0018 * rx;
    }, { passive: false });
    box.addEventListener('mouseover', e => { hover = !!e.target.closest('.card'); });
    box.addEventListener('focusin', e => { const c = e.target.closest('.card'); if (c) bringToTop(+c.dataset.i); });

    box.addEventListener('click', e => {
      const c = e.target.closest('.card');
      if (c) { if (dragged) { dragged = false; return; } Detail.open(item, +c.dataset.i, i => bringToTop(i)); return; }
      if (e.target.closest('[data-uv-close]')) return close();
      const v = e.target.closest('[data-view]');
      if (v && v.dataset.view !== view) { view = v.dataset.view; local.set('if-view', view); render(); return; }
      const b = e.target.closest('[data-brand]'); if (b) return switchBrand(+b.dataset.brand);
      if (e.target.closest('[data-case]')) return openCase();
      if (e.target.closest('[data-case-close]')) return closeCase();
    });

    /* Caso completo (panel lateral) */
    const sec = (titulo, contenido) => contenido ? `<section class="sec"><h3>${titulo}</h3>${contenido}</section>` : '';
    const para = s => s ? `<p>${t(s)}</p>` : '';
    const ul = a => (a && a.length) ? `<ul>${a.map(x => `<li>${t(String(x).replace(/^\s*[-–•]\s*/, ''))}</li>`).join('')}</ul>` : '';
    function openCase() {
      const it = item, c = $('#case', box);
      c.innerHTML = `
        <header class="case-head">${mono(it)}<div><h3>${t(it.nombre)}</h3><p>${t(it.categoria)}</p></div>
          <button data-case-close aria-label="Cerrar caso completo">${icon('cerrar')}</button></header>
        <div class="case-body">
          ${sec('La marca', para(listo(it.descripcion)))}
          ${sec('Mi cargo', listo(it.cargo) ? `<p><b>${t(it.cargo)}</b>${listo(it.periodo) ? `<br>${t(it.periodo)}` : ''}</p>` : '')}
          ${sec('Mi participación', ul(it.participacion))}
          ${sec('Especialidades', (it.especialidades || []).length ? `<div class="chips">${tags(it.especialidades)}</div>` : '')}
          ${sec('Herramientas', (it.herramientas || []).some(listo) ? `<div class="chips">${tags(it.herramientas.filter(listo))}</div>` : '')}
        </div>`;
      c.hidden = false; requestAnimationFrame(() => c.classList.add('open'));
      $('[data-case-close]', c).focus({ preventScroll: true });
    }
    function closeCase() {
      const c = $('#case', box); if (!c || c.hidden) return false;
      c.classList.remove('open'); setTimeout(() => { c.hidden = true; }, reduce ? 0 : 300);
      $('[data-case]', box)?.focus({ preventScroll: true });
      return true;
    }

    function switchBrand(d) {
      idx = (idx + d + lista.length) % lista.length;
      history.replaceState(null, '', `#/${ruta}/${encodeURIComponent(lista[idx].id)}`);
      render();
    }

    function open(r, id) {
      const l = D[LISTS[r]]; const i = l ? l.findIndex(x => x.id === id) : -1;
      if (i < 0) return close(true);
      const was = !box.hidden;
      ruta = r; lista = l; idx = i;
      if (!was) { lastFocus = document.activeElement; box.hidden = false; document.body.classList.add('locked'); requestAnimationFrame(() => box.classList.add('open')); }
      render();
      if (!was) $('[data-uv-close]', box).focus({ preventScroll: true });
    }
    function close(fromRouter) {
      if (box.hidden) return;
      Detail.close();
      box.classList.remove('open'); stop(); cancelAnimationFrame(raf); BrandBg.hide();
      setTimeout(() => { if (!box.classList.contains('open')) { box.hidden = true; box.innerHTML = ''; } }, reduce ? 0 : 350);
      document.body.classList.remove('locked');
      if (!fromRouter) { if (openedHere) history.back(); else history.replaceState(null, '', location.pathname + location.search); }
      openedHere = false;
      if (lastFocus) lastFocus.focus({ preventScroll: true });
    }

    addEventListener('resize', () => { if (!box.hidden) { measure(); if (view === 'arco') position(); } });
    document.addEventListener('keydown', e => {
      if (box.hidden || !$('#sv').hidden || Detail.isOpen()) return;
      if (e.key === 'Escape') { if (!closeCase()) close(); }
      if (view === 'arco' && (e.key === 'ArrowRight' || e.key === 'ArrowLeft') && !e.target.closest('.case')) {
        e.preventDefault(); target = Math.round(((target ?? off) + (e.key === 'ArrowRight' ? -pitch : pitch)) / pitch) * pitch;
      }
      if (e.key === 'Tab') trapFocus(e, box);
    });
    return { open, close, isOpen: () => !box.hidden, markOpenedHere: () => { openedHere = true; } };
  })();

  const PV = { isOpen: () => Universe.isOpen() || Detail.isOpen() };

  /* ---------- Rutas: #/marca/upper, #/tipo/guiones ---------- */
  function route() {
    const m = location.hash.match(/^#\/(marca|tipo)\/([^/]+)/);
    if (m) Universe.open(m[1], decodeURIComponent(m[2]));
    else Universe.close(true);
  }
  addEventListener('hashchange', route);
  document.addEventListener('click', e => { if (e.target.closest('a.tile')) Universe.markOpenedHere(); }, true);

  /* =====================================================================
     6. HISTORIAS
     ===================================================================== */
  const Stories = (() => {
    const box = $('#sv'), stage = $('#stage');
    let si = 0, sl = 0, lastFocus = null, holding = false;

    // mensajes de chat: aparece "escribiendo" y luego cada burbuja
    const burbujas = (ms, mia) => `<div class="dm">${ms.map((m, k) => `<div class="bb ${k === ms.length - 1 && !mia ? 'mia' : ''}" style="--w:${(.3 + k * 1.1).toFixed(1)}s"><i><u></u><u></u><u></u></i><span>${t(m)}</span></div>`).join('')}</div>`;

    // lo que debe moverse paso a paso (tablero de países y reloj de la nota de voz)
    let reloj = 0;
    function animar(d) {
      clearInterval(reloj);
      const pausa = () => box.classList.contains('paused') || box.hidden;
      if (d.tipo === 'tablero') {
        const filas = $$('.ro', stage), fotos = $$('.tb-f img', stage), AB = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
        const letras = filas.map(f => $$('.le i', f)), T = (d.duracion || 11) * 1000, inicio = 1600, paso = (T - inicio) / filas.length;
        const marca = k => { filas.forEach((f, i) => f.classList.toggle('on', i === k)); fotos.forEach((f, i) => f.classList.toggle('on', i === Math.max(k, 0))); };
        // cada casilla gira hasta caer en su letra
        const girar = q => letras.forEach((l, k) => l.forEach((e, j) => {
          const fin = e.dataset.l, n = 6 + j + k * 3;
          if (q <= n) e.textContent = q === n ? fin : fin.trim() ? AB[Math.random() * 26 | 0] : '';
        }));
        marca(-1);
        if (!reduce) { let ms = 0, q = 0; girar(0); reloj = setInterval(() => { if (pausa()) return; ms += 65; girar(++q); if (ms >= inicio) marca(Math.min(filas.length - 1, Math.floor((ms - inicio) / paso))); }, 65); }
      }
      if (d.tipo === 'voz' && !reduce) {
        let s = 0;
        reloj = setInterval(() => { if (!pausa() && s < (d.duracion || 12)) { s++; const c = $('#tc', stage); if (c) c.textContent = '00:' + String(s).padStart(2, '0'); } }, 1000);
      }
    }

    // enlaces internos de las historias: a la pestaña Edición o a una colección por tipo
    function ir(a) {
      close();
      if (a === 'edicion') { renderFeed('edicion', true); setTimeout(() => $('#tabs').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' }), 60); }
      else { Universe.markOpenedHere(); location.hash = '#/tipo/' + a; }
    }

    function slideHTML(d) {
      const tema = d.tema || 'oscuro';
      const marca = s => esc(s).replace(/\*([^*]+)\*/g, '<em>$1</em>');
      const link = d.enlace ? `<a class="st-link" href="${esc(d.enlace.url)}" target="_blank" rel="noopener">${t(d.enlace.texto)}</a>` : '';
      const head = `${d.titulo ? `<h2>${t(d.titulo)}</h2>` : ''}${d.texto ? `<p>${t(d.texto)}</p>` : ''}`;
      switch (d.tipo) {
        case 'imagen': return `<div class="st img"><img src="${esc(d.src)}" alt="">${head}${link}</div>`;
        case 'video': return `<div class="st img"><video src="${esc(d.src)}" ${d.poster ? `poster="${esc(d.poster)}"` : ''} autoplay muted playsinline></video>${head}${link}</div>`;
        case 'lista': return `<div class="st ${tema}">${d.titulo ? `<h2>${t(d.titulo)}</h2>` : ''}<ul>${(d.items || []).map(x => typeof x === 'string' ? `<li><b>${t(x)}</b></li>` : `<li><b>${t(x.titulo)}</b>${x.detalle ? `<span>${t(x.detalle)}</span>` : ''}</li>`).join('')}</ul>${link}</div>`;
        case 'subtitulos': {
          const n = d.frases.length, s = (d.duracion || 8) / n;
          return `<div class="st s-sub"><img src="${esc(d.src)}" alt="">
            <div class="sub-t${reduce ? ' fija' : ''}">${reduce ? `<span>${d.frases.map(f => esc(f.replace(/\*/g, ''))).join(' ')}</span>` : d.frases.map((f, k) => `<span class="${k === n - 1 ? 'fin' : ''}" style="--t:${s}s;--w:${(k * s).toFixed(2)}s">${marca(f)}</span>`).join('')}</div>
            ${d.ubicacion ? `<span class="loc">${icon('pin')}${esc(d.ubicacion)}</span>` : ''}</div>`;
        }
        case 'frase': return `<div class="st ${tema} s-frase"><p>${t(d.texto)}</p>${(d.palabras || []).map((w, k) => `<b style="--w:${.5 + k * .55}s">${t(w)}</b>`).join('')}</div>`;
        case 'reacciones': {
          if (reduce) return slideHTML({ tipo: 'frase', tema: 'oscuro', texto: d.texto, palabras: d.palabras });
          const [a, b, c] = d.palabras, w = (base, k, paso) => `--w:${(base + k * paso).toFixed(2)}s`;
          const likes = [[30, 22, 34, 0], [7, 40, 19, -14], [66, 42, 21, 12], [15, 10, 14, -8], [66, 14, 16, 16], [42, 60, 13, -6], [20, 64, 9, 10], [74, 66, 10, -10]];
          const logos = [[31, 27, 28], [5, 12, 23], [60, 9, 24], [3, 41, 24], [65, 39, 25], [34, 3, 20], [33, 59, 24]];
          return `<div class="st s-rx"><p>${t(d.texto)}</p>
            <div class="rx rx-a" style="--w:2.2s"><div class="rx-z">${likes.map((p, k) => `<span style="${w(2.6, k, .12)};left:${p[0]}cqw;top:${p[1]}cqw;width:${p[2]}cqw;rotate:${p[3]}deg">${icon('corazon')}</span>`).join('')}</div><b>${t(a)}</b></div>
            <div class="rx rx-b" style="--w:4.6s"><div class="rx-z">${(d.chat || []).map((m, k) => `<span class="rx-m" style="${w(5, k, .65)}">${t(m)}</span>`).join('')}</div><b>${t(b)}</b></div>
            <div class="rx rx-c" data-claro style="--w:7s"><div class="rx-z">${D.marcas.filter(m => m.logo).slice(0, logos.length).map((m, k) => { const p = logos[k]; return `<span class="rx-l" style="${w(7.35, k, .11)};left:${p[0]}cqw;top:${p[1]}cqw;width:${p[2]}cqw;background:${esc(m.color)}"><img src="${esc(m.logo)}" alt="${esc(m.nombre)}"></span>`; }).join('')}</div><b>${t(c)}</b></div></div>`;
        }
        case 'chat': return `<div class="st s-chat">${burbujas(d.mensajes)}</div>`;
        case 'tablero': return `<div class="st s-tab"><div class="tb-f">${d.paises.map((c, k) => `<img class="${k ? '' : 'on'}" src="${esc(c.src)}" alt="">`).join('')}</div><h2>${t(d.titulo)}</h2><div class="tb">${d.paises.map(c => `<div class="ro" role="img" aria-label="${esc(paisNombre(c))}">${flag(c)}<div class="le">${Array.from({ length: 13 }, (_, j) => { const l = esc((c.nombre || paisNombre(c)).toUpperCase()[j] || ''); return `<i data-l="${l}">${l}</i>`; }).join('')}</div></div>`).join('')}</div></div>`;
        case 'empresas': return `<div class="st claro s-emp"><h2>${t(d.titulo)}</h2><div class="emp">${d.items.map((x, k) => {
            const m = D.marcas.find(b => b.id === x.marca) || { nombre: x.nombre, logo: x.logo, color: x.color || '#6A2BE0' };
            return `<div style="--w:${.15 + k * .14}s;--r:${[-3, 2.5, 2, -2.5][k % 4]}deg"><span class="emp-l" style="${brandVars(m.color)}">${m.logo ? `<img src="${esc(m.logo)}" alt="${esc(m.nombre)}">${x.conNombre ? `<em>${t(m.nombre)}</em>` : ''}` : `<b>${t(m.nombre)}</b>`}</span>${x.cargo ? `<small>${t(x.cargo)}</small>` : ''}</div>`;
          }).join('')}</div></div>`;
        case 'mural': {
          // x, y, ancho, giro y tamaño de letra de cada recorte
          const P = [[4, 18, 37, -4, 5], [45, 20, 51, 3, 5.8], [4, 62, 55, -2, 5], [62, 62, 34, 5, 5], [43, 101, 54, 2, 5], [3, 105, 38, -4, 5.8]];
          return `<div class="st s-mur"><div class="mur">${d.recortes.slice(0, P.length).map((r, k) => {
            const p = P[k], m = D.marcas.find(b => b.id === r.medio);
            return `<div class="re ${r.src ? 're-f' : ''}" style="left:${p[0]}cqw;top:${p[1]}cqw;width:${p[2]}cqw;--r:${p[3]}deg;--w:${(.2 + k * .5).toFixed(1)}s;font-size:${p[4]}cqw">${r.src ? `<img src="${esc(r.src)}" alt="">` : `${m ? `<small style="background:${esc(m.color)}"><img src="${esc(m.logo)}" alt="${esc(m.nombre)}"></small>` : ''}<span>${t(r.titular)}</span>`}</div>`;
          }).join('')}</div><p>${t(d.texto)}</p></div>`;
        }
        case 'pregunta': return `<div class="st s-preg"><div class="fondo">${(d.fondo || []).map(s => `<img src="${esc(s)}" alt="">`).join('')}</div>
            <div class="q"><h2>${t(d.titulo)}</h2><div>${d.opciones.map(o => `<button data-ir="${esc(o.ir)}">${t(o.texto)}${icon('der')}</button>`).join('')}</div></div></div>`;
        case 'hoja': { let w = .5; return `<div class="st s-hoja"><div class="hj"><h2>${t(d.titulo)}</h2>${d.items.map((x, k) => { const h = `<p class="${k % 2 ? 'r' : ''}"><span style="--n:${x.length};--w:${w.toFixed(2)}s">${t(x)}</span></p>`; w += x.length * .055 + .25; return h; }).join('')}<i class="hj-c"></i></div></div>`; }
        case 'calendario': { let k = 0; return `<div class="st claro s-cal"><h2>${t(d.titulo)}</h2><div class="cal">${[...'LMMJVSD'].map(x => `<i>${x}</i>`).join('')}${Array.from({ length: 35 }, (_, i) => `<div>${d.piezas[i] ? `<img src="${esc(d.piezas[i])}" alt="" style="--w:${(.3 + k++ * .14).toFixed(2)}s">` : ''}</div>`).join('')}${d.barras.map((b, i) => `<span style="--w:${2 + i * .35}s;--f:${b.fila};left:${b.desde * 100 / 7}%;width:${b.dias * 100 / 7 - 1}%;background:${esc(b.color)}">${t(b.texto)}</span>`).join('')}</div></div>`; }
        case 'muro': return `<div class="st s-muro"><div class="mu" aria-hidden="true">${d.columnas.map(c => `<div>${[...c, ...c].map(s => `<img src="${esc(s)}" alt="">`).join('')}</div>`).join('')}</div><h2>${t(d.titulo)}</h2><p>${t(d.texto)}</p></div>`;
        case 'voz': { const s = (d.duracion || 7) - 1.5; return `<div class="st s-voz"><h2>${t(d.titulo)}</h2><div class="vz">${Array.from({ length: 41 }, (_, i) => `<i style="--h:${(18 + Math.abs(Math.sin(i * 1.3) * Math.cos(i * .37 + 1)) * 82).toFixed(0)}%;--w:${(-(i * 7 % 11) * .09).toFixed(2)}s"></i>`).join('')}</div><div class="vz-t"><u></u><b id="tc">00:00</b></div><p>${d.items.map((x, k) => `<span style="--w:${(.6 + k * s / d.items.length).toFixed(2)}s">${t(x)}</span>`).join(' ')}</p></div>`; }
        case 'diario': { const [p, ...o] = d.items; return `<div class="st s-dia"><div class="pd"><h2>${t(d.titulo)}</h2><div class="pd-f"><span>${t(P0.ubicacion)}</span></div><h3>${t(p)}</h3>${d.foto ? `<img src="${esc(d.foto)}" alt="">` : ''}<div class="pd-c">${o.map(x => `<section><h4>${t(x)}</h4><i></i></section>`).join('')}</div></div></div>`; }
        case 'apps': return `<div class="st s-apps"><h2>${t(d.titulo)}</h2><div class="aps">${d.items.map((x, k) => `<div style="--w:${(.3 + k * .09).toFixed(2)}s">${x.carpeta ? `<b class="carp">${x.carpeta.map(s => `<img src="${esc(s)}" alt="">`).join('')}</b>` : x.icono ? `<b class="${x.lleno ? 'ic-lleno' : /\.svg$/.test(x.icono) ? 'ic-logo' : 'ic-app'}"${x.color ? ` style="background:${esc(x.color)}"` : ''}><img src="${esc(x.icono)}" alt=""></b>` : `<b style="${brandVars(x.color)}">${esc(x.letras)}</b>`}<span>${t(x.nombre)}</span></div>`).join('')}</div></div>`;
        case 'etiquetas': { let k = 0; return `<div class="st ${tema} s-etq">${d.grupos.map(g => `<section><h3>${t(g.titulo)}</h3><div>${g.items.map(x => `<span style="--w:${(.1 + k++ * .07).toFixed(2)}s">${t(x)}</span>`).join('')}</div></section>`).join('')}</div>`; }
        case 'contacto': return `<div class="st s-chat violeta"><div class="yo"><img src="${esc(P0.foto)}" alt=""><b>@${esc(P0.usuario)}</b></div>${burbujas(d.mensajes, true)}<div class="contact">
            <a href="${esc(P0.whatsapp)}" target="_blank" rel="noopener"><span>Escríbeme por WhatsApp</span><small>${esc(P0.celular)}</small></a>
            <a href="mailto:${esc(P0.correo)}"><span>Mándame un correo</span><small>${esc(P0.correo)}</small></a>
          </div></div>`;
        default: return `<div class="st ${tema}">${head}${link}</div>`;
      }
    }

    function render() {
      const h = H[si], d = h.diapositivas[sl];
      stage.innerHTML = `
        <div class="bars">${h.diapositivas.map((_, k) => `<i class="${k < sl ? 'done' : k === sl ? 'now' : ''}"><b></b></i>`).join('')}</div>
        <div class="sv-head">
          <span class="mini">${h.portada ? `<img src="${esc(h.portada)}" alt="">` : icon(h.icono || 'chispa')}</span>
          <span class="who">${t(h.titulo)}</span>
          <button data-sv-close aria-label="Cerrar historias">${icon('cerrar')}</button>
        </div>
        ${slideHTML(d)}
        <button class="zone l" data-sv="-1" aria-label="Anterior"></button>
        <button class="zone r" data-sv="1" aria-label="Siguiente"></button>`;
      stage.classList.toggle('sobre-claro', (d.tema === 'claro' && d.tipo !== 'imagen') || ['empresas', 'chat', 'mural', 'calendario', 'diario'].includes(d.tipo));
      // si una parte de la lámina tiene fondo claro, el encabezado se oscurece cuando entra
      $$('.st [data-claro]', stage).forEach(x => x.addEventListener('animationstart', e => { if (e.target === x) stage.classList.add('sobre-claro'); }));
      animar(d);
      const bar = $('.bars i.now b', stage);
      const v = $('video', stage);
      if (v) { v.addEventListener('loadedmetadata', () => bar.parentElement.style.setProperty('--dur', (v.duration || 6) + 's')); }
      else bar.parentElement.style.setProperty('--dur', (d.duracion || 6) + 's');
      // contacto se queda quieta para dar tiempo de escribir
      if (d.tipo !== 'contacto') bar.addEventListener('animationend', () => go(1));
      seen.add(h.id); session.set('if-seen', [...seen].join(','));
      $(`.hl[data-story="${si}"]`)?.classList.add('seen');
      $('#sv-l').disabled = si === 0 && sl === 0;
    }

    function go(dir) {
      const h = H[si];
      if (dir > 0) {
        if (sl < h.diapositivas.length - 1) sl++;
        else if (si < H.length - 1) { si++; sl = 0; }
        else return close();
      } else {
        if (sl > 0) sl--;
        else if (si > 0) { si--; sl = 0; }
      }
      render();
    }
    function jump(d) {
      const n = si + d; if (n < 0) return; if (n >= H.length) return close();
      si = n; sl = 0; render();
    }

    function open(i) {
      if (i < 0 || !H[i]) return;
      lastFocus = document.activeElement; si = i; sl = 0;
      box.hidden = false; document.body.classList.add('locked');
      requestAnimationFrame(() => box.classList.add('open'));
      render(); $('[data-sv-close]', stage).focus();
    }
    function close() {
      box.classList.remove('open', 'paused'); clearInterval(reloj);
      setTimeout(() => { box.hidden = true; stage.innerHTML = ''; }, reduce ? 0 : 300);
      if (!PV.isOpen()) document.body.classList.remove('locked');
      $('.avatar').classList.toggle('seen', H.every(h => seen.has(h.id)));
      if (lastFocus) lastFocus.focus({ preventScroll: true });
    }

    // Tocar para avanzar; mantener presionado para pausar
    let downAt = 0;
    stage.addEventListener('pointerdown', e => { if (!e.target.closest('[data-sv]')) return; downAt = Date.now(); holding = true; setTimeout(() => { if (holding) box.classList.add('paused'); }, 220); });
    stage.addEventListener('pointerup', () => { holding = false; box.classList.remove('paused'); });
    stage.addEventListener('pointerleave', () => { holding = false; box.classList.remove('paused'); });
    stage.addEventListener('click', e => {
      if (e.target.closest('[data-sv-close]')) return close();
      const d = e.target.closest('[data-ir]'); if (d) return ir(d.dataset.ir);
      const z = e.target.closest('[data-sv]');
      if (z && Date.now() - downAt < 300) go(+z.dataset.sv);
    });
    box.addEventListener('click', e => { if (e.target === box) close(); });
    $('#sv-l').onclick = () => jump(-1);
    $('#sv-r').onclick = () => jump(1);
    document.addEventListener('keydown', e => {
      if (box.hidden) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
      if (e.key === ' ') { e.preventDefault(); box.classList.toggle('paused'); }
      if (e.key === 'Tab') trapFocus(e, box);
    });
    return { open };
  })();

  /* =====================================================================
     7. ARRANQUE
     ===================================================================== */
  renderProfile();
  renderHighlights();
  renderFeed('marcas', false);

  function revealApp() {
    const parts = [$('#profile'), $('#highlights'), $('#tabs'), $('#tab-intro')];
    if (!reduce) parts.forEach((el, i) => el.animate(
      [{ opacity: 0, transform: 'translateY(14px)' }, { opacity: 1, transform: 'none' }],
      { duration: 650, delay: 80 + i * 90, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'backwards' }));
    moveTabBar();
    route();
  }

  if (skipIntro) { intro.hidden = true; document.body.classList.remove('locked'); revealApp(); }
  else startIntro();
})();
