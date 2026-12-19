'use strict';
/* ================= Background themes: landscape scenes behind the whole app =================
   Each profile picks its own (profile.scene). Dark mode shows the night version of the scene. */
const SCENES = [
  { id: 'plain', name: 'Plain', emoji: '⬜' },
  { id: 'meadow', name: 'Meadow', emoji: '🌼', biome: 0 },
  { id: 'savanna', name: 'Savanna', emoji: '🦒', biome: 1 },
  { id: 'desert', name: 'Desert', emoji: '🌵', biome: 2 },
  { id: 'jungle', name: 'Jungle', emoji: '🌴', biome: 3 },
  { id: 'snow', name: 'Snowy peaks', emoji: '🏔️', biome: 4 },
  { id: 'beach', name: 'Beach', emoji: '🏖️', biome: 5 },
  { id: 'night', name: 'Starry night', emoji: '🌙', biome: 0, night: true },
  { id: 'lagoon', name: 'Lagoon', emoji: '🌊', grad: ['#1e88e5', '#43a047'] },
  { id: 'sunset', name: 'Sunset', emoji: '🌅', grad: ['#ff8a65', '#d81b60'] },
  { id: 'twilight', name: 'Twilight', emoji: '🌌', grad: ['#7e57c2', '#1e88e5'] },
  { id: 'mint', name: 'Mint', emoji: '🌿', grad: ['#26a69a', '#c0ca33'] },
  { id: 'daily', name: 'New one each day', emoji: '🔄' },
  { id: 'custom', name: 'My picture', emoji: '🖼️' },
];
const bgKey = pid => 'bg:' + pid;
/* The simple layout has its own background (calmScene), plain until you pick one there; the detailed layout uses scene.
   A picture you chose before the two were apart (scene 'custom') shows in both. */
