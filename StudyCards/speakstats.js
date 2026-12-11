'use strict';
/* ================= 🎙️ Say it!: strengths and weaknesses =================
   Remembers, per language, how each word you say out loud goes. Only the FIRST try at a word or sentence counts, so saying it
   again after hearing the answer doesn't hide a weak spot. Saved with the profile as one small record per word (so it syncs):
     S.speech[lang].w[word] = [as written, times said, times heard right, when last, recent tries '1101…' (newest last), what was heard instead]
     S.speech[lang].d[day]  = [words said, words right, words/sentences tried, right first time]
   The recognizer only tells us which words it understood, not how the voice sounded, so this shows which words (and which
   spellings) come through, never a grade for the accent. Loaded after speaksent.js and retention.js. */
const SP_RECENT = 8, SP_WEEKS = 8;
if (typeof RESULT_TYPES !== 'undefined') RESULT_TYPES.speak ||= { emoji: '🎙️', name: 'Say it!' };

/* the part of a card that was said, as words: no notes in brackets, only one of "perro / can", no "el" or "the" in front */
function spCardWords(card, lang, heard) {
  const parts = plainSent(card.front || '').replace(/[（(][^）)]*[）)]/g, ' ').split(/[\/,;|\n、，]|\bor\b/).map(x => x.trim()).filter(Boolean);
  const h = skNorm(heard, lang), far = p => { const a = skNorm(p, lang); return (' ' + h + ' ').includes(' ' + a + ' ') ? 0 : skLev(a, h); };
  const part = parts.length > 1 && h ? parts.map(p => [far(p), p]).sort((a, b) => a[0] - b[0])[0][1] : parts[0] || '';
  const words = RS_NOSPACE.has(lang) ? [part] : part.split(/\s+/).filter(Boolean);
  if (words.length > 1 && (SK_ARTICLES[lang] || []).includes(words[0].toLowerCase())) words.shift();
  return words;
}
/* the game ignores accents, but these are letters with a sound of their own: "ano" is not "año". Gives the word that was heard
   with another letter, or ''. A card written without them (manana) is never marked down for it */
const SP_LETTERS = { es: 'ñ', gl: 'ñ', ca: 'ç', pt: 'ãõç', fr: 'éç', ro: 'ăâîșț', de: 'äöü', sv: 'åäö', nb: 'åæø', da: 'åæø', tr: 'öüşçğı', ru: 'й', uk: 'йї' };
function spOtherLetter(word, heard, lang) {
  const set = SP_LETTERS[lang], own = t => [...String(t).toLowerCase().normalize('NFC').replace(/ş/g, lang === 'ro' ? 'ș' : 'ş').replace(/ţ/g, 'ț')].filter(c => set.includes(c)).join('');
  if (!set || !own(word)) return '';
  const same = String(heard).split(/\s+/).map(sksBare).filter(h => h && skNorm(h, lang) === skNorm(word, lang));
  return same.length && !same.some(h => own(h) === own(word)) ? same[0] : '';
}
/* adds one answer to the stats. kind: 'speech' (Say it!) or 'hearing' (Listen & tap); entries: [word, right?, what came instead] */
function spSave(kind, lang, entries, allRight) {
  const L = ((S[kind] ||= {})[lang] ||= { w: {}, d: {} }), now = Date.now(); L.w ||= {}; L.d ||= {};
  const day = [...(L.d[dateKey(now)] || [0, 0, 0, 0])];
  day[2]++; if (allRight) day[3]++;
  for (const [raw, ok, instead] of entries) {
    const show = sksBare(raw), k = typeof rsKey === 'function' ? rsKey(show, lang) : show.toLowerCase();
    if (!k || !/\p{L}/u.test(k)) continue;
    const old = Object.hasOwn(L.w, k) ? L.w[k] : [show, 0, 0, 0, '', ''], other = ok ? '' : String(instead || '').trim().slice(0, 40);
    L.w[k] = [old[0] === old[0].toLowerCase() ? old[0] : show, old[1] + 1, old[2] + (ok ? 1 : 0), now, (old[4] + (ok ? '1' : '0')).slice(-SP_RECENT), other || old[5] || ''];
    day[0]++; if (ok) day[1]++;
  }
  L.d[dateKey(now)] = day;
  save();
}
/* called once per word or sentence, with how the first try went */
function spRecord(card, m, lang, full) {
  if (!lang) return;
  let words, said, instead = [];
  // the game forgives small slips (pero for perro), but here they count as a miss: they are just what's worth practicing
  if (card.sentence) { words = card.words; said = m.exact || m.said; instead = m.instead || []; }
  else {
    words = spCardWords(card, lang, m.heard);
    if (m.ok && !m.close) said = words.map(() => true);
    else if (words.length > 1) { const x = skSentMatch([m.heard || ''], { words }, lang, full); said = x.exact || x.said; instead = x.instead || []; }
    else { said = [false]; const h = String(m.heard || '').trim().split(/\s+/); if (h.length > 1 && (SK_ARTICLES[lang] || []).includes(h[0].toLowerCase())) h.shift(); instead = [h.join(' ')]; }
  }
  // almost nothing came through: that is the microphone or a cough, not every word of the sentence being weak
  spSave('speech', lang, card.sentence && !(m.score > 0.2) ? [] : words.map((raw, i) => {
    const letter = said[i] ? spOtherLetter(sksBare(raw), m.heard, lang) : '';
    return [raw, !!said[i] && !letter, letter || instead[i]];
  }), m.ok);
}

