'use strict';
/* The app's own pages from right to left, for the Hebrew and Arabic menus (see uilang.js). Loaded only with those languages.
   - <html dir="rtl"> turns rows, grids and text around by itself.
   - The style sheets say left and right (margin-left, text-align:right…). They are rewritten once, here, to "start" and "end",
     which mean the same thing on a left-to-right page, so going back to another language needs no undoing.
   - Boards, instruments, code, sums and drawings stay left to right (UI_LTR).
   - Your cards and other text that isn't Hebrew or Arabic keeps its own direction, so its full stop stays at its end. */
const UI_LTR = 'svg,canvas,pre,code,kbd,samp,[dir="ltr"],.logo,.dlg-pos,.qr-bar,'
  + '.ch-board,.ch-moves,'                                                        // chess
  + '.mu-grid,.mu-tempo,.tray-mini,.pk,.mix-row input,.tu-dial,.tu-strings,.sm-scroll,.sm-staff,.sm-line,'   // music
  + '.mcalc .mscreen,.mkeys,.mgraph,.minput,.mhist .mh,'                          // calculator
  + '.pg-code,.pg-edit,.pg-out,.pg-console,.code-opt,.tt-edit,.gate-box,.bits,'   // code
  + '.pn-work,.pn-cur,.pk-main,.pk-x,.pal-grid10,.sk-wrap,.fb-stage,.cw,.mix-venn,'   // drawing
  + '.pt,.pt-scroll,.rock-grid,.planets,.chem-big,'                               // science
  + '.tlg,.tll,.tl-line,.cm-board,.cm-scroll,.geo-map,.sd-svg,.sd-grid,'          // timelines, maps, graphs
  + '.wt-board,.ss-board,.ss-keys,.ss-word,.ss-wheel-wrap,.tower-stage,.runner-wrap,.pp-stage,.bw-drum,'   // game boards
  + '.tr-console,.tr-dpad,.tr-pad,.map-cv,.keys-k,.bld-heat-bar,input[type=range],input[type=color]';
{
  const NO_INSET = /brand|bld-ghost|bld-heat|#tour|tour-|muPeakHold|\.pn-|\.pk-|\.ed-tools|\.pal-pop|\.ctx-menu|\.item-menu|tip-bar/;   // placed by script, from the left edge
  const swapTA = { left: 'start', right: 'end' };
  function toLogical(s, sel) {
    const pair = (a, b, A, B, skip) => {
      const l = s.getPropertyValue(a), r = s.getPropertyValue(b); if (l === r || skip?.(l, r)) return;
      const lp = s.getPropertyPriority(a), rp = s.getPropertyPriority(b);
      if (l) { s.removeProperty(a); s.setProperty(A, l, lp); } if (r) { s.removeProperty(b); s.setProperty(B, r, rp); }
    };
    const centered = s.getPropertyValue('left') === '50%';
    if (!centered) pair('margin-left', 'margin-right', 'margin-inline-start', 'margin-inline-end');
    pair('padding-left', 'padding-right', 'padding-inline-start', 'padding-inline-end');
    for (const p of ['width', 'style', 'color']) pair(`border-left-${p}`, `border-right-${p}`, `border-inline-start-${p}`, `border-inline-end-${p}`);
    pair('border-top-left-radius', 'border-top-right-radius', 'border-start-start-radius', 'border-start-end-radius');
    pair('border-bottom-left-radius', 'border-bottom-right-radius', 'border-end-start-radius', 'border-end-end-radius');
    if (!centered && !NO_INSET.test(sel)) pair('left', 'right', 'inset-inline-start', 'inset-inline-end');
    const ta = s.getPropertyValue('text-align'); if (swapTA[ta]) s.setProperty('text-align', swapTA[ta], s.getPropertyPriority('text-align'));
    const fl = s.getPropertyValue('float'); if (fl === 'left' || fl === 'right') s.setProperty('float', fl === 'left' ? 'inline-start' : 'inline-end', s.getPropertyPriority('float'));
  }
  const seen = new WeakSet();
  const walk = rules => { for (const r of rules) { if (r.style && r.selectorText) toLogical(r.style, r.selectorText); if (r.cssRules?.length) walk(r.cssRules); } };
  const sheets = () => { for (const sh of document.styleSheets) { if (seen.has(sh)) continue; seen.add(sh); try { walk(sh.cssRules); } catch { /* not ours to read */ } } };

  const css = document.createElement('style');
  css.textContent = `
html[dir=rtl] :is(${UI_LTR}){direction:ltr}
html[dir=rtl] :is(.qr-bar>*,.dlg-pos>*,.pt-info,.pt-info-m,.wt-center,.tlg-text,.tll-card,.tl-card,.cm-empty,.cm-t,.geo-info,.pk-lab){direction:rtl}
html[dir=rtl] :is(.word:not(.ui),.rich,.notes,textarea,input:not([type=range]):not([type=color]),[contenteditable],.ui-own){unicode-bidi:plaintext}
html[dir=rtl] .ui-own-s{text-align:right}
html[dir=rtl] :is(.friend-tip,#friendToast,.mascot-say) .bubble::before{transform:translateY(-50%) rotate(-45deg)}
html[dir=rtl] select{background-position:left 10px center}
html[lang=ar],html[lang=ar] :is(button,input,select,textarea){letter-spacing:0!important}`;
  document.head.appendChild(css); seen.add(css.sheet);

  // markup drawn by the app can carry left and right in its own style="…"
  const SIDE = '[style*="left"],[style*="right"]';
  const inline = root => { if (root.nodeType !== 1) return; const f = el => { if (!el.closest('svg')) toLogical(el.style, el.className?.baseVal ?? `#${el.id} .${el.className}`); }; if (root.matches(SIDE)) f(root); root.querySelectorAll(SIDE).forEach(f); };
  // a line that has no Hebrew or Arabic in it (a deck's name, an English sentence) reads left to right; a short one stays on the right-hand side
  const own = root => {
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    for (let n = root.nodeType === 3 ? root : w.nextNode(); n; n = root.nodeType === 3 ? null : w.nextNode()) {
      const p = n.parentElement; if (!p || p.classList.contains('ui-own') || !/\p{L}/u.test(n.data) || hasRtl(n.data) || p.closest(UI_LTR + ',option,script,style')) continue;
      let el = p; while (el !== document.body && getComputedStyle(el).display === 'inline') el = el.parentElement;
      if (el === document.body || hasRtl(el.textContent)) { if (p !== el && getComputedStyle(p).display === 'inline') p.classList.add('ui-own'); continue; }
      el.classList.add('ui-own'); if (el.textContent.trim().length < 60 && getComputedStyle(el).textAlign === 'start') el.classList.add('ui-own-s');
    }
  };
  let on = false, mo = null;
  window.uiRtlSet = want => {
    if (want === on) return; on = want; mo?.disconnect(); mo = null;
    document.documentElement.dir = want ? 'rtl' : 'ltr';
    if (!want) { document.querySelectorAll('.ui-own').forEach(el => el.classList.remove('ui-own', 'ui-own-s')); return; }
    sheets(); inline(document.body); setTimeout(() => on && own(document.body));
    mo = new MutationObserver(list => {
      const add = new Set();
      for (const m of list) { if (m.type === 'characterData') { const p = m.target.parentElement?.closest('.ui-own'); if (p && hasRtl(m.target.data)) p.classList.remove('ui-own', 'ui-own-s'); add.add(m.target); } else for (const n of m.addedNodes) if (n.nodeType === 1 || n.nodeType === 3) add.add(n); }
      let st = false; for (const n of add) if (n.nodeType === 1 && (n.tagName === 'STYLE' || n.querySelector('style'))) st = true; if (st) sheets();
      for (const n of add) if (n.isConnected && n.parentElement !== document.head) inline(n);
      queueMicrotask(() => { for (const n of add) if (on && n.isConnected && n.parentElement !== document.head) own(n); });   // after the words are translated
    });
    mo.observe(document.documentElement, { childList: true, subtree: true, characterData: true });
  };
}