const sceneOf = p => phoneCalm() ? (p?.calmScene || (p?.scene === 'custom' ? 'custom' : 'plain')) : (p?.scene || 'meadow');
const sceneKey = () => phoneCalm() ? 'calmScene' : 'scene';
/* Shrink a chosen photo so it loads fast but still looks sharp on big screens. */
async function prepBackground(file, max = 2560) {
  const bmp = await createImageBitmap(file), k = Math.min(1, max / Math.max(bmp.width, bmp.height));
  const c = document.createElement('canvas'); c.width = Math.round(bmp.width * k); c.height = Math.round(bmp.height * k);
  c.getContext('2d').drawImage(bmp, 0, 0, c.width, c.height);
  return new Promise(r => c.toBlob(r, 'image/webp', 0.86));
}
async function putBackground(pid, blob) {
  await idbDo('media', 'readwrite', st => st.put(blob, bgKey(pid)));
  const old = mediaURL.get(bgKey(pid)); if (old) URL.revokeObjectURL(old);
  mediaURL.set(bgKey(pid), URL.createObjectURL(blob));
}
async function removeBackground(pid) {
  await idbDo('media', 'readwrite', st => st.delete(bgKey(pid)));
  const old = mediaURL.get(bgKey(pid)); if (old) URL.revokeObjectURL(old);
  mediaURL.delete(bgKey(pid));
}
const SC_W = 1600, SC_H = 900, SC_GY = 780;   // scene size and ground line
function svgHills(base, amp, jag, wave, seed) {
  let d = `M0 ${SC_H} L0 ${base}`;
  for (let x = 0; x <= SC_W; x += 16) {
    const u = (x + seed) / wave, smooth = 0.6 + 0.4 * Math.sin(u) * Math.cos(u * 0.37), tri = 1 - Math.abs((u / Math.PI) % 2 - 1) * 1.6;
    d += ` L${x} ${(base - amp * ((1 - jag) * smooth + jag * Math.max(0.05, tri))).toFixed(1)}`;
  }
  return d + ` L${SC_W} ${SC_H} Z`;
}
function svgProp(type, x, s, dim, hue) {
  const g = (inner) => `<g transform="translate(${x} ${SC_GY}) scale(${s})">${inner}</g>`;
  switch (type) {
    case 'flower': {
      const col = dim(['#ff7aa2', '#ffd166', '#c77dff', '#ffffff'][Math.floor(hue * 4)]);
      return g(`<path d="M0 0V-26" stroke="${dim('#4e9a51')}" stroke-width="3"/>` + [0, 1, 2, 3, 4].map(k => `<circle cx="${(Math.cos(k * 1.26) * 6).toFixed(1)}" cy="${(-28 + Math.sin(k * 1.26) * 6).toFixed(1)}" r="4.5" fill="${col}"/>`).join('') + `<circle cy="-28" r="3.6" fill="${dim('#f5a623')}"/>`);
    }
    case 'acacia': return g(`<rect x="-4" y="-54" width="8" height="54" fill="${dim('#7a5230')}"/><path d="M-2 -40 L-22 -60 L-18 -62 L2 -46Z" fill="${dim('#7a5230')}"/><ellipse cy="-66" rx="46" ry="11" fill="${dim('#6f9a3c')}"/><ellipse cx="-20" cy="-62" rx="24" ry="8" fill="${dim('#6f9a3c')}"/>`);
    case 'cactus': return g(`<g fill="${dim('#4caf6a')}"><rect x="-8" y="-60" width="16" height="60" rx="8"/><rect x="-24" y="-42" width="10" height="24" rx="5"/><rect x="-18" y="-24" width="12" height="8"/><rect x="14" y="-50" width="10" height="22" rx="5"/><rect x="6" y="-32" width="12" height="8"/></g>`);
    case 'palm': return g(`<path d="M0 0 Q10 -40 2 -78" stroke="${dim('#8b6a3e')}" stroke-width="7" fill="none"/>` + [0, 1, 2, 3, 4, 5].map(k => `<ellipse cx="22" rx="24" ry="6" fill="${dim('#2f8f4e')}" transform="translate(2 -78) rotate(${((-2.6 + k * 0.95) * 57.3).toFixed(0)}) rotate(14 22 0)"/>`).join(''));
    case 'pine': return g(`<rect x="-4" y="-14" width="8" height="14" fill="${dim('#6b4a2a')}"/>` + [0, 1, 2].map(k => { const y = -14 - k * 20, w = 30 - k * 7; return `<path d="M${-w} ${y} L0 ${y - 30} L${w} ${y}Z" fill="${dim('#2f6f55')}"/><path d="M${-w * 0.45} ${y - 16} L0 ${y - 30} L${w * 0.45} ${y - 16} Q0 ${y - 12} ${-w * 0.45} ${y - 16}Z" fill="${dim('#ffffff')}"/>`; }).join(''));
    case 'umbrella': {
      const cols = ['#ef476f', '#ffffff', '#4f9dde', '#ffffff'], cx = -6, cy = -54, r = 34;
      const slices = cols.map((c, k) => { const a0 = Math.PI + k * Math.PI / 4, a1 = a0 + Math.PI / 4; return `<path d="M${cx} ${cy} L${(cx + Math.cos(a0) * r).toFixed(1)} ${(cy + Math.sin(a0) * r).toFixed(1)} A${r} ${r} 0 0 1 ${(cx + Math.cos(a1) * r).toFixed(1)} ${(cy + Math.sin(a1) * r).toFixed(1)}Z" fill="${dim(c)}"/>`; }).join('');
      return g(`<path d="M0 0 L-6 -58" stroke="${dim('#8a7a66')}" stroke-width="3"/>${slices}`);
    }
  }
  return '';
}
function sceneSvg(scene, night) {
  if (scene.grad) {   // a soft diagonal color blend; darker at night
    const [a, b] = scene.grad.map(c => mix(c, NIGHT_TINT, night ? 0.5 : 0));
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 90" preserveAspectRatio="none"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="160" height="90" fill="url(#g)"/></svg>`;
  }
  const b = BIOMES[scene.biome ?? 0], dim = c => mix(c, NIGHT_TINT, night ? 0.55 : 0);
  const sky = night ? SKY.night : SKY.day;
  let rnd = (scene.biome + 1) * 9301; const R = () => (rnd = (rnd * 16807) % 2147483647) / 2147483647;
  const stars = night ? Array.from({ length: 90 }, () => `<circle cx="${(R() * SC_W).toFixed(0)}" cy="${(R() * 520).toFixed(0)}" r="${(R() * 1.8 + 0.6).toFixed(1)}" fill="#fff" opacity="${(0.4 + R() * 0.6).toFixed(2)}"/>`).join('') : '';
  const orb = night
    ? `<circle cx="1240" cy="150" r="46" fill="#f4f1dc"/><circle cx="1262" cy="136" r="40" fill="${sky[0]}"/>`
    : `<circle cx="1240" cy="160" r="90" fill="#ffe27a" opacity=".25"/><circle cx="1240" cy="160" r="58" fill="#ffe27a"/>`;
  const cloud = (x, y, s) => [[0, 0, 34, 13], [22, -8, 22, 13], [-20, -4, 18, 10]].map(([dx, dy, rx, ry]) => `<ellipse cx="${x + dx * s}" cy="${y + dy * s}" rx="${rx * s}" ry="${ry * s}"/>`).join('');
  const clouds = `<g fill="${night ? '#3b4470' : '#ffffff'}" opacity="${night ? 0.45 : 0.9}">${cloud(260, 150, 2.4)}${cloud(720, 90, 1.7)}${cloud(1500, 230, 2)}${cloud(1000, 300, 1.3)}</g>`;
  const amp = b.amp * 4.2;
  const far = `<path d="${svgHills(SC_GY - 120, amp * 1.4, b.jag, 300, 40)}" fill="${dim(b.far)}"/>`;
  const snow = b.jag > 0.5 ? `<path d="${svgHills(SC_GY - 120 - amp * 0.95, amp * 0.5, 1, 300, 40)}" fill="#fff" opacity="${night ? 0.45 : 0.8}"/>` : '';
  const near = `<path d="${svgHills(SC_GY - 30, amp * 0.7, b.jag * 0.6, 210, 400)}" fill="${dim(b.near)}"/>`;
  const props = Array.from({ length: 9 }, (_, i) => svgProp(b.prop, 80 + i * 180 + R() * 70, 1.8 + R() * 1.2, dim, R())).join('');
  const ground = `<rect y="${SC_GY}" width="${SC_W}" height="${SC_H - SC_GY}" fill="${dim(b.ground)}"/><rect y="${SC_GY}" width="${SC_W}" height="4" fill="${dim(b.line)}"/>` +
    Array.from({ length: 26 }, (_, i) => `<rect x="${(i * 67 + R() * 30).toFixed(0)}" y="${SC_GY + 26 + (i % 3) * 30}" width="${24 + (i % 4) * 10}" height="6" rx="3" fill="${dim(b.line)}"/>`).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${SC_W} ${SC_H}" preserveAspectRatio="xMidYMax slice">
    <defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sky[0]}"/><stop offset="1" stop-color="${sky[1]}"/></linearGradient></defs>
    <rect width="${SC_W}" height="${SC_H}" fill="url(#s)"/>${stars}${orb}${clouds}${far}${snow}${near}${props}${ground}</svg>`;
}
const sceneCache = {};
function sceneUrl(id, night) {
  return sceneCache[id + (night ? ':n' : ':d')] ||= 'url("data:image/svg+xml,' + encodeURIComponent(sceneSvg(SCENES.find(s => s.id === id), night)) + '")';
}
function resolveScene(id) {
  if (id === 'daily') { const land = SCENES.filter(s => s.biome != null && !s.night); return land[Math.floor(startOfDay(Date.now()) / DAY) % land.length]; }
  return SCENES.find(s => s.id === id) || SCENES[0];
}
let scenePreview = null, scenePreviewUrl = null;   // live preview while choosing in the profile dialog
const darkPage = () => document.documentElement.dataset.theme === 'dark';
function applyScene() {
  let el = $('#scene');
  if (!el) { el = document.createElement('div'); el.id = 'scene'; el.setAttribute('aria-hidden', 'true'); document.body.prepend(el); }
  const p = view.name === 'profiles' ? profiles.list.find(x => x.id === profiles.lastId) : (typeof currentProfile === 'function' ? currentProfile() : null);
  applyThemeColors(p); document.documentElement.style.setProperty('--fields', darkPage() ? 'dark' : 'light');   // date pickers, number arrows and lists
  if (typeof applyLook === 'function') applyLook();
  const calm = phoneCalm();   // the simple layout: its own background, plain unless you picked one there
  let id = scenePreview ?? sceneOf(p);
  if (scenePreview == null && !calm && id !== 'custom' && typeof lookPro === 'function' && lookPro()) id = 'plain';   // the Professional look: plain, except your own picture
  if (id === 'custom' && !scenePreviewUrl && !(p && mediaURL.get(bgKey(p.id)))) id = calm ? 'plain' : 'meadow';
  if (id === 'custom') {
    const url = scenePreviewUrl || (p && mediaURL.get(bgKey(p.id)));
    if (url) { el.hidden = false; el.classList.add('photo'); document.body.classList.add('has-scene'); el.style.backgroundImage = `url("${url}")`; return; }
  }
  el.classList.remove('photo');
  const sc = resolveScene(id === 'custom' ? 'meadow' : id);
  if (sc.id === 'plain') { el.hidden = true; document.body.classList.remove('has-scene'); return; }
  const night = sc.night || darkPage();
  el.hidden = false; document.body.classList.add('has-scene');
  el.style.backgroundImage = sceneUrl(sc.id, night);
}
/* ---------- Theme color: the blue, or Leemos's orange or red (its speed reading letter colors) ----------
   Colors whatever is the app's own blue: buttons, links, what's chosen, and the Professional look's logo. Blue is the normal
   color, so it isn't saved. light / dark: the color in each mode; logo: the tile's top and bottom. */
const ACCENTS = {
  orange: { name: 'Orange', light: '#d9480f', dark: '#ff7a59', logo: ['#f0692c', '#c43c08'] },
  blue: { name: 'Blue', light: '#2563eb', dark: '#6b9cf7', logo: ['#3a7ff4', '#2652d8'] },
  red: { name: 'Red', light: '#e0202b', dark: '#ff5a5f', logo: ['#f2454e', '#bf1420'] },
};
let accentPreview = null;   // the one being tried in the profile window
const accentOf = p => { const k = accentPreview || p?.accentColor; return Object.hasOwn(ACCENTS, k || '') ? k : 'blue'; };   // a color picked with the old color sliders counts as blue
const hexToRgb = h => { const n = parseInt(h.slice(1), 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; };
const hexMix = (a, b, t) => { const x = hexToRgb(a), y = hexToRgb(b); return '#' + x.map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, '0')).join(''); };
const hexLum = h => { const [r, g, b] = hexToRgb(h).map(v => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
const inkFor = h => hexLum(h) > 0.33 ? '#1c1b19' : '#ecebe7';
function applyThemeColors(p) {
  const root = document.documentElement, st = root.style, k = accentOf(p), a = ACCENTS[k], dark = darkPage();
  // the first ones are from the old box and sidebar colors: the startup code may have put them back
  ['--bg', '--surface', '--surface2', '--border', '--text', '--muted', '--side-bg', '--side-text', '--side-muted', '--side-border', '--side-hover', '--accent', '--accent-soft', '--accent-ink', '--acc-l', '--acc-l-soft'].forEach(v => st.removeProperty(v));
  if (k === 'blue') delete root.dataset.accent;
  else {
    root.dataset.accent = k;
    st.setProperty('--accent', dark ? a.dark : a.light); st.setProperty('--accent-soft', hexMix(dark ? a.dark : a.light, dark ? '#1d1d1d' : '#ffffff', dark ? 0.8 : 0.87)); st.setProperty('--accent-ink', dark ? '#0d1117' : '#ffffff');
    st.setProperty('--acc-l', a.light); st.setProperty('--acc-l-soft', hexMix(a.light, '#ffffff', 0.87));   // for the white cards in dark mode
  }
  document.querySelector('meta[name=theme-color]')?.setAttribute('content', a.light);
}
const accentPicker = prof => `<div class="seg acc-pick" style="margin-top:6px">${Object.entries(ACCENTS).map(([k, a]) => `<label><input type="radio" name="accent" value="${k}" ${accentOf(prof) === k ? 'checked' : ''}><i style="background:${a.light}"></i>${a.name}</label>`).join('')}</div>`;
const sceneThumbStyle = s => s.id === 'plain' ? 'background:var(--bg)' : `background-image:${sceneUrl(s.id === 'daily' ? 'meadow' : s.id, !!s.night)}`;
function scenePicker(current, pid) {
  return `<div class="scene-grid">${SCENES.map(s => {
    if (s.id === 'custom') {
      const url = pid && mediaURL.get(bgKey(pid));
      return `<label class="scene-opt" title="Use a picture from your computer"><input type="radio" name="scene" value="custom" ${current === 'custom' ? 'checked' : ''}>
        <span class="thumb custom" id="customThumb" style="${url ? esc(`background-image:url("${url}")`) : ''}">${url ? '' : '<span class="plus">＋</span>'}</span>
        <span class="small">🖼️ My picture</span><a class="small" id="customPick" data-has="${url ? 1 : 0}">${url ? 'Change…' : 'Choose…'}</a></label>`;
    }
    return `<label class="scene-opt" title="${esc(s.name)}"><input type="radio" name="scene" value="${s.id}" ${s.id === current ? 'checked' : ''}>
      <span class="thumb" data-scene="${s.id}" style="${esc(sceneThumbStyle(s))}">${s.id === 'daily' ? '<span class="daily">🔄</span>' : ''}</span><span class="small">${s.id === 'daily' ? s.emoji + ' ' : `<span class="sc-e">${s.emoji} </span>`}${esc(s.name)}</span></label>`;   // the simple layout leaves the scenes' icons out (the picture says it)
  }).join('')}</div>`;
}
if (window.bootLook?.pro) showLook(true, window.bootLook.acc || 'blue');   // starting up: last time's logo, until the profile is open