/* ---------- sounds: words grouped by a spelling that learners often find hard ---------- */
const SP_SOUNDS = {
  es: [['rr', /rr/], ['r at the start', /^r/], ['ñ', /ñ/], ['ll', /ll/], ['j, ge, gi', /j|g[eéií]/], ['z, ce, ci', /z|c[eéií]/], ['ch', /ch/], ['silent h', /(^|[^c])h/], ['v', /v/], ['que, qui', /qu/]],
  gl: [['rr', /rr/], ['ñ', /ñ/], ['nh', /nh/], ['ll', /ll/], ['x', /x/], ['z, ce, ci', /z|c[eéií]/], ['ch', /ch/]],
  ca: [['ny', /ny/], ['ll', /ll/], ['l·l', /l·l/], ['x, ix', /x/], ['j, ge, gi', /j|g[eèéií]/], ['tg, tj', /t[gj]/], ['ç', /ç/], ['rr', /rr/]],
  pt: [['ão, õe', /ão|õe|ãe/], ['ending in m', /m$/], ['lh', /lh/], ['nh', /nh/], ['rr, r at the start', /rr|^r/], ['ç', /ç/], ['ch, x', /ch|x/], ['j, ge, gi', /j|g[eéêií]/], ['ou, ei', /ou|ei/]],
  fr: [['r', /r/], ['u', /(^|[^aeoqgà])[uû](?![iy])/], ['ou', /o[uûù]/], ['eu, œu', /eu|œu/], ['an, en', /(a|(^|[^i])e)[nm](?![aeiouyéèêhnm])/], ['on', /o[nm](?![aeiouyéèêhnm])/], ['in, ain, un', /(i|ai|ei|u|y)[nm](?![aeiouyéèêhnm])/], ['é', /é/], ['gn', /gn/], ['ch', /ch/], ['j, ge', /j|g[eéèi]/], ['oi', /oi/], ['ui', /ui/]],
  it: [['gli', /gli/], ['gn', /gn/], ['double letters', /([bcdfglmnprstvz])\1/], ['ce, ci', /c[eèéi]/], ['che, chi', /ch/], ['ge, gi', /g[eèéi]/], ['sce, sci', /sc[eèi]/], ['z', /z/], ['r', /r/]],
  ro: [['ă', /ă/], ['â, î', /[âî]/], ['ș', /[șş]/], ['ț', /[țţ]/], ['ce, ci', /c[ei]/], ['ge, gi', /g[ei]/], ['r', /r/]],
  de: [['ü', /ü/], ['ö', /ö/], ['ä', /ä/], ['ch', /(^|[^s])ch/], ['sch', /sch/], ['sp, st at the start', /^s[pt]/], ['z', /z/], ['r', /r/], ['ei', /ei/], ['ie', /ie/], ['eu, äu', /eu|äu/], ['w', /w/], ['pf', /pf/]],
  nl: [['g, ch', /g|ch/], ['ui', /ui/], ['ij, ei', /ij|ei/], ['eu', /eu/], ['oe', /oe/], ['uu, u', /(^|[^eo])u(?!i)/], ['sch', /sch/], ['r', /r/], ['w', /w/]],
  sv: [['å', /å/], ['ä', /ä/], ['ö', /ö/], ['y', /y/], ['u', /u/], ['sj, sk, stj', /sj|skj|stj|sk[eiyäö]/], ['tj, k before e, i, y', /tj|^k[eiyäö]/], ['r', /r/]],
  nb: [['å', /å/], ['æ', /æ/], ['ø', /ø/], ['y', /y/], ['u', /u/], ['sj, skj', /sk?j|sk[iy]/], ['kj, tj', /[kt]j|^k[iy]/], ['r', /r/]],
  da: [['å', /å/], ['æ', /æ/], ['ø', /ø/], ['y', /y/], ['soft d', /[aeiouyæøå]d/], ['r', /r/], ['g', /g/], ['hv', /^hv/]],
  en: [['th', /th/], ['r', /r/], ['w, wh', /w/], ['v', /v/], ['sh', /sh/], ['ch', /ch/], ['ng', /ng/], ['j, ge', /j|ge$/], ['h', /^h/], ['ending in ed', /ed$/], ['ending in s', /s$/]],
  tr: [['ı', /ı/], ['ö', /ö/], ['ü', /ü/], ['ş', /ş/], ['ç', /ç/], ['ğ', /ğ/], ['c', /c/], ['r', /r/], ['h', /h/]],
  id: [['ng', /ng/], ['ny', /ny/], ['c', /c/], ['r', /r/], ['j', /j/], ['ending in k', /k$/], ['h', /h/]],
  ru: [['ы', /ы/], ['ж', /ж/], ['ш', /ш/], ['щ', /щ/], ['ц', /ц/], ['ч', /ч/], ['х', /х/], ['р', /р/], ['soft sign ь', /ь/], ['й', /й/], ['ю, я, ё', /[юяё]/]],
  uk: [['и', /и/], ['ї', /ї/], ['г', /г/], ['ж', /ж/], ['ш', /ш/], ['щ', /щ/], ['ц', /ц/], ['ч', /ч/], ['х', /х/], ['р', /р/], ['soft sign ь', /ь/]],
  ar: [['ع', /ع/], ['ح', /ح/], ['خ', /خ/], ['غ', /غ/], ['ق', /ق/], ['ص', /ص/], ['ض', /ض/], ['ط', /ط/], ['ظ', /ظ/], ['ث', /ث/], ['ذ', /ذ/]],
  he: [['ח, כ', /[חכך]/], ['ע', /ע/], ['ר', /ר/], ['צ', /[צץ]/], ['ש', /ש/], ['ק', /ק/]],
  ja: [['small っ', /[っッ]/], ['らりるれろ', /[ら-ろラ-ロ]/], ['つ', /[つツ]/], ['ふ', /[ふフ]/], ['long vowels', /ー|[おこそとのほもよろごぞどぼぽょ]う|[けせれめ]い/], ['きゃ, しょ, ちゅ…', /[ゃゅょャュョ]/]],
  ko: [['ㅓ', /ᅥ/], ['ㅡ', /ᅳ/], ['tense ㄲ ㄸ ㅃ ㅆ ㅉ', /[ᄁᄄᄈᄊᄍ]/], ['ㅋ ㅌ ㅍ ㅊ', /[ᄎ-ᄑ]/], ['ㄹ', /[ᄅᆯ]/], ['ending in a consonant', /[ᆨ-ᇿ]$/]],
  zh: [['zh, ch, sh', /(^|\s)[zcs]h/], ['r', /(^|\s)r/], ['j, q, x', /(^|\s)[jqx]/], ['z, c, s', /(^|\s)[zcs](?!h)/], ['ü', /ü|(^|\s)[jqxy]u/], ['ending in ng', /ng(\s|$)/]],
};
/* how a word is looked at for its sounds: Korean in letters, Chinese in pinyin */
function spSpelling(word, lang) {
  const w = String(word).toLowerCase();
  if (lang === 'ko') return w.normalize('NFD');
  if (lang === 'zh') return typeof zhPinyin === 'function' ? [...w].map(c => zhToneless(zhPinyin(c, ''))).join(' ') : '';
  return w.normalize('NFC');
}

