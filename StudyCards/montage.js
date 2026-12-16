'use strict';
/* ================= The word next to the logo =================
   "We study" in every language the app has, in quick cuts, landing on Estudiamos. It plays when the app opens on the home page and when
   the mouse points at the logo or the word. Each new word throws a card off the logo, to the right. At rest the header
   holds just the plain word. Languages that share a word (Portuguese and Galician, Norwegian and Danish) show it once. */
const MONTAGE = ['Estudamos', 'Estudiem', 'Studiem', 'Studiamo', 'Studemus', 'Nous étudions', 'Ni studas', 'We study', 'Wij studeren', 'Wir lernen', 'Vi studerer', 'Vi studerar', 'Kita belajar', 'Ders çalışıyoruz', 'Мы учимся', 'Ми вчимося', 'אנחנו לומדים', 'ندرس', '我们学习', '勉強します', '공부해요'];
let montageOn = false;
const MONTAGE_LINE = [{ transform: 'scaleX(0)', opacity: 1 }, { transform: 'none', opacity: 1, offset: .4 }, { transform: 'none', opacity: 1, offset: .7 }, { transform: 'none', opacity: 0 }];   // the line that sweeps under the name at the end
const montageStay = i => i < 0 ? 170 : i >= MONTAGE.length - 4 ? [85, 107, 140, 190][i - (MONTAGE.length - 4)] : 68;   // ms per word; the last ones slow down
async function montagePlay() {
  const brand = document.querySelector('.brand'), word = brand?.querySelector('.brand-word'), logo = brand?.querySelector('.logo');
  if (montageOn || !word || !brand.offsetParent) return;
  const still = matchMedia('(prefers-reduced-motion:reduce)').matches;   // "reduce motion" (an iPhone or Windows setting): the same words, card and line at the same speed, but nothing bounces (user, 2026-12-16)
  montageOn = true;
  const base = word.firstElementChild, name = base.textContent, l = document.createElement('span'), pause = ms => new Promise(r => setTimeout(r, ms));
  try {
    l.className = 'brand-run'; l.setAttribute('aria-hidden', 'true'); l.textContent = name; word.append(l); word.classList.add('on');
    const room = base.offsetWidth * (getComputedStyle(brand).overflowX === 'visible' ? 1.2 : 1);   // a long word shrinks to fit; on phones there is nothing to spare
    const fit = montageWidths(word).map(w => Math.min(1, room / w)), ends = []; MONTAGE.forEach((w, i) => ends.push((ends[i - 1] ?? montageStay(-1)) + montageStay(i)));
    // by the clock, not word after word: when the computer is busy for a moment a word is skipped and the speed stays the same
    await new Promise(done => { let at = -1, t0 = null; const step = t => {
      t0 ??= t; const ms = t - t0; if (ms >= ends.at(-1)) return done();
      const i = ms < montageStay(-1) ? -1 : ends.findIndex(e => ms < e);
      if (i !== at) { at = i; l.textContent = MONTAGE[i]; l.style.transform = fit[i] < 1 ? `scale(${fit[i]})` : ''; montageCard(logo); }
      requestAnimationFrame(step); }; requestAnimationFrame(step); setTimeout(done, 6000); });
    // the landing: the letters hop in one after the other, a line sweeps under them and the logo gives a little bounce
    l.style.transform = ''; l.innerHTML = [...name].map(c => `<i>${c}</i>`).join('') + '<span class="brand-line"></span>'; montageCard(logo);
    const a = (still ? [] : [...l.querySelectorAll('i')]).map((x, n) => x.animate([{ transform: 'none' }, { transform: 'translateY(-.26em) scale(1.08)', offset: .35 }, { transform: 'translateY(.05em) scale(.98)', offset: .7 }, { transform: 'none' }], { duration: 460, delay: n * 32, easing: 'ease-out' }));
    a.push(l.lastChild.animate(MONTAGE_LINE, { duration: 1100, delay: 120, easing: 'ease-out' }));
    if (!still) logo.firstElementChild?.animate([{ transform: 'none' }, { transform: 'scale(1.14) rotate(-5deg)', offset: .3 }, { transform: 'scale(.97) rotate(2deg)', offset: .65 }, { transform: 'none' }], { duration: 520, easing: 'ease-out' });
    await Promise.race([Promise.all(a.map(x => x.finished)).catch(() => {}), pause(1600)]);
  } finally { l.remove(); word.classList.remove('on'); montageOn = false; }
}
/* how wide each word is, all in one go; this also gets the Chinese, Arabic… letters ready before they are needed */
function montageWidths(word) {
  const box = document.createElement('span'); box.className = 'brand-run'; box.style.visibility = 'hidden'; box.setAttribute('aria-hidden', 'true');
  box.innerHTML = MONTAGE.map(w => `<span style="position:absolute">${w}</span>`).join(''); word.append(box);
  const out = [...box.children].map(x => x.offsetWidth || 1); box.remove(); return out;
}
/* waits until the app has finished loading: a third of a second of smooth frames in a row (at most 6 seconds; on a phone 1.5, where you soon
   tap something and Low Power Mode draws only 30 frames a second) */
const montageCalm = () => new Promise(done => { let ok = 0, last = 0; const max = typeof phoneSize === 'function' && phoneSize() ? 1500 : 6000, t0 = performance.now(), step = t => {
  ok = last && t - last < 45 ? ok + t - last : 0; last = t;
  ok > 350 || t - t0 > max ? done() : requestAnimationFrame(step); }; requestAnimationFrame(step); });
function montageCard(logo) {
  const c = document.createElement('span'); c.className = 'brand-card'; logo.append(c);
  c.animate([{ transform: 'rotate(0)', opacity: 1 }, { transform: 'translate(13px,-11px) rotate(30deg)', opacity: .9, offset: .55 }, { transform: 'translate(24px,-8px) rotate(58deg)', opacity: 0 }], { duration: 230, easing: 'cubic-bezier(.2,.7,.4,1)' });
  setTimeout(() => c.remove(), 230);
}
/* when the app opens on the home page: once the page can be seen and no window covers the logo (the first questions, the PIN).
   Leaving the home page first cancels it; from then on only pointing at the logo (or tapping it on a phone) starts it */
function montageSoon() {
  const t0 = Date.now(), dlg = document.getElementById('dlg'); let calm = false;
  const go = () => {
    if (Date.now() - t0 > 6e5 || view.name !== 'home') return;
    if (document.hidden || dlg?.open) return setTimeout(go, 400);
    calm ? montagePlay() : montageCalm().then(() => { calm = true; go(); });
  };
  setTimeout(go, 500);
}
/* a phone keeps the app open in the background for days, so coming back to it after a while counts as opening it */
{ let away = 0; document.addEventListener('visibilitychange', () => {
    if (document.hidden) { away = Date.now(); return; }
    if (away && Date.now() - away > 5 * 6e4 && typeof phoneSize === 'function' && phoneSize() && view.name === 'home') montageSoon(); away = 0; }); }
{ const open = openProfile; openProfile = async id => { await open(id); montageSoon(); }; }
document.querySelector('.brand')?.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') montagePlay(); });
// a finger can't point: a tap plays it. Safari's clicks don't say what made them, so the press before it does
{ let finger = false; const b = document.querySelector('.brand');
  b?.addEventListener('pointerdown', e => { finger = e.pointerType !== 'mouse'; });
  b?.addEventListener('click', () => { if (finger) montagePlay(); finger = false; }); }
