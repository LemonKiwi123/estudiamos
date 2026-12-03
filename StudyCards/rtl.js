/* ↔️ Right-to-left languages (Hebrew, Arabic, Persian, Urdu): one place that knows which languages run right to left,
   how to drop a word into a right-to-left sentence, and which marks typed answers may leave out.
   The app's own words stay English, left to right. Only language content flips:
   - an element whose lang is a right-to-left language gets dir="rtl";
   - an element whose own text starts in Hebrew or Arabic letters (a card, a dictionary word, a game line) gets dir="auto",
     so the browser lays it out right to left. Text without those letters is never touched, so left-to-right languages look the same.
   A language opts in by being in RTL_LANGS (he, ar, fa, ur already are) and, if it likes, registering marks to ignore. */
const RTL_LANGS = ['he', 'iw', 'ar', 'fa', 'ur', 'yi', 'ps', 'sd', 'ug', 'dv', 'ckb'];
const RTL_CHARS = /[֐-ࣿיִ-﷿ﹰ-ﻼ]/;   // Hebrew, Arabic, Syriac, Thaana, N'Ko… and their presentation forms
const rtlBase = lang => String(lang || '').toLowerCase().split(/[-_]/)[0];
const isRtl = lang => RTL_LANGS.includes(rtlBase(lang));
const hasRtl = s => RTL_CHARS.test(String(s || ''));
// for markup: ' dir="rtl" lang="he"' for a right-to-left language, '' otherwise (so left-to-right markup stays exactly as it was)
const rtlAttrs = lang => isRtl(lang) ? ` dir="rtl" lang="${rtlBase(lang)}"` : '';
const rtlDirOf = lang => isRtl(lang) ? 'rtl' : 'ltr';

/* ---------- Marks a typed or spoken answer may leave out ----------
   LANG_FOLD[lang] turns text into the form answers are compared in. Each one may only change letters of its own script,
   so they can all run on text whose language isn't known (norm() in index.html doesn't know it). */
const LANG_FOLD = {};
const RTL_MARKS = {
  he: /[֑-ׇֽֿׁׂׅׄ]/g,   // niqqud (vowel points), dagesh, shin/sin dots, cantillation
  ar: /[ؐ-ًؚ-ٰٟۖ-ۜ۟-۪ۤۧۨ-ۭـ]/g   // harakat, shadda, sukun, superscript alef, Quran marks, tatweel ـ
};
function langIgnoreMarks(lang, re) { LANG_FOLD[rtlBase(lang)] = s => s.replace(re, ''); }
langIgnoreMarks('he', RTL_MARKS.he); langIgnoreMarks('yi', RTL_MARKS.he);
for (const l of ['ar', 'fa', 'ur']) langIgnoreMarks(l, RTL_MARKS.ar);
// lang given: only that language's fold; no lang: every fold (safe, each only touches its own letters)
function langFold(s, lang) {
  s = String(s ?? '');
  if (!hasRtl(s) && !lang) return s;   // the quick way out for ordinary left-to-right text
  if (lang) { const f = LANG_FOLD[rtlBase(lang)]; return f ? f(s) : s; }
  for (const f of Object.values(LANG_FOLD)) s = f(s);
  return s;
}
// punctuation of these scripts, treated like , ; ? " - in answers: Arabic comma/semicolon/question mark, Hebrew maqaf, geresh, gershayim
const RTL_PUNCT = /[،؛؟٪۔־׳״]/g;

/* ---------- Sentence Builder: where does a dragged word go? ----------
   rects: the words in the sentence in reading order ({left, right, top, bottom, width}); x, y: the pointer.
   A row above the pointer's row is passed; on the pointer's row the word is put before the first word whose middle is
   past the pointer in reading direction (right to left: the pointer is to the right of the middle). */
function rtlDropIndex(rects, x, y, rtl) {
  for (let i = 0; i < rects.length; i++) {
    const r = rects[i], mid = r.left + r.width / 2;
    if (y < r.top) return i;
    if (y <= r.bottom && (rtl ? x > mid : x < mid)) return i;
  }
  return rects.length;
}
const rtlIsRtlEl = el => !!el && getComputedStyle(el).direction === 'rtl';