/* ---------- working it out ---------- */
const spLangs = (kind = 'speech') => { const A = S[kind] || {}; return Object.keys(A).filter(k => Object.keys(A[k]?.d || {}).length).sort((a, b) => Object.keys(A[b].w || {}).length - Object.keys(A[a].w || {}).length); };
const spOnes = r => [...r].filter(x => x === '1').length;
function spStats(lang, kind = 'speech') {
  const L = S[kind]?.[lang]; if (!L) return null;
  const words = Object.entries(L.w || {}).filter(([, x]) => Array.isArray(x)).map(([k, [w, n, ok, t, r, heard]]) => ({ k, w, n, ok, t, r: r || '', heard, right: spOnes(r || ''), rate: r ? spOnes(r) / r.length : 0 }));
  const out = { words, n: 0, ok: 0, items: 0, itemsOk: 0, weeks: Array.from({ length: SP_WEEKS }, () => [0, 0]) }, start = startOfDay(Date.now()) - (SP_WEEKS * 7 - 1) * DAY;
  for (const [day, v] of Object.entries(L.d || {})) {
    out.n += v[0]; out.ok += v[1]; out.items += v[2]; out.itemsOk += v[3];
    const t = new Date(day + 'T12:00').getTime(); if (t >= start) { const w = out.weeks[Math.min(SP_WEEKS - 1, Math.floor((t - start) / (7 * DAY)))]; w[0] += v[0]; w[1] += v[1]; }
  }
  // recent tries decide: right 3 times in a row and a word leaves this list
  out.weak = words.filter(x => x.rate < 0.7 && !x.r.endsWith('111')).sort((a, b) => (b.r.length - b.right) - (a.r.length - a.right) || a.rate - b.rate || b.t - a.t);
  out.strong = words.filter(x => x.r.length >= 3 && x.rate >= 0.85).sort((a, b) => b.rate - a.rate || b.n - a.n);
  const groups = [...(SP_SOUNDS[lang] || [])]; if (!['ja', 'zh', 'ko'].includes(lang)) groups.push(['long words (9 letters or more)', /^.{9,}$/u]);
  const spelled = words.map(x => [x, spSpelling(x.w, lang)]);
  out.sounds = groups.map(([name, re]) => {
    const mine = spelled.filter(([, s]) => re.test(s)).map(([x]) => x), n = mine.reduce((a, x) => a + x.r.length, 0), ok = mine.reduce((a, x) => a + x.right, 0);
    return { name, n, ok, rate: n ? ok / n : 0, words: mine.sort((a, b) => a.rate - b.rate || b.n - a.n) };
  }).filter(g => g.n >= 5 && g.words.length >= 2).sort((a, b) => a.rate - b.rate || b.n - a.n);
  return out;
}

