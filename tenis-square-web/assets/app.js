/* =========================================================
   TENIS SQUARE — lógica compartida
   menú, carrito lateral, búsqueda, favoritos, WhatsApp
   ========================================================= */
window.TS = (() => {
  // ====== CONFIGURACIÓN: cambia aquí tus datos ======
  const CONFIG = {
    whatsapp: '573214885418',
    instagram: 'https://www.instagram.com/tenissquare',
    tiktok: 'https://www.tiktok.com/@tenissquare',
    ciudad: 'Bogotá, Colombia',
    tallas: [35, 36, 37, 38, 39, 40, 41, 42, 43]
  };

  const P = (window.TS_PRODUCTS || []).map(p => ({ ...p, estilo: p.forma === 'alto' ? 'Caña alta' : 'Caña baja' }));
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const money = n => '$' + Number(n).toLocaleString('es-CO');
  const esc = s => String(s).replace(/[&<>"']/g, m => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
  const price = p => p.oferta || p.precio;
  const pct = p => p.oferta ? Math.round((1 - p.oferta / p.precio) * 100) : 0;
  const byId = id => P.find(p => p.id === id);
  const wa = txt => `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(txt)}`;
  const slug = s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-');

  const I = {
    gift:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13M19 12v8a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-8M7.5 8a2.5 2.5 0 0 1 0-5C10 3 12 8 12 8s2-5 4.5-5a2.5 2.5 0 0 1 0 5"/></svg>',
    heartFill:'<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z"/></svg>',
    home:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/></svg>',
    grid:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/></svg>',
    trash:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/></svg>',
    share:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4"/></svg>',
    filter:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 6h16M7 12h10M10 18h4"/></svg>',
    bag:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 8h14l-1 12H6L5 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>',
    search:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
    menu:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h10"/></svg>',
    close:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>',
    plus:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
    arrow:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    left:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 6l-6 6 6 6"/></svg>',
    right:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg>',
    truck:'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h11v10H3zM14 10h4l3 3v3h-7"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/></svg>',
    cash:'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/><path d="M6 10v4M18 10v4"/></svg>',
    chat:'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12Z"/></svg>',
    ruler:'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 17 17 3l4 4L7 21z"/><path d="M7 13l2 2M10 10l2 2M13 7l2 2"/></svg>',
    tap:'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 11V5a2 2 0 0 1 4 0v6"/><path d="M13 9a2 2 0 0 1 4 0v3a7 7 0 0 1-7 7h-.5A5.5 5.5 0 0 1 5 15.5V13a2 2 0 0 1 4 0"/></svg>',
    box:'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7l9-4 9 4-9 4-9-4Z"/><path d="M3 7v10l9 4 9-4V7M12 11v10"/></svg>',
    heart:'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z"/></svg>',
    pin:'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12Z"/><circle cx="12" cy="9" r="2.5"/></svg>',
    ig:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>',
    tt:'<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M16.6 5.8A4.3 4.3 0 0 1 15.5 3h-3.2v12.4a2.6 2.6 0 1 1-2.6-2.6c.3 0 .5 0 .8.1V9.6a5.9 5.9 0 1 0 5 5.8V9.1a7.4 7.4 0 0 0 4.3 1.4V7.3a4.3 4.3 0 0 1-3.2-1.5Z"/></svg>',
    wa:'<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.1 5.1 0 0 0 1.1 2.7 11.6 11.6 0 0 0 4.4 3.9c1.6.7 2.3.8 3.1.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2l-.7-.7Z"/></svg>'
  };

  /* ---------- memoria del navegador (carrito, favoritos, vistos) ---------- */
  const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch (e) { return d; } };
  const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  let cart = load('ts-cart-v1', []).filter(i => byId(i.id));
  let favs = load('ts-favs-v1', []).filter(byId);
  let recent = load('ts-recent-v1', []).filter(byId);

  /* ---------- imagen del producto ---------- */
  const visual = (p, i = 0, cls = '') => p.fotos && p.fotos.length
    ? `<img class="${cls}" src="${esc(p.fotos[i] || p.fotos[0])}" alt="${esc(p.nombre)}" loading="lazy" decoding="async">`
    : `<div class="noimg ${cls}"><span>${esc(p.marca)}</span></div>`;

  /* ---------- tarjeta de producto ---------- */
  function card(p) {
    const tags = [p.oferta ? `<span class="tag sale">-${pct(p)}%</span>` : '', p.nuevo ? '<span class="tag new">Nuevo</span>' : ''].join('');
    const fav = favs.includes(p.id);
    return `<article class="pcard">
      <a class="pimg" href="producto.html#${esc(p.id)}" aria-label="${esc(p.nombre)}">
        ${visual(p, 0, 'main')}${p.fotos && p.fotos[1] ? visual(p, 1, 'alt') : ''}
        <div class="tags">${tags}</div>
      </a>
      <button class="fav" data-fav="${esc(p.id)}" aria-pressed="${fav}" aria-label="Guardar en favoritos">${fav ? I.heartFill : I.heart}</button>
      <div class="pinfo">
        <span class="pbrand">${esc(p.marca)} · ${p.estilo}</span>
        <a class="pname" href="producto.html#${esc(p.id)}">${esc(p.nombre)}</a>
        <span class="pprice">${money(price(p))}${p.oferta ? `<s>${money(p.precio)}</s>` : ''}</span>
      </div>
      <button class="add" data-add="${esc(p.id)}">${I.bag}<span>Añadir al carrito</span></button>
    </article>`;
  }

  /* ---------- carrito ---------- */
  const cartCount = () => cart.reduce((a, i) => a + i.q, 0);
  const cartTotal = () => cart.reduce((a, i) => a + price(byId(i.id)) * i.q, 0);
  function saveCart() { save('ts-cart-v1', cart); badges(); drawer(); document.dispatchEvent(new Event('cart')); }
  function addToCart(id, t, q = 1) {
    const f = cart.find(i => i.id === id && i.t === t);
    f ? f.q += q : cart.push({ id, t, q });
    saveCart(); openCart();
  }
  function setQty(idx, q) { if (!cart[idx]) return; if (q < 1) cart.splice(idx, 1); else cart[idx].q = Math.min(9, q); saveCart(); }
  /* ---------- premio de la ruleta ---------- */
    // Casillas de la ruleta. Solo las de peso > 0 pueden salir: hoy todos ganan envío gratis (vale $20.000, el mejor premio)
  const PREMIOS = [
    { label: 'Envío gratis', short: 'ENVÍO\nGRATIS', type: 'ship', value: 0, peso: 1 },
    { label: '5% de descuento', short: '5%\nOFF', type: 'pct', value: 5, peso: 0 },
    { label: '$10.000 de descuento', short: '$10.000\nOFF', type: 'fix', value: 10000, peso: 0 },
    { label: 'Envío gratis', short: 'ENVÍO\nGRATIS', type: 'ship', value: 0, peso: 1 },
    { label: '3% de descuento', short: '3%\nOFF', type: 'pct', value: 3, peso: 0 },
    { label: '$5.000 de descuento', short: '$5.000\nOFF', type: 'fix', value: 5000, peso: 0 }
  ];
  let prize = load('ts-prize-v1', null);
  // Modo prueba (solo para ti): abre cualquier página con #prueba al final del enlace para girar las veces que quieras; #salir-prueba lo apaga
  if (location.hash === '#prueba') save('ts-admin', 1);
  if (location.hash === '#salir-prueba') { try { localStorage.removeItem('ts-admin'); } catch (e) {} }
  const admin = () => !!load('ts-admin', 0);
  const prizeOff = () => !prize ? 0 : prize.type === 'pct' ? Math.round(cartTotal() * prize.value / 100) : prize.type === 'fix' ? Math.min(prize.value, cartTotal()) : 0;
  const finalTotal = () => cartTotal() - prizeOff();
  const prizeRows = () => !prize ? '' : `<div class="prize-row">${I.gift}<div><strong>${esc(prize.label)}</strong><span class="muted small">Premio de la ruleta · código ${esc(prize.code)}</span></div><strong>${prize.type === 'ship' ? 'Gratis' : '−' + money(prizeOff())}</strong></div>`;
  const orderText = (extra = '') => {
    const lines = cart.map((i, n) => { const p = byId(i.id); return `${n + 1}. ${p.nombre} — talla ${i.t} — x${i.q} — ${money(price(p) * i.q)}`; }).join('\n');
    const pz = prize ? `\n🎁 Premio de la ruleta: ${prize.label} (código ${prize.code})${prize.type !== 'ship' ? `\nTotal con descuento: ${money(finalTotal())}` : ''}` : '';
    return `Hola Tenis Square 👋 Quiero hacer este pedido:\n\n${lines}\n\nSubtotal: ${money(cartTotal())}${pz}${extra}\n\n¿Me confirman disponibilidad y envío?`;
  };

  /* ---------- ruleta ---------- */
  function wheel() {
    let d = $('#wheelDlg');
    if (!d) { d = document.createElement('dialog'); d.id = 'wheelDlg'; d.className = 'wheel-dlg'; document.body.appendChild(d); d.addEventListener('click', e => { if (e.target === d) d.close(); }); }
    const n = PREMIOS.length, seg = 360 / n, R = 150;
    const cols = ['#cfe0c3', '#143642', '#9ec1a3', '#0f2a33', '#87b5a2', '#1c4a57'];
    const pt = (a, r = R) => [160 + r * Math.sin(a * Math.PI / 180), 160 - r * Math.cos(a * Math.PI / 180)];
    const slices = PREMIOS.map((pz, i) => {
      const a0 = i * seg, a1 = a0 + seg, [x0, y0] = pt(a0), [x1, y1] = pt(a1), dark = i % 2 === 1;
      const [tx, ty] = pt(a0 + seg / 2, R * .62);
      const lines = pz.short.split('\n');
      return `<path d="M160 160 L${x0} ${y0} A${R} ${R} 0 0 1 ${x1} ${y1} Z" fill="${cols[i % cols.length]}"/>
        <text transform="translate(${tx} ${ty}) rotate(${a0 + seg / 2})" text-anchor="middle" font-family="Anton,Impact,sans-serif" fill="${dark ? '#cfe0c3' : '#0a0b0b'}">${lines.map((l, k) => `<tspan x="0" dy="${k ? 20 : -4}" font-size="${k ? 15 : 19}">${esc(l)}</tspan>`).join('')}</text>`;
    }).join('');
    const lights = Array.from({ length: 24 }, (_, i) => { const [x, y] = pt(i * 15, R + 9); return `<circle cx="${x}" cy="${y}" r="3.2" class="bulb${i % 2}"/>`; }).join('');
    const played = !!prize && !admin();
    d.innerHTML = `<div class="wheel-in">
      <button class="icon-btn ghost wheel-x" data-x aria-label="Cerrar">${I.close}</button>
      <span class="eyebrow">Solo para ti</span>
      <h2>Gira y <em>gana</em></h2>
      <p class="muted">Un giro por persona. Tu premio se aplica a tu pedido por WhatsApp.</p>
      <div class="wheel-wrap">
        <div class="wheel-pointer"></div>
        <svg class="wheel" viewBox="0 0 320 320" aria-hidden="true"><circle cx="160" cy="160" r="${R + 16}" fill="#0a0b0b"/>${lights}<g class="wheel-rot">${slices}</g>
          <circle cx="160" cy="160" r="34" fill="#0a0b0b" stroke="#cfe0c3" stroke-width="3"/><text x="160" y="167" text-anchor="middle" font-family="Anton,Impact,sans-serif" font-size="20" fill="#cfe0c3">TS</text></svg>
      </div>
      <div class="wheel-out" aria-live="polite">${played ? `<div class="won"><span class="muted small">Tu premio</span><strong>${esc(prize.label)}</strong><span class="code">${esc(prize.code)}</span></div><a class="btn btn-p btn-block" href="catalogo.html">Usar mi premio →</a>` : `<button class="btn btn-p btn-block" data-spin>${I.gift} Girar la ruleta</button>`}</div>
      <p class="muted small">Válido en tu próxima compra confirmada por WhatsApp. No acumulable con otros premios.</p>
      ${admin() ? `<p class="admin-tag">Modo prueba activo: puedes girar las veces que quieras${prize ? ` · <button class="link-btn" data-reset>Borrar mi premio</button>` : ''}</p>` : ''}</div>`;
    d.querySelector('[data-x]').onclick = () => d.close();
    const rs = d.querySelector('[data-reset]');
    if (rs) rs.onclick = () => { prize = null; try { localStorage.removeItem('ts-prize-v1'); } catch (e) {} drawer(); document.dispatchEvent(new Event('cart')); wheel(); toast('Premio borrado'); };
    const btn = d.querySelector('[data-spin]');
    if (btn) btn.onclick = () => {
      btn.disabled = true;
      const tot = PREMIOS.reduce((a, p) => a + p.peso, 0); let r = Math.random() * tot, idx = 0;
      for (; idx < n; idx++) { r -= PREMIOS[idx].peso; if (r < 0) break; }
      idx = Math.min(idx, n - 1);
      const jitter = (Math.random() - .5) * seg * .6;
      const deg = 360 * 6 + (360 - (idx * seg + seg / 2)) + jitter;
      const g = d.querySelector('.wheel-rot'); g.style.transform = `rotate(${deg}deg)`;
      setTimeout(() => {
        const pz = PREMIOS[idx];
        prize = { label: pz.label, type: pz.type, value: pz.value, code: 'TS-' + Math.random().toString(36).slice(2, 6).toUpperCase(), fecha: new Date().toLocaleDateString('es-CO') };
        save('ts-prize-v1', prize); drawer(); badges(); document.dispatchEvent(new Event('cart'));
        d.querySelector('.wheel-out').innerHTML = `<div class="won pop"><span class="muted small">¡Ganaste!</span><strong>${esc(prize.label)}</strong>${prize.type === 'ship' ? '<span class="muted small">¡El mejor premio! Te ahorras $20.000 de envío</span>' : ''}<span class="code">${esc(prize.code)}</span></div><a class="btn btn-p btn-block" href="catalogo.html">Usar mi premio →</a>`;
        if (admin()) d.querySelector('.wheel-out').insertAdjacentHTML('beforeend', '<button class="btn btn-o btn-block" data-again>Girar otra vez (modo prueba)</button>');
        const ag = d.querySelector('[data-again]'); if (ag) ag.onclick = () => wheel();
        if (!admin()) $$('[data-open-wheel]').forEach(b => b.classList.add('done'));
      }, 4600);
    };
    if (!d.open) d.showModal();
  }

  /* ---------- favoritos y vistos ---------- */
  function toggleFav(id) {
    favs = favs.includes(id) ? favs.filter(x => x !== id) : [id, ...favs];
    save('ts-favs-v1', favs); badges();
    const on = favs.includes(id);
    $$(`[data-fav="${CSS.escape(id)}"]`).forEach(b => { b.setAttribute('aria-pressed', on); b.innerHTML = on ? I.heartFill : I.heart; });
    toast(on ? 'Guardado en favoritos' : 'Quitado de favoritos', on ? 'favoritos.html' : '', 'Ver favoritos');
    document.dispatchEvent(new Event('favs'));
  }
  function seen(id) { recent = [id, ...recent.filter(x => x !== id)].slice(0, 10); save('ts-recent-v1', recent); }

  function badges() {
    $$('[data-cart-count]').forEach(b => { b.textContent = cartCount(); b.hidden = !cartCount(); });
    $$('[data-fav-count]').forEach(b => { b.textContent = favs.length; b.hidden = !favs.length; });
  }

  /* ---------- aviso flotante ---------- */
  let tt;
  function toast(msg, href, label) {
    let el = $('.toast');
    if (!el) { el = document.createElement('div'); el.className = 'toast'; el.setAttribute('role', 'status'); document.body.appendChild(el); }
    el.innerHTML = `<span>${esc(msg)}</span>${href ? `<a href="${href}">${label}</a>` : ''}`;
    el.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => el.classList.remove('on'), 2800);
  }

  /* ---------- ventana para elegir talla ---------- */
  function sizePicker(id) {
    const p = byId(id); if (!p) return;
    let d = $('#sizeDlg');
    if (!d) { d = document.createElement('dialog'); d.id = 'sizeDlg'; d.className = 'sheet'; document.body.appendChild(d); d.addEventListener('click', e => { if (e.target === d) d.close(); }); }
    let t = null;
    d.innerHTML = `<div class="sheet-in">
      <div class="sheet-head"><div class="sheet-img">${visual(p)}</div>
        <div><span class="pbrand">${esc(p.marca)}</span><h3>${esc(p.nombre)}</h3><div class="pprice">${money(price(p))}${p.oferta ? `<s>${money(p.precio)}</s>` : ''}</div></div>
        <button class="icon-btn ghost" data-x aria-label="Cerrar">${I.close}</button></div>
      <div class="row"><strong>Elige tu talla (COL)</strong><a class="link-more" href="preguntas.html#tallas">Guía de tallas</a></div>
      <div class="sizes">${CONFIG.tallas.map(s => `<button class="sz" data-t="${s}" aria-pressed="false" ${p.tallas.includes(s) ? '' : 'disabled'}>${s}</button>`).join('')}</div>
      <p class="err" aria-live="polite"></p>
      <button class="btn btn-p btn-block" data-go>${I.bag} Añadir al carrito</button>
      <a class="link-more center" href="producto.html#${esc(p.id)}">Ver detalles del producto →</a></div>`;
    d.querySelector('[data-x]').onclick = () => d.close();
    d.querySelectorAll('[data-t]').forEach(b => b.onclick = () => { t = +b.dataset.t; d.querySelectorAll('[data-t]').forEach(x => x.setAttribute('aria-pressed', x === b)); d.querySelector('.err').textContent = ''; });
    d.querySelector('[data-go]').onclick = () => { if (!t) { d.querySelector('.err').textContent = 'Elige tu talla para continuar.'; return; } d.close(); addToCart(p.id, t); };
    d.showModal();
  }

  /* ---------- carrito lateral ---------- */
  function drawer() {
    const el = $('#cartDrawer'); if (!el) return;
    const body = cart.length ? cart.map((i, n) => { const p = byId(i.id); return `<div class="ci">
        <a class="ci-img" href="producto.html#${esc(p.id)}">${visual(p)}</a>
        <div class="ci-mid"><span class="pbrand">${esc(p.marca)}</span><a class="ci-name" href="producto.html#${esc(p.id)}">${esc(p.nombre)}</a>
          <span class="muted">Talla ${i.t}</span>
          <div class="qty sm"><button data-q="${n}" data-d="-1" aria-label="Menos">−</button><span>${i.q}</span><button data-q="${n}" data-d="1" aria-label="Más">+</button></div></div>
        <div class="ci-end"><strong>${money(price(p) * i.q)}</strong><button class="icon-btn ghost sm" data-rm="${n}" aria-label="Quitar">${I.trash}</button></div></div>`; }).join('')
      : `<div class="drawer-empty">${I.bag}<h3>Tu bolsa está vacía</h3><p class="muted">Agrega tu próximo par y te lo llevamos.</p><a class="btn btn-p" href="catalogo.html">Ver catálogo</a></div>`;
    el.querySelector('.d-body').innerHTML = body;
    el.querySelector('.d-foot').hidden = !cart.length;
    el.querySelector('[data-sub]').textContent = money(cartTotal());
    el.querySelector('[data-prize]').innerHTML = prizeRows() + (prize && prize.type !== 'ship' ? `<div class="row big"><span>Total</span><strong>${money(finalTotal())}</strong></div>` : '');
    el.querySelector('[data-n]').textContent = cartCount() ? `(${cartCount()})` : '';
    el.querySelector('[data-wa]').href = wa(orderText());
  }
  const openCart = () => { drawer(); $('#cartDrawer').classList.add('on'); $('#veil').classList.add('on'); document.body.classList.add('lock'); };
  const closeCart = () => { $('#cartDrawer').classList.remove('on'); $('#veil').classList.remove('on'); document.body.classList.remove('lock'); };

  /* ---------- búsqueda instantánea ---------- */
  const match = (p, q) => { const h = slug(`${p.nombre} ${p.marca} ${p.estilo}`); return slug(q).split('-').filter(Boolean).every(w => h.includes(w)); };
  function search() {
    const d = $('#searchDlg'), inp = $('#sq'), out = $('#sres');
    const render = () => {
      const q = inp.value.trim();
      const L = q ? P.filter(p => match(p, q)) : P.filter(p => p.top).slice(0, 6);
      out.innerHTML = (q ? `<p class="muted small">${L.length} resultado${L.length === 1 ? '' : 's'}</p>` : '<p class="muted small">Lo más buscado</p>') +
        (L.length ? `<div class="sgrid">${L.slice(0, 8).map(p => `<a class="sitem" href="producto.html#${esc(p.id)}"><div class="sitem-img">${visual(p)}</div><div><span class="pbrand">${esc(p.marca)}</span><span class="sname">${esc(p.nombre)}</span><strong>${money(price(p))}</strong></div></a>`).join('')}</div>`
          : `<div class="empty"><h3>No lo tenemos en el catálogo</h3><p>Escríbenos y te lo conseguimos.</p><a class="btn btn-wa" href="${wa('Hola Tenis Square 👋 Estoy buscando: ' + q)}">${I.wa} Pedirlo por WhatsApp</a></div>`) +
        (q && L.length > 8 ? `<a class="btn btn-o btn-block" href="catalogo.html#buscar" data-allq>Ver los ${L.length} resultados</a>` : '');
    };
    inp.oninput = render;
    out.onclick = e => { if (e.target.closest('[data-allq]')) { try { sessionStorage.setItem('ts-q', inp.value.trim()); } catch (x) {} } };
    d.querySelectorAll('[data-chip]').forEach(c => c.onclick = () => { inp.value = c.dataset.chip; render(); inp.focus(); });
    render(); d.showModal(); setTimeout(() => inp.focus(), 30);
  }

  /* ---------- estructura común: header, menú móvil, pie ---------- */
  const links = [['index.html','Inicio'],['catalogo.html','Catálogo'],['catalogo.html#nuevo','Lo nuevo'],['catalogo.html#ofertas','Ofertas'],['nosotros.html','Nosotros'],['preguntas.html','Ayuda']];
  const logo = `<img src="img/logo.png" alt="" width="48" height="48">`;
  function layout() {
    const here = location.pathname.split('/').pop() || 'index.html';
    const marcas = [...new Set(P.map(p => p.marca))];
    const top = document.createElement('div');
    top.innerHTML = `
      <div class="topbar"><div class="wrap tb"><span>Envíos a toda Colombia</span><span class="hide-sm">Pago contra entrega en Bogotá</span><button class="tb-gift" data-open-wheel>${I.gift} Gira la ruleta y gana</button><a class="hide-sm" href="${wa('Hola Tenis Square 👋')}">WhatsApp 321 488 5418</a></div></div>
      <header class="site"><div class="wrap hd">
        <a class="logo" href="index.html" aria-label="Tenis Square, inicio">${logo}<span>Tenis Square</span></a>
        <nav class="menu" aria-label="Principal">${links.map(([h, t]) => `<a href="${h}" ${h === here ? 'aria-current="page"' : ''}>${t}</a>`).join('')}</nav>
        <div class="hd-actions">
          <button class="searchbar" data-open-search aria-label="Buscar">${I.search}<span>Buscar tenis…</span><kbd>/</kbd></button>
          <a class="icon-btn hide-sm" href="favoritos.html" aria-label="Favoritos">${I.heart}<span class="badge" data-fav-count hidden></span></a>
          <button class="icon-btn" data-open-cart aria-label="Abrir bolsa">${I.bag}<span class="badge" data-cart-count hidden></span></button>
          <button class="icon-btn burger" data-open-menu aria-label="Abrir menú">${I.menu}</button>
        </div></div></header>
      <nav class="mnav" aria-label="Menú móvil"><div class="mnav-top">${logo}<button class="icon-btn" data-close-menu aria-label="Cerrar menú">${I.close}</button></div>
        ${links.map(([h, t]) => `<a href="${h}">${t}</a>`).join('')}<a href="favoritos.html">Favoritos</a><a href="contacto.html">Contacto</a>
        <div class="mnav-brands">${marcas.map(m => `<a class="chip" href="catalogo.html#${slug(m)}">${esc(m)}</a>`).join('')}</div></nav>
      <div class="veil" id="veil"></div>
      <aside class="drawer" id="cartDrawer" aria-label="Tu bolsa">
        <div class="d-head"><h3>Tu bolsa <span data-n></span></h3><button class="icon-btn ghost" data-close-cart aria-label="Cerrar">${I.close}</button></div>
        <div class="d-body"></div>
        <div class="d-foot"><div class="row big"><span>Subtotal</span><strong data-sub></strong></div><div data-prize></div>
          <p class="muted small">El envío se confirma por WhatsApp según tu ciudad. Contra entrega en Bogotá.</p>
          <a class="btn btn-wa btn-block" data-wa href="#">${I.wa} Pedir por WhatsApp</a>
          <a class="btn btn-o btn-block" href="carrito.html">Ver bolsa y datos de envío</a></div>
      </aside>
      <dialog id="searchDlg" class="search"><div class="search-in">
        <div class="search-bar">${I.search}<input id="sq" type="search" placeholder="Busca modelo, marca o color…" aria-label="Buscar" autocomplete="off"><button class="icon-btn ghost" data-close-search aria-label="Cerrar">${I.close}</button></div>
        <div class="search-chips">${['Jordan 1','Jordan 3','Dunk','Travis','Puma', ...marcas.filter(m => !['Jordan','Puma'].includes(m))].map(c => `<button class="chip" data-chip="${esc(c)}">${esc(c)}</button>`).join('')}</div>
        <div id="sres"></div></div></dialog>`;
    document.body.prepend(...top.children);

    const tabs = document.createElement('nav'); tabs.className = 'tabbar'; tabs.setAttribute('aria-label', 'Accesos rápidos');
    tabs.innerHTML = `<a href="index.html" ${here === 'index.html' ? 'aria-current="page"' : ''}>${I.home}<span>Inicio</span></a>
      <a href="catalogo.html" ${here === 'catalogo.html' ? 'aria-current="page"' : ''}>${I.grid}<span>Catálogo</span></a>
      <button data-open-search>${I.search}<span>Buscar</span></button>
      <a href="favoritos.html" ${here === 'favoritos.html' ? 'aria-current="page"' : ''}>${I.heart}<span>Favoritos</span><i class="badge" data-fav-count hidden></i></a>
      <button data-open-cart>${I.bag}<span>Bolsa</span><i class="badge" data-cart-count hidden></i></button>`;
    document.body.appendChild(tabs);

    const ft = document.createElement('footer'); ft.className = 'site';
    ft.innerHTML = `<div class="wrap">
      <div class="ft-cta"><div><h2>¿No ves tu par?</h2><p class="muted">Dinos el modelo y la talla: lo buscamos por ti.</p></div>
        <form class="ft-form" id="encargo"><input placeholder="Ej: Jordan 4 negro talla 40" aria-label="Modelo que buscas" required><button class="btn btn-p" type="submit">${I.wa} Pedir</button></form></div>
      <div class="ft-top">
        <div class="ft-brand"><a class="logo" href="index.html">${logo}<span>Tenis Square</span></a>
          <p>Transformamos los "algún día" en "hoy es el día". Tienda de tenis en ${CONFIG.ciudad} con envíos a todo el país.</p>
          <div class="socials"><a href="${CONFIG.instagram}" aria-label="Instagram">${I.ig}</a><a href="${CONFIG.tiktok}" aria-label="TikTok">${I.tt}</a><a href="${wa('Hola Tenis Square 👋')}" aria-label="WhatsApp">${I.wa}</a></div></div>
        <div><h4>Tienda</h4><ul><li><a href="catalogo.html">Todo el catálogo</a></li><li><a href="catalogo.html#nuevo">Lo nuevo</a></li><li><a href="catalogo.html#ofertas">Ofertas</a></li><li><a href="favoritos.html">Favoritos</a></li><li><a href="carrito.html">Mi bolsa</a></li></ul></div>
        <div><h4>Marcas</h4><ul>${marcas.map(m => `<li><a href="catalogo.html#${slug(m)}">${esc(m)}</a></li>`).join('')}</ul></div>
        <div><h4>Ayuda</h4><ul><li><a href="preguntas.html">Preguntas frecuentes</a></li><li><a href="preguntas.html#envios">Envíos y pagos</a></li><li><a href="preguntas.html#tallas">Guía de tallas</a></li><li><a href="contacto.html">Contacto</a></li><li><a href="nosotros.html">Nosotros</a></li></ul></div>
      </div>
      <div class="ft-mega" aria-hidden="true">Tenis Square</div>
      <div class="ft-bottom"><span>© ${new Date().getFullYear()} Tenis Square · ${CONFIG.ciudad}</span><span><a href="terminos.html">Términos</a> · <a href="privacidad.html">Privacidad</a></span></div></div>`;
    document.body.appendChild(ft);

    const waF = document.createElement('a'); waF.className = 'wa-float'; waF.href = wa('Hola Tenis Square 👋 Quiero información sobre sus tenis.');
    waF.setAttribute('aria-label', 'Escríbenos por WhatsApp'); waF.innerHTML = I.wa.replace('width="22" height="22"', 'width="28" height="28"');
    document.body.appendChild(waF);

    $('#encargo').addEventListener('submit', e => { e.preventDefault(); location.href = wa('Hola Tenis Square 👋 Estoy buscando: ' + e.target.querySelector('input').value); });
    if (prize && !admin()) $$('[data-open-wheel]').forEach(b => b.classList.add('done'));
    if (location.hash === '#prueba') setTimeout(() => toast('Modo prueba activado: puedes girar la ruleta las veces que quieras'), 300);
    if (location.hash === '#salir-prueba') setTimeout(() => toast('Modo prueba desactivado'), 300);
    badges(); drawer();
  }

  /* ---------- eventos globales ---------- */
  document.addEventListener('click', e => {
    const t = e.target;
    const add = t.closest('[data-add]'); if (add) { e.preventDefault(); sizePicker(add.dataset.add); return; }
    const fav = t.closest('[data-fav]'); if (fav) { e.preventDefault(); toggleFav(fav.dataset.fav); return; }
    if (t.closest('[data-open-cart]')) { e.preventDefault(); openCart(); return; }
    if (t.closest('[data-close-cart]') || t.id === 'veil') { closeCart(); return; }
    if (t.closest('[data-open-wheel]')) { e.preventDefault(); wheel(); return; }
    if (t.closest('[data-open-search]')) { e.preventDefault(); search(); return; }
    if (t.closest('[data-close-search]')) { $('#searchDlg').close(); return; }
    if (t.closest('#searchDlg') && t.id === 'searchDlg') { $('#searchDlg').close(); return; }
    if (t.closest('[data-open-menu]')) { $('.mnav').classList.add('on'); return; }
    if (t.closest('[data-close-menu]')) { $('.mnav').classList.remove('on'); return; }
    const q = t.closest('#cartDrawer [data-q]'); if (q) { const n = +q.dataset.q; setQty(n, cart[n].q + +q.dataset.d); return; }
    const rm = t.closest('#cartDrawer [data-rm]'); if (rm) { setQty(+rm.dataset.rm, 0); return; }
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') { closeCart(); $('.mnav')?.classList.remove('on'); }
    if (e.key === '/' && !/input|textarea|select/i.test(document.activeElement.tagName)) { e.preventDefault(); search(); }
  });
  window.addEventListener('hashchange', () => {
    if (location.hash === '#prueba') { save('ts-admin', 1); $$('[data-open-wheel]').forEach(b => b.classList.remove('done')); toast('Modo prueba activado: puedes girar la ruleta las veces que quieras'); }
    if (location.hash === '#salir-prueba') { try { localStorage.removeItem('ts-admin'); } catch (e) {} toast('Modo prueba desactivado'); }
  });
  document.addEventListener('DOMContentLoaded', layout);

  return { get admin() { return admin(); }, wheel, prizeRows, finalTotal, get prize() { return prize; }, CONFIG, P, I, $, $$, money, esc, price, pct, byId, wa, slug, match, visual, card, addToCart, setQty, sizePicker, openCart, toggleFav, seen, toast, orderText,
    cartCount, cartTotal, get cart() { return cart; }, get favs() { return favs; }, get recent() { return recent; } };
})();