/* ---------- Turning it on in the page ----------
   Watches what the app draws (render() replaces the page, games write their own boxes) and sets dir where needed. */
function rtlFix(root) {
  if (!root || root.nodeType !== 1 && root.nodeType !== 11) return;
  const byLang = el => { if (!el.hasAttribute('dir') && isRtl(el.getAttribute('lang'))) el.setAttribute('dir', 'rtl'); };
  if (root.nodeType === 1 && root.hasAttribute('lang')) byLang(root);
  for (const el of root.querySelectorAll('[lang]')) byLang(el);
  if (!hasRtl(root.textContent)) return;
  const walk = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: n => hasRtl(n.data) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT });
  const done = new Set();
  for (let t = walk.nextNode(); t; t = walk.nextNode()) {
    const p = t.parentElement; if (!p || done.has(p)) continue; done.add(p);
    const el = rtlBlockFor(p); if (el && !el.hasAttribute('dir')) { el.setAttribute('dir', 'auto'); rtlKeepLtr(el); }
  }
}
// inside text that turned right to left, an English part in its own tag (a translation under an example) stays left to right
function rtlKeepLtr(el) {
  for (const k of el.querySelectorAll('*')) {
    if (k.hasAttribute('dir') || k.parentElement.closest('[dir]') !== el) continue;   // already done, or inside a part that was
    const t = k.textContent, first = t.match(/\p{L}/u);
    if (first && !hasRtl(t)) k.setAttribute('dir', 'auto');
  }
}
// the element that holds the text as one paragraph: climb out of plain inline tags (b, i, span…) to the first box
function rtlBlockFor(p) {
  if (p.closest('[dir="rtl"],[dir="ltr"],svg,script,style,option,textarea')) return null;   // has its own direction already, or isn't page text
  let el = p, lastInline = null;
  while (el && el !== document.body) {
    const disp = getComputedStyle(el).display;
    if (disp === 'inline' || disp === 'contents') { lastInline = el; el = el.parentElement; continue; }
    // a flex or grid box with other boxes in it would swap their order: mark the inline part instead (or nothing)
    if (/flex|grid/.test(disp) && el.children.length) return lastInline;
    // an English line with a Hebrew or Arabic word in it ("One sentence you could make: …") stays left to right; only the word is marked
    const first = el.textContent.match(/\p{L}/u);
    return first && hasRtl(first[0]) ? el : lastInline;
  }
  return lastInline;
}
// typing into a box: a field that gets Hebrew or Arabic letters follows them
function rtlField(el) {
  if (!el || el.hasAttribute('dir')) return;
  const v = el.isContentEditable ? el.textContent : el.value;
  if (hasRtl(v)) el.setAttribute('dir', 'auto');
}
if (typeof document !== 'undefined' && typeof MutationObserver !== 'undefined') {
  let queue = new Set(), soon = false;
  const flush = () => { soon = false; const q = queue; queue = new Set(); for (const n of q) if (n.isConnected) rtlFix(n.nodeType === 3 ? n.parentElement : n); };
  const mo = new MutationObserver(list => {
    for (const m of list) {
      if (m.type === 'characterData') { if (hasRtl(m.target.data)) queue.add(m.target); continue; }
      for (const n of m.addedNodes) if (n.nodeType === 1 || n.nodeType === 3 && hasRtl(n.data)) queue.add(n);
    }
    if (queue.size && !soon) { soon = true; queueMicrotask(flush); }
  });
  const start = () => { rtlFix(document.body); mo.observe(document.body, { childList: true, subtree: true, characterData: true }); };
  if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
  document.addEventListener('input', e => { const el = e.target; if (el && (el.matches?.('input,textarea') || el.isContentEditable)) rtlField(el.isContentEditable ? el.closest('[contenteditable]') : el); }, true);
}