/* ---------- the page (the same one for both games) ---------- */
const SP_TEXT = {
  speech: { emoji: '🎙️', title: 'My speaking', game: 'Say it!', noun: 'speaking', open: 'spSayIt',
    none: 'this page will show which words come through well and which need practice', intro: 'How your words come through in <b>🎙️ Say it!</b> Only your first try at each one counts.',
    words: 'Different words said', right: 'Words heard right', first: 'Right on the first try', none1: 'nothing said', until: 'say them right', other: 'heard', panel: 'Words heard right on the first try in Say it!',
    sounds: 'How often words with each spelling come through. A spelling shows up once you’ve said it 5 times.', strong: 'Words you’ve said at least 3 times, and nearly always right, show up here.',
    note: 'The speech recognizer says which words it understood, not how your accent sounds, and it sometimes mishears or guesses from the rest of the sentence. Trust a word you miss again and again more than one you missed once.' },
  hearing: { emoji: '🎧', title: 'My listening', game: 'Listen & tap', noun: 'listening', open: 'lsOpen',
    none: 'this page will show which words you catch and which you miss', intro: 'Which words you catch in <b>🎧 Listen &amp; tap</b>. Your first answer counts, and playing it again or slower is fine.',
    words: 'Different words heard', right: 'Words you caught', first: 'Answers all right', none1: 'nothing played', until: 'catch them', other: 'you tapped', panel: 'Words you caught in Listen & tap',
    sounds: 'How often you catch words with each spelling. A spelling shows up once you’ve heard it 5 times.', strong: 'Words you’ve heard at least 3 times, and nearly always caught, show up here.',
    note: 'The words are read by your device’s voice. Real people often speak faster and run words together, so try the Forvo recordings too.' },
};
const spKind = () => view.kind === 'hearing' ? 'hearing' : 'speech';
const spDeck = lang => { const d = deckById(view.deckId); return d && skLang(d) === lang ? d : S.decks.filter(x => skLang(x) === lang).sort((a, b) => cardsOf(b.id).length - cardsOf(a.id).length)[0] || null; };
/* the language shown: the one picked, else the deck's, else the one spoken most */
const spShown = () => { const all = spLangs(spKind()), d = deckById(view.deckId); return all.includes(view.spLang) ? view.spLang : d && all.includes(skLang(d)) ? skLang(d) : all[0]; };
const spWordBtn = (x, place) => `<button type="button" class="sks-w sp-w ${view.spWord === place + x.k ? 'on' : ''}" data-act="spWord" data-k="${esc(place + x.k)}" data-w="${esc(x.w)}" title="Hear this word" dir="auto">${esc(x.w)}</button>`;
const spBar = (lang, w, voice) => `<div class="sks-bar" style="justify-content:flex-start;margin-top:6px"><b dir="auto">${esc(w)}</b>
  <button type="button" class="btn sm" data-act="spHear" data-l="${esc(voice || '')}" data-w="${esc(w)}" data-rate="1">🔊 Hear it</button><button type="button" class="btn sm" data-act="spHear" data-l="${esc(voice || '')}" data-w="${esc(w)}" data-rate="0.55">🐢 Slowly</button>
  <a class="btn sm" href="${esc(sksForvo(w, lang))}" target="_blank" rel="noopener noreferrer" title="Recordings by native speakers on forvo.com">🌐 Real people (Forvo)</a></div>`;
const spRow = (label, n, ok) => { const p = Math.round(ok / n * 100); return `<div class="ret-row"><span>${label}</span><span class="ret-bar"><span style="width:${p}%;background:${scoreColor(p)}"></span></span><span class="small"><b style="color:${scoreColor(p)}">${p}%</b> <span class="muted">(${ok} of ${n})</span></span></div>`; };
views.speakstats = () => {
  const kind = spKind(), T = SP_TEXT[kind], langs = spLangs(kind), d0 = deckById(view.deckId), lang = spShown();
  const crumbs = d0 ? `<div class="crumbs"><a data-act="home">Decks</a> / <a data-act="openDeck" data-id="${d0.id}">${esc(d0.name)}</a> / <a data-act="games" data-id="${d0.id}">Games</a> / <a data-act="${T.open}" data-id="${d0.id}">${esc(T.game)}</a> / ${T.title}</div>` : `<div class="crumbs"><a data-act="progress">Progress</a> / ${T.title}</div>`;
  const head = `${crumbs}<h2 style="margin-bottom:4px">📊 ${T.title}</h2>
    <div class="row" style="gap:6px;margin:6px 0 10px">${Object.entries(SP_TEXT).map(([k, x]) => `<button type="button" class="btn sm ret-chip ${k === kind ? 'on' : ''}" data-act="spKind" data-k="${k}">${x.emoji} ${x.title}</button>`).join('')}</div>`;
  if (!lang) return `${head}<div class="panel stack"><p style="margin:0">Nothing here yet. Play a round of <b>${T.emoji} ${esc(T.game)}</b> and ${T.none}.</p>${d0 ? `<div><button type="button" class="btn primary" data-act="${T.open}" data-id="${d0.id}">${T.emoji} ${esc(T.game)}</button></div>` : ''}</div>`;
  const s = spStats(lang, kind), d = spDeck(lang), pct = (a, b) => b ? Math.round(a / b * 100) : null, acc = pct(s.ok, s.n), first = pct(s.itemsOk, s.items);
  const tile = (v, label, c) => `<div class="stat"><div class="n" style="${c ? `color:${c}` : ''}">${v}</div><div class="l">${label}</div></div>`;
  const open = (place, list) => { const x = list.find(y => place + y.k === view.spWord); return x ? spBar(lang, x.w) : ''; };
  const weak = s.weak.slice(0, view.spAll ? 60 : 10), more = s.weak.length - weak.length;
  const hard = s.sounds.filter(g => g.rate < 0.85), good = s.sounds.filter(g => g.rate >= 0.85).reverse();
  const sound = (g, i, place) => `${spRow(`<b dir="auto">${esc(g.name)}</b>`, g.n, g.ok)}<div class="sp-ex muted small">${g.words.slice(0, 5).map(x => spWordBtn(x, place + i + ':')).join(' · ')}${open(place + i + ':', g.words.slice(0, 5))}</div>`;
  return `${head}
    <p class="muted" style="margin:0 0 14px">${T.intro}</p>
    ${langs.length > 1 ? `<div class="row" style="gap:6px;flex-wrap:wrap;margin-bottom:12px">${langs.map(k => `<button type="button" class="btn sm ret-chip ${k === lang ? 'on' : ''}" data-act="spLang" data-k="${esc(k)}">${esc(retLangName(k))}</button>`).join('')}</div>` : ''}
    <section class="panel stack">
      <div class="row-between"><h3>${esc(retLangName(lang))}</h3>${d && s.weak.length ? `<button type="button" class="btn primary" data-act="spPractice" data-k="${esc(lang)}">🎯 Practice my weak words</button>` : ''}</div>
      <section class="stats ret-stats" style="margin-top:10px">${tile(s.words.length, T.words)}${tile(acc == null ? '–' : acc + '%', T.right, acc == null ? '' : scoreColor(acc))}${tile(first == null ? '–' : first + '%', T.first, first == null ? '' : scoreColor(first))}${tile(s.weak.length, '🎯 Need practice', s.weak.length ? 'var(--again)' : '')}</section>
      <div><b>Week by week</b><span class="muted small"> · ${T.right.toLowerCase()}, last ${SP_WEEKS} weeks</span>
        <div class="trend" style="height:70px">${s.weeks.map(([n, ok], i) => { const p = n ? Math.round(ok / n * 100) : 0, ago = SP_WEEKS - 1 - i; return `<div class="bar" title="${ago ? `${ago} week${ago === 1 ? '' : 's'} ago` : 'This week'}: ${n ? `${p}% of ${n} words` : T.none1}" style="height:${n ? Math.max(4, p) : 2}%;background:${n ? scoreColor(p) : 'var(--surface2)'}"></div>`; }).join('')}</div>
        <div class="row-between muted small"><span>${SP_WEEKS} weeks ago</span><span>This week</span></div></div>
    </section>
    <section class="panel" style="margin-top:16px"><h3>🎯 Words to practice</h3>
      ${weak.length ? `<p class="muted small" style="margin:4px 0 8px">From your last ${SP_RECENT} tries at each word. These come up more often in ${esc(T.game)} until you ${T.until} 3 times in a row. Tap one to hear it.</p>
      <div class="sp-list">${weak.map(x => `<div class="sp-item"><div class="row-between"><span>${spWordBtn(x, 'w:')}${x.heard ? ` <span class="muted small">${T.other} “<span dir="auto">${esc(x.heard)}</span>”</span>` : ''}</span><span class="muted small">missed ${x.r.length - x.right} of ${x.r.length}</span></div>${open('w:', [x])}</div>`).join('')}</div>
      ${s.weak.length > 10 ? `<div style="margin-top:8px"><button type="button" class="btn sm" data-act="spAll">${view.spAll ? 'Show fewer' : `Show more (${more})`}</button></div>` : ''}` : '<p class="muted" style="margin:6px 0 0">Nothing to practice right now 🎉</p>'}</section>
    <section class="panel" style="margin-top:16px"><h3>🔤 Sounds and spellings</h3>
      <p class="muted small" style="margin:4px 0 8px">${T.sounds}</p>
      ${hard.length ? `<b class="small">Work on these</b><div class="ret-rows">${hard.map((g, i) => sound(g, i, 'h')).join('')}</div>` : ''}
      ${good.length ? `<b class="small" style="display:block;margin-top:${hard.length ? 14 : 0}px">💪 Going well</b><div class="ret-rows">${good.map((g, i) => sound(g, i, 'g')).join('')}</div>` : ''}
      ${hard.length || good.length ? '' : '<p class="muted" style="margin:0">Keep playing and they’ll appear here.</p>'}</section>
    <section class="panel" style="margin-top:16px"><h3>💪 Your strongest words</h3>
      ${s.strong.length ? `<p class="sp-strong" style="margin:6px 0 0">${s.strong.slice(0, 30).map(x => spWordBtn(x, 's:')).join(' ')}</p>${open('s:', s.strong)}${s.strong.length > 30 ? `<p class="muted small" style="margin:6px 0 0">…and ${s.strong.length - 30} more</p>` : ''}` : `<p class="muted" style="margin:6px 0 0">${T.strong}</p>`}</section>
    <p class="muted small" style="margin:14px 4px 0">ℹ️ ${T.note}${lang === 'zh' && kind === 'speech' ? ' It can’t tell you about your tones.' : ''}
      <a data-act="spClear" data-k="${esc(lang)}" style="color:var(--again)">Clear my ${esc(retLangName(lang))} ${T.noun} stats</a></p>`;
};
/* on the Progress page */
function spPanel() {
  if (view.subj && !['lang', '@all'].includes(view.subj)) return '';
  return Object.keys(SP_TEXT).map(spPanelOf).join('');
}
function spPanelOf(kind) {
  const langs = spLangs(kind), T = SP_TEXT[kind]; if (!langs.length) return '';
  return `<section class="panel" style="margin-top:16px"><div class="row-between"><h3>${T.emoji} ${T.title}</h3><button type="button" class="btn sm" data-act="spOpen" data-kind="${kind}">Strengths and weaknesses →</button></div>
    <div class="ret-rows">${langs.map(k => { const s = spStats(k, kind); return s.n ? spRow(esc(retLangName(k)), s.n, s.ok) : ''; }).join('')}</div><p class="muted small" style="margin:6px 0 0">${esc(T.panel)}</p></section>`;
}

/* normal rounds: up to 4 of every 10 are words you keep missing (the ones missed most come first, a little mixed) */
const spAgainMax = () => Math.round(skCount() * 0.4);
function spOften(lang, count = spAgainMax(), kind = 'speech') {
  const weak = spStats(lang, kind)?.weak || [];
  return weak.map((x, i) => [i + Math.random() * 6, x.k]).sort((a, b) => a[0] - b[0]).slice(0, count).map(x => x[1]);
}
function spAgainCards(pool, lang) {
  const order = new Map(spOften(lang, 1e4).map((k, i) => [k, i])); if (!order.size) return [];
  return pool.map(c => [Math.min(...spCardWords(c, lang, '').map(w => order.get(rsKey(sksBare(w), lang)) ?? Infinity)), c]).filter(x => x[0] < Infinity).sort((a, b) => a[0] - b[0]).slice(0, spAgainMax()).map(x => x[1]);
}
/* 🎯 a round made of the words that need practice: your own cards for them first, then real sentences that use them */
async function spPractice(lang) {
  const kind = spKind(), d = spDeck(lang), s = spStats(lang, kind); if (!d || !s?.weak.length) return toast('Nothing to practice right now 🎉');
  if (kind === 'hearing') return lsStart(d.id, s.weak.slice(0, lsCount()).map(x => x.k));
  sk = null; go({ name: 'speakgame', deckId: d.id });
  await skStart(s.weak.slice(0, skCount()).map(x => x.k));
}
function spWeakCards(d, lang, keys) {
  const want = new Set(keys), out = [], seen = new Set();
  for (const x of [d, ...S.decks.filter(x => x.id !== d.id && x.frontLang === d.frontLang)]) for (const c of skPool(x.id)) {
    const w = spCardWords(c, lang, ''), k = w.length === 1 ? rsKey(sksBare(w[0]), lang) : '';
    if (k && want.has(k) && !seen.has(k)) { seen.add(k); out.push(c); }
  }
  return out;
}
const spSay = (w, rate, voice) => { const k = spShown(); speak(w, voice || spDeck(k)?.frontLang || k, rate); };
Object.assign(actions, {
  spOpen: el => go({ name: 'speakstats', kind: el.dataset.kind, deckId: el.dataset.id || undefined }),
  spKind: el => { view.kind = el.dataset.k; view.spWord = null; view.spAll = false; render(); },
  spSayIt: el => startSpeak(el.dataset.id),
  spLang: el => { view.spLang = el.dataset.k; view.spWord = null; view.spAll = false; render(); },
  spWord: el => { view.spWord = view.spWord === el.dataset.k ? null : el.dataset.k; render(); if (view.spWord) spSay(el.dataset.w); },
  spHear: el => spSay(el.dataset.w, +el.dataset.rate || 1, el.dataset.l),
  spAll: () => { view.spAll = !view.spAll; render(); },
  spPractice: el => spPractice(el.dataset.k),
  spClear: el => {
    const kind = spKind(), k = el.dataset.k, old = S[kind]?.[k]; if (!old) return;
    delete S[kind][k]; save(); render();
    const undo = () => { (S[kind] ||= {})[k] = old; save(); render(); toast('Stats restored'); };
    if (typeof undoToast === 'function') undoToast(`Cleared your ${retLangName(k)} ${SP_TEXT[kind].noun} stats`, undo); else toast('Cleared');
  },
});
{ const st = document.createElement('style');
  st.textContent = `.sp-list{display:grid;gap:2px}.sp-item{padding:6px 0;border-bottom:1px solid var(--border)}.sp-item:last-child{border-bottom:0}.sp-item .sp-w{font-weight:700;font-size:17px}.sp-w{padding:2px 5px}
    .sp-ex{margin:-2px 0 8px}.sp-strong .sp-w{background:var(--surface2);padding:4px 10px;margin:0 2px 6px 0;border-radius:99px}.sp-strong .sp-w.on{background:var(--accent-soft)}`;
  document.head.appendChild(st); }
