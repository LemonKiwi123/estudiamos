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
/* the same records for the other games (Match words, Finish the sentence, Sentence Builder, Numbers & ABC), with their own key:
   a card id, a word, or a number. gsSave: one word, right on the first try or not (and what was picked instead).
   gsTry: one round or sentence done, all right or not. gsGroup: a tally by mode or by kind of word. The caller saves. */
function gsLang(kind, lang) { const L = ((S[kind] ||= {})[lang] ||= { w: {}, d: {} }); L.w ||= {}; L.d ||= {}; return L; }
function gsSave(kind, lang, key, show, ok, other) {
  if (!lang || !key || !show) return;
  const L = gsLang(kind, lang), now = Date.now(), day = dateKey(now), w = String(show).slice(0, 60);
  const old = Object.hasOwn(L.w, key) && Array.isArray(L.w[key]) ? L.w[key] : [w, 0, 0, 0, '', ''], o = ok ? '' : String(other || '').trim().slice(0, 40);
  L.w[key] = [w, old[1] + 1, old[2] + (ok ? 1 : 0), now, (old[4] + (ok ? '1' : '0')).slice(-SP_RECENT), o || old[5] || ''];
  const t = [...(L.d[day] || [0, 0, 0, 0])]; t[0]++; if (ok) t[1]++; L.d[day] = t;
}
function gsTry(kind, lang, ok) {
  if (!lang) return; const L = gsLang(kind, lang), day = dateKey(Date.now()), t = [...(L.d[day] || [0, 0, 0, 0])]; t[2]++; if (ok) t[3]++; L.d[day] = t;
}
function gsGroup(kind, lang, group, ok) {
  if (!lang || !group) return; const L = gsLang(kind, lang), m = (L.m ||= {}), g = m[group] || [0, 0]; m[group] = [g[0] + 1, g[1] + (ok ? 1 : 0)];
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
const spLangs = (kind = 'speech') => { const A = gsStore(kind) || {}; return Object.keys(A).filter(k => Object.keys(A[k]?.d || {}).length).sort((a, b) => Object.keys(A[b].w || {}).length - Object.keys(A[a].w || {}).length); };
const spOnes = r => [...r].filter(x => x === '1').length;
function spStats(lang, kind = 'speech') {
  const L = gsStore(kind)?.[lang]; if (!L) return null;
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
  out.groups = Object.entries(L.m || {}).filter(([, v]) => Array.isArray(v) && v[0]).map(([k, [n, ok]]) => ({ k, n, ok, rate: ok / n })).sort((a, b) => a.rate - b.rate || b.n - a.n);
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
  matching: { emoji: '🧩', title: 'My matching', game: 'Match words', noun: 'matching', open: 'mtOpen',
    none: 'this page will show which words you match right away and which you mix up', intro: 'Which words you match right away in <b>🧩 Match words</b>. A word counts as right when you match it without a wrong try first.',
    words: 'Different words matched', right: 'Matched on the first try', first: 'Rounds with no mistakes', none1: 'nothing matched', until: 'match them right', other: 'you matched it with', panel: 'Words matched on the first try in Match words',
    sounds: '', strong: 'Words you’ve matched at least 3 times, and nearly always on the first try, show up here.',
    note: 'A mix-up counts against the word you were matching (the front of the card), and shows what you matched it with.', anyDeck: true },
  sentence: { emoji: '✏️', title: 'My sentences', game: 'Finish the sentence', noun: 'Finish the sentence', open: 'gsSentence',
    none: 'this page will show which missing words you find and which you miss', intro: 'Which missing words you find in <b>✏️ Finish the sentence</b>. Your first pick counts.',
    words: 'Different words asked', right: 'Words found', first: 'Games with no mistakes', none1: 'nothing played', until: 'find them', other: 'you picked', panel: 'Missing words found in Finish the sentence',
    sounds: '', strong: 'Words you’ve been asked at least 3 times, and nearly always found, show up here.', anyDeck: true,
    note: 'Each card counts with the word that was left out of its example sentence.' },
  builder: { emoji: '🧱', title: 'My sentence building', game: 'Sentence Builder', noun: 'Sentence Builder', open: 'gsBuilder',
    none: 'this page will show which words you put in the right place and which trip you up', intro: 'Which words you put in the right place in <b>🧩 Sentence Builder</b>. Your first check of each sentence counts, and a word you got a hint for counts as missed.',
    words: 'Different words placed', right: 'Words in the right place', first: 'Sentences right on the first check', none1: 'nothing built', until: 'place them right', other: 'you put', panel: 'Words placed right in Sentence Builder',
    sounds: '', groups: 'By kind of word', strong: 'Words you’ve placed at least 3 times, and nearly always right, show up here.',
    note: 'A word counts as missed when something else was in its spot at your first check. Sentences you skip don’t count.' },
  numbers: { emoji: '🔢', title: 'My numbers & ABC', game: 'Numbers & ABC', noun: 'numbers and letters', open: 'numGame',
    none: 'this page will show which numbers and letters you know and which you mix up', intro: 'Which numbers and letters you get right in <b>🔢 Numbers &amp; ABC</b>. Your first answer counts.',
    words: 'Different numbers and letters', right: 'Answers right', first: 'Rounds with no mistakes', none1: 'nothing played', until: 'get them right', other: 'you answered', panel: 'Numbers and letters right in Numbers & ABC',
    sounds: '', groups: 'By mode', anyDeck: true, strong: 'Numbers and letters you’ve had at least 3 times, and nearly always right, show up here.',
    note: 'Numbers count the same in every mode: hearing, reading or writing 42 all go to “42”.' },
};
/* the other games keep no stats of their own: their tab is worked out from the saved games (🕘 history), which note every card answered */
const GS_HIST = { quiz: ['📝', 'Quizzes'], quick: ['⚡', 'Quick review'], runner: ['🐘', 'Elephant run'], tower: ['🧱', 'Word Tower'], showdown: ['🎤', 'Word Showdown'], millionaire: ['🥜', 'Peanut Millionaire'], priceparty: ['🏷️', 'Price Party'],
  wordtown: ['🎲', 'Word Town'], spinspell: ['🎡', 'Spin & Spell'], saga: ['🗡️', 'Lexicon Saga'], trails: ['🌿', 'Wordling Trails'] };
for (const [k, [emoji, name]] of Object.entries(GS_HIST)) { const qz = k === 'quiz' || k === 'quick', what = k === 'quiz' ? 'quizzes' : k === 'quick' ? 'quick reviews' : 'games'; SP_TEXT[k] = { emoji, title: name, game: name, noun: name, open: qz ? 'openDeck' : 'games', hist: true, anyDeck: true, sounds: '', quiz: qz,
  none: 'this page will show which words you get right and which you miss', intro: `Which words you get right in <b>${emoji} ${esc(name)}</b>, from all your saved ${what}. ${k === 'quick' ? 'Only your first try at each card counts.' : 'Every answer counts.'}`,
  words: 'Different words asked', right: k === 'quick' ? 'Right on the first try' : 'Answers right', first: `${what.charAt(0).toUpperCase() + what.slice(1)} with no mistakes`, none1: 'nothing played', other: 'you answered', panel: `Answers right in ${name}`,
  strong: 'Words you’ve been asked at least 3 times, and nearly always got right, show up here.',
  note: `Worked out from your saved games (the last ${typeof HISTORY_MAX !== 'undefined' ? HISTORY_MAX : 500} results of all games).${['tower', 'showdown', 'priceparty'].includes(k) ? ' With two players, both players’ answers count.' : k === 'wordtown' ? ' Only your answers count, not the computer’s.' : ''}` }; }
const GS_KIND_OF = { speak: 'speech', listen: 'hearing', match: 'matching', sentence: 'sentence', builder: 'builder', numbers: 'numbers', ...Object.fromEntries(Object.keys(GS_HIST).map(k => [k, k])) };   // game → its word stats
const gsUseQuick = () => S.settings?.gsQuick !== false;   // "Include Quick review" switch on the Stats page (on unless turned off)
const GS_TYPES = () => ['quiz', 'quick', ...(typeof GAMES !== 'undefined' ? Object.keys(GAMES) : [])].filter(t => t !== 'quick' || gsUseQuick());   // the Stats page: quizzes first, then the games
const gsInfo = type => (typeof GAMES !== 'undefined' && GAMES[type]) || { emoji: GS_HIST[type]?.[0] || '🎮', title: GS_HIST[type]?.[1] || type };
/* the stats of one game. Quizzes, Quick review and the games above keep theirs in S.gsHist[kind] (same shape as S.speech):
   filled once from your saved results, then added to after every new one. Clearing them never touches the saved results. */
function gsStoreRaw(kind) {
  if (!GS_HIST[kind]) return S[kind];
  const H = (S.gsHist ||= {});
  if (!H[kind]) { H[kind] = {}; const cards = new Map(S.cards.map(c => [c.id, c])); for (const h of (gsAllHist || S.history || []).filter(h => h.type === kind).reverse()) gsAddResult(H[kind], kind, h, cards); }   // oldest first, so "recent tries" end with the newest
  return H[kind];
}
/* ---------- one deck: the Stats page opened from a deck (or a deck picked at the top) shows only that deck's words ----------
   Words are kept per language, not per deck, so a deck's view takes the words on its cards: by card for most games, by the
   word itself for Say it!, Listen & tap and Sentence Builder. Day-by-day counts can't be split by deck, so its tabs leave out
   the weekly chart and the "first try" and "By mode" parts. Numbers & ABC doesn't use decks. */
let gsAllHist = null;   // the full saved results while a deck's page is drawn
const gsDeck = () => (view.name === 'speakstats' && deckById(view.deckId)) || null;
const GS_WORD_KEYS = new Set(['speech', 'hearing', 'builder']);
let gsDeckMemo = null;
function gsStore(kind) {
  const raw = gsStoreRaw(kind), d = gsDeck(); if (!d || !raw) return raw;
  const lang = kind === 'speech' || kind === 'hearing' || kind === 'builder' ? skLang(d) : skLang(d) || '@other', L = raw[lang];
  if (kind === 'numbers' || !L) return {};
  const memo = `${d.id}|${kind}|${S.cards.length}`; if (gsDeckMemo?.key === memo && gsDeckMemo.src === L && gsDeckMemo.n === Object.keys(L.w || {}).length) return gsDeckMemo.out;
  const keys = gsDeckKeys(d, kind, lang), w = Object.fromEntries(Object.entries(L.w || {}).filter(([k, v]) => keys.has(k) && Array.isArray(v)));
  const words = Object.values(w), last = Math.max(0, ...words.map(x => x[3] || 0));
  const out = words.length ? { [lang]: { w, d: { [dateKey(last || Date.now())]: [words.reduce((a, x) => a + x[1], 0), words.reduce((a, x) => a + x[2], 0), 0, 0] }, m: {} } } : {};
  gsDeckMemo = { key: memo, src: L, n: Object.keys(L.w || {}).length, out };
  return out;
}
function gsDeckKeys(d, kind, lang) {
  const cs = cardsOf(d.id);
  if (!GS_WORD_KEYS.has(kind)) return new Set(cs.map(c => c.id));
  const out = new Set(); for (const c of cs) for (const w of spCardWords(c, lang, '')) { const k = rsKey(sksBare(w), lang); if (k) out.add(k); }
  return out;
}
/* the deck line under the tabs: a picker when Stats was opened from the menu, the deck's name when opened from a deck */
function gsDeckBar() {
  const d = gsDeck(), note = d ? `<p class="muted small" style="margin:6px 0 0">Only <b>${esc(d.name)}</b>: the words on its cards and its saved quizzes and games.</p>` : '';
  if (view.fromDeck && d) return `<div style="margin:0 0 12px">${note}</div>`;
  return `<div style="margin:0 0 12px"><label class="row small" style="gap:8px;width:fit-content"><b>Deck</b><select class="inp" id="gsDeckPick" style="margin:0;width:auto;max-width:60vw">
    <option value="">All decks</option>${S.decks.filter(x => cardsOf(x.id).length).map(x => `<option value="${x.id}" ${d?.id === x.id ? 'selected' : ''}>${esc(x.name)}</option>`).join('')}</select></label>${note}</div>`;
}
document.addEventListener('change', e => { if (e.target.id === 'gsDeckPick') go({ name: 'speakstats', kind: view.kind, deckId: e.target.value || undefined }); });
function gsAddResult(out, kind, h, cards = new Map(S.cards.map(c => [c.id, c]))) {
  {
    const day = dateKey(h.when), langs = new Map();
    for (const it of h.items || []) {
      if (kind === 'wordtown' && (it.cpu ?? it.player > 0)) continue;   // the computer's answers (older games: only player 1, who is you)
      const c = cards.get(it.cardId); if (!c) continue;
      const d = deckById(c.deckId), lang = skLang(d) || '@other', L = (out[lang] ||= { w: {}, d: {} }), ok = !!it.ok;
      const w = String(c.front || it.q || '').trim().split('\n')[0].slice(0, 60); if (!w) continue;
      const old = L.w[c.id] || [w, 0, 0, 0, '', ''], other = ok || it.given == null ? '' : String(it.given).slice(0, 40);
      L.w[c.id] = [w, old[1] + 1, old[2] + (ok ? 1 : 0), h.when, (old[4] + (ok ? '1' : '0')).slice(-SP_RECENT), other || old[5]];
      const t = (L.d[day] ||= [0, 0, 0, 0]); t[0]++; if (ok) t[1]++;
      langs.set(lang, (langs.get(lang) ?? true) && ok);
    }
    for (const [lang, all] of langs) { const t = out[lang].d[day]; t[2]++; if (all) t[3]++; }
  }
}
/* every new quiz, quick review or game result goes into its stats too */
{ const add = addHistory; addHistory = function (entry) {
    const had = !!S.gsHist?.[entry?.type];
    add.apply(this, arguments);
    if (GS_HIST[entry?.type] && had && S.history?.[0]) { gsAddResult(S.gsHist[entry.type], entry.type, S.history[0]); save(); }   // not filled yet: it fills from the saved results the first time it's opened
  }; }
/* 🎯 for those games: a quiz on the words you miss (from the deck that has most of them) */
function gsQuiz(keys) {
  const byDeck = new Map(); for (const id of keys) { const c = S.cards.find(x => x.id === id); if (c && deckById(c.deckId)) (byDeck.get(c.deckId) || byDeck.set(c.deckId, []).get(c.deckId)).push(c.id); }
  if (!byDeck.size) return toast('Those cards were deleted');
  const d0 = deckById(view.deckId), [deckId, ids] = d0 && byDeck.has(d0.id) ? [d0.id, byDeck.get(d0.id)] : [...byDeck.entries()].sort((a, b) => b[1].length - a[1].length)[0];
  if (cardsOf(deckId).length < 2) return toast('Add at least 2 cards to that deck to practice');
  toast(`🎯 A quiz on the words you miss from “${deckById(deckId).name}”`);
  startQuiz(deckId, { ...(typeof QUIZ_DEFAULTS !== 'undefined' ? QUIZ_DEFAULTS : {}), ...(typeof quizPrefs !== 'undefined' ? quizPrefs : {}), count: 'all' }, ids.slice(0, 20));
}
const spKind = () => SP_TEXT[view.kind] ? view.kind : view.kind === 'all' ? 'all' : 'speech';
const spDeck = lang => { const d = deckById(view.deckId); return d && skLang(d) === lang ? d : S.decks.filter(x => skLang(x) === lang).sort((a, b) => cardsOf(b.id).length - cardsOf(a.id).length)[0] || null; };
/* the language shown: the one picked, else the deck's, else the one spoken most */
const spShown = () => { const all = spLangs(spKind()), d = deckById(view.deckId); return all.includes(view.spLang) ? view.spLang : d && all.includes(skLang(d)) ? skLang(d) : all[0]; };
const spWordBtn = (x, place) => `<button type="button" class="sks-w sp-w ${view.spWord === place + x.k ? 'on' : ''}" data-act="spWord" data-k="${esc(place + x.k)}" data-w="${esc(x.w)}" title="Hear this word" dir="auto">${esc(x.w)}</button>`;
const spBar = (lang, w, voice) => `<div class="sks-bar" style="justify-content:flex-start;margin-top:6px"><b dir="auto">${esc(w)}</b>
  <button type="button" class="btn sm" data-act="spHear" data-l="${esc(voice || '')}" data-w="${esc(w)}" data-rate="1">🔊 Hear it</button><button type="button" class="btn sm" data-act="spHear" data-l="${esc(voice || '')}" data-w="${esc(w)}" data-rate="0.55">🐢 Slowly</button>
  <a class="btn sm" href="${esc(sksForvo(w, lang))}" target="_blank" rel="noopener noreferrer" title="Recordings by native speakers on forvo.com">🌐 Real people (Forvo)</a></div>`;
const spRow = (label, n, ok) => { const p = Math.round(ok / n * 100); return `<div class="ret-row"><span>${label}</span><span class="ret-bar"><span style="width:${p}%;background:${scoreColor(p)}"></span></span><span class="small"><b style="color:${scoreColor(p)}">${p}%</b> <span class="muted">(${ok} of ${n})</span></span></div>`; };
views.speakstats = () => {
  if (spKind() === 'all') return gsAllHtml();
  const kind = spKind(), T = SP_TEXT[kind], langs = spLangs(kind), d0 = deckById(view.deckId), lang = spShown();
  const crumbs = d0 && view.fromDeck ? `<div class="crumbs"><a data-act="home">Decks</a> / <a data-act="openDeck" data-id="${d0.id}">${esc(d0.name)}</a> / <a data-act="games" data-id="${d0.id}">Games</a> / <a data-act="${T.open}" data-id="${d0.id}">${esc(T.game)}</a> / ${T.hist ? 'Strengths and weaknesses' : T.title}</div>` : `<div class="crumbs"><a data-act="progress">Progress</a> / ${T.title}</div>`;
  const head = `${crumbs}<h2 style="margin-bottom:4px">📊 ${T.title}</h2>
    ${gsChips(kind)}${gsDeckBar()}`;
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
      <div class="row-between"><h3>${esc(kind === 'numbers' ? NG_LANGS[lang]?.name || retLangName(lang) : retLangName(lang))}</h3>${(d || T.anyDeck) && s.weak.length ? `<button type="button" class="btn primary" data-act="spPractice" data-k="${esc(lang)}">${T.hist ? '🎯 Quiz me on these' : `🎯 Practice my weak words`}</button>` : ''}</div>
      <section class="stats ret-stats" style="margin-top:10px">${tile(s.words.length, T.words)}${tile(acc == null ? '–' : acc + '%', T.right, acc == null ? '' : scoreColor(acc))}${gsDeck() ? '' : tile(first == null ? '–' : first + '%', T.first, first == null ? '' : scoreColor(first))}${tile(s.weak.length, '🎯 Need practice', s.weak.length ? 'var(--again)' : '')}</section>
      ${gsDeck() ? '' : `<div><b>Week by week</b><span class="muted small"> · ${T.right.toLowerCase()}, last ${SP_WEEKS} weeks</span>
        <div class="trend" style="height:70px">${s.weeks.map(([n, ok], i) => { const p = n ? Math.round(ok / n * 100) : 0, ago = SP_WEEKS - 1 - i; return `<div class="bar" title="${ago ? `${ago} week${ago === 1 ? '' : 's'} ago` : 'This week'}: ${n ? `${p}% of ${n} words` : T.none1}" style="height:${n ? Math.max(4, p) : 2}%;background:${n ? scoreColor(p) : 'var(--surface2)'}"></div>`; }).join('')}</div>
        <div class="row-between muted small"><span>${SP_WEEKS} weeks ago</span><span>This week</span></div></div>`}
    </section>
    ${gsKnowHtml(gsKnowWords(s, lang), `<b>You know these</b>: right at least 3 times and nearly always. <b>Getting there</b>: newer words, or ones you sometimes miss. <b>Need practice</b>: the list below.`)}
    <section class="panel" style="margin-top:16px"><h3>🎯 Words to practice</h3>
      ${weak.length ? `<p class="muted small" style="margin:4px 0 8px">From your last ${SP_RECENT} tries at each word. ${T.hist ? 'A word leaves this list once you get it right 3 times in a row. Tap one to hear it, or quiz yourself on them with the button above.' : `These come up more often in ${esc(T.game)} until you ${T.until} 3 times in a row. Tap one to hear it.`}</p>
      <div class="sp-list">${weak.map(x => `<div class="sp-item"><div class="row-between"><span>${spWordBtn(x, 'w:')}${x.heard ? ` <span class="muted small">${T.other} “<span dir="auto">${esc(x.heard)}</span>”</span>` : ''}</span><span class="muted small">missed ${x.r.length - x.right} of ${x.r.length}</span></div>${open('w:', [x])}</div>`).join('')}</div>
      ${s.weak.length > 10 ? `<div style="margin-top:8px"><button type="button" class="btn sm" data-act="spAll">${view.spAll ? 'Show fewer' : `Show more (${more})`}</button></div>` : ''}` : '<p class="muted" style="margin:6px 0 0">Nothing to practice right now 🎉</p>'}</section>
    ${T.groups && s.groups.length ? `<section class="panel" style="margin-top:16px"><h3>🧭 ${T.groups}</h3><div class="ret-rows">${s.groups.map(g => spRow(esc(gsGroupName(kind, g.k)), g.n, g.ok)).join('')}</div>
      <p class="muted small" style="margin:6px 0 0">Your first answers, weakest first.</p></section>` : ''}
    ${!T.sounds ? '' : `<section class="panel" style="margin-top:16px"><h3>🔤 Sounds and spellings</h3>
      <p class="muted small" style="margin:4px 0 8px">${T.sounds}</p>
      ${hard.length ? `<b class="small">Work on these</b><div class="ret-rows">${hard.map((g, i) => sound(g, i, 'h')).join('')}</div>` : ''}
      ${good.length ? `<b class="small" style="display:block;margin-top:${hard.length ? 14 : 0}px">💪 Going well</b><div class="ret-rows">${good.map((g, i) => sound(g, i, 'g')).join('')}</div>` : ''}
      ${hard.length || good.length ? '' : '<p class="muted" style="margin:0">Keep playing and they’ll appear here.</p>'}</section>`}
    <section class="panel" style="margin-top:16px"><h3>💪 Your strongest words</h3>
      ${s.strong.length ? `<p class="sp-strong" style="margin:6px 0 0">${s.strong.slice(0, 30).map(x => spWordBtn(x, 's:')).join(' ')}</p>${open('s:', s.strong)}${s.strong.length > 30 ? `<p class="muted small" style="margin:6px 0 0">…and ${s.strong.length - 30} more</p>` : ''}` : `<p class="muted" style="margin:6px 0 0">${T.strong}</p>`}</section>
    <p class="muted small" style="margin:14px 4px 0">ℹ️ ${T.note}${lang === 'zh' && kind === 'speech' ? ' It can’t tell you about your tones.' : ''}
      ${`<a data-act="spClear" data-k="${esc(lang)}" style="color:var(--again)">Clear my ${esc(retLangName(lang))} ${T.noun} stats${gsDeck() ? ' for this deck' : ''}</a>`}</p>`;
};
/* the tabs on top: every game together, then one per game with word stats */
const gsChips = kind => `<div class="row" style="gap:6px;flex-wrap:wrap;margin:6px 0 10px"><button type="button" class="btn sm ret-chip ${kind === 'all' ? 'on' : ''}" data-act="spKind" data-k="all">📊 Everything</button>${gsByRecent(Object.entries(SP_TEXT).filter(([k, x]) => k === kind || !x.hist || spLangs(k).length)).map(([k, x]) => `<button type="button" class="btn sm ret-chip ${k === kind ? 'on' : ''}" data-act="spKind" data-k="${k}">${x.emoji} ${x.title}</button>`).join('')}</div>`;
/* the tabs go in the order you last used them, the most recent first, on computers and phones (games, quizzes and quick reviews alike); ones never used keep their usual order at the end */
function gsByRecent(list) {
  const last = new Map();
  for (const type of ['quiz', 'quick', ...(typeof GAMES !== 'undefined' ? Object.keys(GAMES) : [])]) {
    const k = GS_KIND_OF[type]; if (!k) continue;
    const t = gsGame(type).last || 0; if (t > (last.get(k) || 0)) last.set(k, t);
  }
  return list.map((x, i) => [x, last.get(x[0]) || 0, i]).sort((a, b) => b[1] - a[1] || a[2] - b[2]).map(x => x[0]);
}
function gsGroupName(kind, k) {
  if (kind === 'numbers') return typeof NG_MODES !== 'undefined' && NG_MODES[k] ? `${NG_MODES[k].icon} ${NG_MODES[k].label}` : k;
  const n = typeof rsTagName === 'function' ? rsTagName(k, '') : k; return n.charAt(0).toUpperCase() + n.slice(1);
}
const gsAgo = t => { if (!t) return 'Not played yet'; const n = Math.round((startOfDay(Date.now()) - startOfDay(t)) / DAY); return n <= 0 ? 'today' : n === 1 ? 'yesterday' : n < 14 ? `${n} days ago` : n < 60 ? `${Math.round(n / 7)} weeks ago` : `${Math.round(n / 30)} months ago`; };
const gsTime = ms => { const m = Math.round(ms / 60000); return m < 1 ? (ms ? '<1 min' : '') : m < 60 ? `${m} min` : `${Math.floor(m / 60)} h ${m % 60 ? `${m % 60} min` : ''}`.trim(); };
/* 🎮 every game in one place: how often, how well, and the words each one shows you need to practice */
function gsGame(type) {
  const hist = (S.history || []).filter(h => h.type === type), kind = GS_KIND_OF[type], out = { type, plays: hist.length, last: Math.max(hist[0]?.when || 0, gsDeck() ? 0 : S.gameLast?.[type] || 0), time: hist.reduce((a, h) => a + (h.timeMs || 0), 0),
    scores: hist.filter(h => Number.isFinite(h.score)).map(h => h.score), right: hist.reduce((a, h) => a + (h.correct || 0), 0), total: hist.reduce((a, h) => a + (h.total || 0), 0), kind, words: 0, weak: 0, wn: 0, wok: 0, tries: 0 };
  if (kind) for (const lang of spLangs(kind)) {
    const st = spStats(lang, kind); if (!st) continue;
    out.words += st.words.length; out.weak += st.weak.length; out.wn += st.n; out.wok += st.ok; out.tries += st.items;
    const lastDay = Object.keys(gsStore(kind)[lang].d || {}).sort().pop(); if (lastDay) out.last = Math.max(out.last, new Date(lastDay + 'T12:00').getTime());
  }
  out.avg = null; out.acc = out.wn ? Math.round(out.wok / out.wn * 100) : null;   // first-try accuracy where words are tracked, else the average score
  out.avg = out.scores.length ? Math.round(out.scores.reduce((a, b) => a + b, 0) / out.scores.length) : null; if (out.acc == null) out.acc = out.avg;
  out.best = out.scores.length ? Math.max(...out.scores) : null;
  return out;
}
/* 🥧 and 📅 for the Stats page. A "game" is a saved result; Numbers & ABC counts its rounds and Sentence Builder each day you built sentences */
const GS_WEEKS = 12;
function gsEvents() {
  const types = new Set(GS_TYPES()), ev = (S.history || []).filter(h => types.has(h.type)).map(h => ({ type: h.type, t: h.when, n: 1 }));
  for (const L of Object.values(gsStore('numbers') || {})) for (const [day, v] of Object.entries(L.d || {})) if (v[2]) ev.push({ type: 'numbers', t: new Date(day + 'T12:00').getTime(), n: v[2] });
  const bDays = new Set(); if (!gsDeck()) for (const L of Object.values(S.builder || {})) for (const [day, v] of Object.entries(L.d || {})) if (v[2]) bDays.add(day);
  for (const day of bDays) ev.push({ type: 'builder', t: new Date(day + 'T12:00').getTime(), n: 1 });
  return ev;
}
/* colors: the 7 most played games get the chart colors (in the Games page order, so a game keeps its color while it stays in the top 7); the rest are "Other" */
function gsSeries(ev) {
  const tot = new Map(); for (const e of ev) tot.set(e.type, (tot.get(e.type) || 0) + e.n);
  const ranked = [...tot].filter(([, n]) => n).sort((a, b) => b[1] - a[1]), order = GS_TYPES();
  const top = (ranked.length > 7 ? ranked.slice(0, 6) : ranked).map(([k]) => k).sort((a, b) => order.indexOf(a) - order.indexOf(b));
  const series = top.map((k, i) => ({ k, name: gsInfo(k).title, emoji: gsInfo(k).emoji, n: tot.get(k), color: `var(--gs-c${i + 1})` }));
  const rest = ranked.filter(([k]) => !top.includes(k)); if (rest.length) series.push({ k: '@other', name: `Other (${rest.length} games)`, emoji: '🎮', n: rest.reduce((a, [, n]) => a + n, 0), color: 'var(--gs-other)', of: new Set(rest.map(([k]) => k)) });
  return series;
}
const gsSerOf = (series, type) => series.find(x => x.k === type) || series.find(x => x.of?.has(type));
/* a ring chart with its legend. slices: [{ name, n, color, icon, k }]: with k, a piece or its line in the legend opens the words behind it */
function gsDonut(slices, center, label, aria) {
  slices = slices.filter(x => x.n); const total = slices.reduce((a, x) => a + x.n, 0); if (!total) return '';
  const R = 46, C = 2 * Math.PI * R, gap = slices.length > 1 ? 2 : 0; let at = 0;
  const arcs = slices.map(x => { const len = x.n / total * C, seg = `<circle class="gs-arc${x.k ? ' go' : ''}${x.on ? ' on' : ''}"${x.k ? ` data-act="gsKnow" data-k="${x.k}"` : ''} r="${R}" cx="60" cy="60" fill="none" stroke="${x.color}" stroke-width="18" stroke-dasharray="${Math.max(0.01, len - gap)} ${C}" stroke-dashoffset="${-at}" transform="rotate(-90 60 60)"><title>${esc(x.name)}: ${x.n} (${Math.round(x.n / total * 100)}%)</title></circle>`; at += len; return seg; }).join('');
  const line = x => `<i style="background:${x.color}"></i><span>${x.icon} ${esc(x.name)}</span><b>${x.n}</b><span class="muted">${Math.round(x.n / total * 100)}%</span>`;
  const legend = slices.map(x => x.k ? `<li class="go"><button type="button" class="gs-leg ${x.on ? 'on' : ''}" data-act="gsKnow" data-k="${x.k}" aria-expanded="${!!x.on}" title="Show these words">${line(x)}<span class="gs-chev" aria-hidden="true">${x.on ? '▴' : '▾'}</span></button></li>` : `<li>${line(x)}</li>`).join('');
  return `<div class="gs-pie"><svg viewBox="0 0 120 120" role="img" aria-label="${esc(aria)}">${arcs}<text x="60" y="58" text-anchor="middle" class="gs-pie-n">${center ?? total}</text><text x="60" y="74" text-anchor="middle" class="gs-pie-l">${esc(typeof uiTr === 'function' && uiTr(label) || label)}</text></svg><ul class="gs-legend">${legend}</ul></div>`;
}
/* ✅ known / 🌱 getting there / 🎯 to practice: from your last tries at each word (the same rules as the lists below it) */
const GS_KNOW = [['know', '✅', 'You know these', 'var(--gs-good)'], ['mid', '🌱', 'Getting there', 'var(--gs-warn)'], ['weak', '🎯', 'Need practice', 'var(--gs-bad)']];
function gsKnowOf(st) {
  const weak = new Set(st.weak.map(x => x.k)), strong = new Set(st.strong.map(x => x.k)), out = new Map();
  for (const x of st.words) out.set(x.k, weak.has(x.k) ? 'weak' : strong.has(x.k) ? 'know' : 'mid');
  return out;
}
/* words: [{ key, lang, w, tr, v }], v = the group of each one. The group picked in the chart is listed under it */
function gsKnowHtml(words, note) {
  if (!words.length) return '';
  const of = k => words.filter(x => x.v === k), open = GS_KNOW.find(([k]) => k === view.gsK && of(k).length), list = open ? of(open[0]).sort((a, b) => open[0] === 'weak' ? 0 : a.w.localeCompare(b.w)) : [], shown = view.gsKAll ? list : list.slice(0, 60);
  const pie = gsDonut(GS_KNOW.map(([k, icon, name, color]) => ({ k, on: open?.[0] === k, n: of(k).length, icon, name, color })), Math.round(of('know').length / words.length * 100) + '%', 'known', 'Words you know and words to practice');
  return `<section class="panel gs-viz" style="margin-top:16px"><h3>🧠 Words you know</h3><p class="muted small" style="margin:2px 0 0">Tap a group to see its words.</p>${pie}
    ${open ? `<div class="gs-group" style="--gs-c:${open[3]}"><div class="row-between"><b>${open[1]} ${open[2]}</b><button type="button" class="btn sm ghost" data-act="gsKnow" data-k="${open[0]}">Close</button></div>
      <p class="sp-strong" style="margin:8px 0 0">${shown.map(x => gsWordBtn(x, 'k:')).join(' ')}</p>${gsWordOpen(shown, 'k:')}
      ${list.length > 60 ? `<button type="button" class="btn sm" style="margin-top:8px" data-act="gsKnowAll">${view.gsKAll ? 'Show fewer' : `Show more (${list.length - 60})`}</button>` : ''}</div>` : ''}
    <p class="muted small" style="margin:8px 0 0">${note}</p></section>`;
}
/* a word in these lists: tap it to hear it and see what it means */
const gsVoice = lang => lang[0] === '@' ? '@' : spDeck(lang)?.frontLang || lang;
const gsLine = t => plainSent(String(t || '')).split('\n')[0].trim();
const gsWordBtn = (x, place) => `<button type="button" class="sks-w sp-w keep-en ${view.spWord === place + x.key ? 'on' : ''}" data-act="gsWord" data-k="${esc(place + x.key)}" data-l="${esc(gsVoice(x.lang))}" data-w="${esc(x.w)}" dir="auto">${esc(x.w)}</button>`;
const gsWordOpen = (list, place) => { const x = list.find(y => place + y.key === view.spWord); return !x ? '' : `${x.tr && place === 'k:' ? `<p class="keep-en" style="margin:8px 0 0"><b dir="auto">${esc(x.w)}</b> = <span dir="auto">${esc(x.tr)}</span></p>` : ''}${spBar(x.lang, x.w, gsVoice(x.lang))}`; };
/* one game's words for the chart on its own page */
function gsKnowWords(st, lang) {
  const cards = new Map(S.cards.map(c => [c.id, c])), v = gsKnowOf(st);
  return [...st.weak, ...st.words.filter(x => v.get(x.k) !== 'weak')].map(x => ({ key: x.k, lang, w: x.w, v: v.get(x.k), tr: gsLine(cards.get(x.k)?.back) }));
}
/* every game together: a word counts once per language, and if any game says it needs practice, it does. Cards forgotten in Study
   count as words to practice too, until they are a week apart again.
   Each word: { key, lang, w, tr, v: 'weak'|'mid'|'know', cards, kinds: the games that say so, miss, tries: in those games, total: every miss so far } */
const GS_RANK = { weak: 2, mid: 1, know: 0 };
function gsWords() {
  const best = new Map(), d0 = gsDeck(), decks = new Map(S.decks.map(d => [d.id, d])), all = d0 ? S.cards.filter(c => c.deckId === d0.id) : S.cards, cards = new Map(all.map(c => [c.id, c]));
  let byWord = null;   // Say it!, Listen & tap and Sentence Builder keep the word itself: this finds its card, so “perro” and “el perro” are one word
  const cardOf = (lang, k) => {
    if (!byWord) { byWord = new Map(); for (const c of all) { const l = skLang(decks.get(c.deckId)); if (!l) continue; const ws = spCardWords(c, l, ''), key = ws.length === 1 && l + '|' + rsKey(sksBare(ws[0]), l); if (key && !byWord.has(key)) byWord.set(key, c); } }
    return byWord.get(lang + '|' + k);
  };
  const add = (lang, card, w, v, kind) => {
    const word = (card && gsLine(card.front)) || w; if (!word) return null;
    const key = lang + '|' + word.toLowerCase(); let e = best.get(key);
    if (!e) best.set(key, e = { key, lang, w: word.slice(0, 60), tr: '', v, cards: [], kinds: [], miss: 0, tries: 0, total: 0 });
    if (GS_RANK[v] > GS_RANK[e.v]) e.v = v;
    if (card && !e.cards.includes(card.id)) { e.cards.push(card.id); e.tr ||= gsLine(card.back); }
    if (v === 'weak' && !e.kinds.includes(kind)) e.kinds.push(kind);
    return e;
  };
  for (const kind of Object.keys(SP_TEXT)) for (const lang of spLangs(kind)) {
    if (kind === 'quick' && !gsUseQuick()) continue;
    const st = spStats(lang, kind); if (!st) continue; const v = gsKnowOf(st);
    for (const x of st.words) {
      const e = add(lang, GS_WORD_KEYS.has(kind) ? cardOf(lang, x.k) : cards.get(x.k), x.w, v.get(x.k), kind); if (!e) continue;
      e.total += x.n - x.ok; if (v.get(x.k) === 'weak') { e.miss += x.r.length - x.right; e.tries += x.r.length; }
    }
  }
  for (const c of all) if (c.lapses > 0 && !c.frozen && (c.state === 'relearning' || c.state === 'review' && c.interval < 7)) { const e = add(skLang(decks.get(c.deckId)) || '@other', c, '', 'weak', 'study'); if (e) e.total += c.lapses; }
  // right 3 times in a row in “Practice these words” takes a word off the list, until it is missed again somewhere
  for (const e of best.values()) { const p = S.gsDone?.[e.key]; if (e.v === 'weak' && p && p[0] >= 3 && e.total <= p[1]) e.v = 'mid'; }
  return [...best.values()].sort((a, b) => b.miss - a.miss || b.kinds.length - a.kinds.length || b.total - a.total || a.w.localeCompare(b.w));
}
/* 🎯 Words to practice: all of them, from everything, with one quiz for the whole list */
const GS_SHOW = 25, GS_PRAC_N = ['10', '20', '50', 'all'];
const gsPracN = () => GS_PRAC_N.includes(S.settings.gsPracN) ? S.settings.gsPracN : '20', gsPracDir = () => ['fb', 'bf', 'mixed'].includes(S.settings.gsPracDir) ? S.settings.gsPracDir : 'fb';
const gsWeakLangs = weak => [...new Set(weak.map(x => x.lang))];
const gsWeakShown = weak => { const ls = gsWeakLangs(weak); return ls.length > 1 && ls.includes(view.gsWLang) ? weak.filter(x => x.lang === view.gsWLang) : weak; };
function gsWeakHtml(words) {
  const shut = !!S.settings.gsWeakShut, weak = words.filter(x => x.v === 'weak'), langs = gsWeakLangs(weak), mine = gsWeakShown(weak), shown = view.gsWAll ? mine : mine.slice(0, GS_SHOW), opt = (v, l, cur) => `<option value="${v}" ${v === cur ? 'selected' : ''}>${l}</option>`;
  const chip = (k, name, n) => `<button type="button" class="btn sm ret-chip ${(mine.length === weak.length ? '' : view.gsWLang) === k ? 'on' : ''}" data-act="gsWLang" data-k="${esc(k)}"><span>${esc(name)}</span> <span>${n}</span></button>`;
  const from = x => x.kinds.map(k => k === 'study' ? '<span>🗂️ Study</span>' : `<span>${SP_TEXT[k].emoji} ${esc(SP_TEXT[k].game)}</span>`).join(' · ');
  return `<section class="panel" id="gsWeak" style="margin-top:16px">${weak.length ? `<button type="button" class="gs-fold" data-act="gsWeakFold" aria-expanded="${!shut}" title="${shut ? 'Show the words' : 'Hide the words'}"><h3>🎯 Words to practice</h3><span class="gs-chev" aria-hidden="true">${shut ? '▾' : '▴'}</span></button>` : '<h3>🎯 Words to practice</h3>'}${savedQuizHtml({ id: '@words' })}
    ${!weak.length ? '<p class="muted" style="margin:6px 0 0">Nothing to practice right now 🎉</p>' : `<p class="muted small" style="margin:4px 0 10px">Every word you keep missing in your quizzes, games and Study, the most missed first. Get a word right 3 times in a row and it leaves the list. Tap one to hear it.</p>
    ${langs.length > 1 ? `<div class="row" style="gap:6px;flex-wrap:wrap;margin-bottom:10px">${chip('', 'All languages', weak.length)}${langs.map(l => chip(l, retLangName(l), weak.filter(x => x.lang === l).length)).join('')}</div>` : ''}
    <div class="row gs-prac"><label class="small">Words <select class="inp" id="gsPracN">${GS_PRAC_N.map(n => opt(n, n === 'all' ? `All (${mine.length})` : n, gsPracN())).join('')}</select></label>
      <label class="small">Ask <select class="inp" id="gsPracDir">${opt('fb', 'Word → meaning', gsPracDir())}${opt('bf', 'Meaning → word', gsPracDir())}${opt('mixed', 'Both', gsPracDir())}</select></label>
      <button type="button" class="btn primary" data-act="gsPracAll">🎯 Practice these words</button></div>
    ${shut ? '' : `<div class="sp-list">${shown.map(x => `<div class="sp-item"><div class="row-between" style="gap:10px;align-items:flex-start"><span style="min-width:0">${gsWordBtn(x, 'a:')}${x.tr ? ` <span class="muted keep-en" dir="auto">${esc(x.tr)}</span>` : ''}<span class="muted small gs-from">${from(x)}</span></span><span class="muted small" style="white-space:nowrap">${x.tries ? `missed ${x.miss} of ${x.tries}` : ''}</span></div>${gsWordOpen([x], 'a:')}</div>`).join('')}</div>
    ${mine.length > GS_SHOW ? `<div style="margin-top:10px"><button type="button" class="btn sm" data-act="gsWAll">${view.gsWAll ? 'Show fewer' : `Show all ${mine.length} words`}</button></div>` : ''}`}`}</section>`;
}
/* one quiz on words from any of your decks. A word with no card (from Say it!, Numbers & ABC…) is played, and you pick the word you heard */
function gsPractice(list, all) {
  const prefs = { ...QUIZ_DEFAULTS, dir: gsPracDir(), count: 'all', pics: 'show', reveal: 'now' }, cards = new Map(S.cards.map(c => [c.id, c])), byDeck = new Map(), qs = [];
  for (const x of list) {
    const c = x.cards.map(id => cards.get(id)).find(c => c && deckById(c.deckId) && String(c.front || '').trim() && String(c.back || '').trim());
    if (c) { (byDeck.get(c.deckId) || byDeck.set(c.deckId, new Map()).get(c.deckId)).set(c.id, x.key); continue; }
    if (x.lang[0] === '@' || x.cards.length) continue;
    const num = /^\d+$/.test(x.w), others = num ? [1, -1, 10, -10, 2, 100].map(n => String(+x.w + n)).filter(n => +n >= 0) : all.filter(y => y.lang === x.lang && y.key !== x.key && !/\d/.test(y.w) && (y.w.length < 2) === (x.w.length < 2)).map(y => y.w);
    const options = makeOptions(x.w, others), l = gsVoice(x.lang); if (options.length > 1) qs.push({ cardId: null, wk: x.key, hear: true, mode: 'listen', prompt: x.w, promptHtml: esc(x.w), answer: x.w, promptLang: l, answerLang: l, notes: '', options, result: null, given: null });
  }
  for (const [deckId, ids] of byDeck) {
    buildQuiz(deckId, prefs, [...ids.keys()]);
    for (const q of quiz.questions) {
      if (q.options?.length < 4) q.options = makeOptions(q.answer, S.cards.filter(c => c.id !== q.cardId).flatMap(c => { const d = deckById(c.deckId); return [d?.frontLang === q.answerLang && c.front, d?.backLang === q.answerLang && c.back]; }).filter(Boolean));   // a very small deck: wrong answers from your other decks
      qs.push({ ...q, deckId, wk: ids.get(q.cardId) });
    }
  }
  quiz = null; if (!qs.length) return toast('No cards to quiz');
  quiz = { deckId: null, words: true, prefs, questions: shuffle(qs), i: 0, start: Date.now(), deadline: 0, autoAt: 0 };
  go({ name: 'quiz' }); speakQuiz();
}
/* after that quiz: how many times in a row each word was right (and how many misses it had by then: a new one puts it back) */
{ const rec = recordQuiz; recordQuiz = function () {
    rec.apply(this, arguments); if (!quiz?.words) return;
    const now = new Map(gsWords().map(x => [x.key, x.total])), done = (S.gsDone ||= {});
    for (const q of quiz.questions) { const p = done[q.wk], n = now.get(q.wk) || 0; if (q.result === 'bad') delete done[q.wk]; else done[q.wk] = [(p && n <= p[1] ? p[0] : 0) + 1, n]; }
    save();
  }; }
Object.assign(actions, {
  gsKnow: el => { view.gsK = view.gsK === el.dataset.k ? null : el.dataset.k; view.gsKAll = false; view.spWord = null; render(); },
  gsKnowAll: () => { view.gsKAll = !view.gsKAll; render(); },
  gsWord: el => { view.spWord = view.spWord === el.dataset.k ? null : el.dataset.k; render(); if (view.spWord) spSay(el.dataset.w, 1, el.dataset.l); },
  gsWAll: () => { view.gsWAll = !view.gsWAll; render(); },
  gsWLang: el => { view.gsWLang = el.dataset.k; view.gsWAll = false; render(); },
  gsWeakFold: () => { S.settings.gsWeakShut = !S.settings.gsWeakShut; save(); render(); },   // the heading: only the words close, the practice button stays
  gsToWeak: () => { if (S.settings.gsWeakShut) { S.settings.gsWeakShut = false; save(); render(); } document.getElementById('gsWeak')?.scrollIntoView({ behavior: 'smooth', block: 'start' }); },
  gsPracAll: () => { const all = gsWords(), list = gsWeakShown(all.filter(x => x.v === 'weak')); gsPractice(gsPracN() === 'all' ? list : list.slice(0, +gsPracN()), all); },
});
document.addEventListener('change', e => { if (e.target.id === 'gsPracN') S.settings.gsPracN = e.target.value; else if (e.target.id === 'gsPracDir') S.settings.gsPracDir = e.target.value; else return; save(); });
function gsChartsHtml() {
  const ev = gsEvents(); if (!ev.length) return '';
  const series = gsSeries(ev), total = series.reduce((a, x) => a + x.n, 0);
  const pie = gsDonut(series.map(x => ({ n: x.n, icon: x.emoji, name: x.name, color: x.color })), total, 'played', 'Share of games played');
  // 📅 games per week, stacked by game, the last 12 weeks
  const start = startOfDay(Date.now()) - (GS_WEEKS * 7 - 1) * DAY, weeks = Array.from({ length: GS_WEEKS }, () => new Map());
  for (const e of ev) { if (e.t < start) continue; const w = weeks[Math.min(GS_WEEKS - 1, Math.floor((e.t - start) / (7 * DAY)))], s2 = gsSerOf(series, e.type); if (s2) w.set(s2.k, (w.get(s2.k) || 0) + e.n); }
  const sums = weeks.map(w => [...w.values()].reduce((a, b) => a + b, 0)), max = Math.max(1, ...sums), inRange = sums.reduce((a, b) => a + b, 0);
  const wkName = i => { const t = start + i * 7 * DAY; return `Week of ${new Date(t).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}`; };
  const cols = weeks.map((w, i) => `<div class="gs-col" title="${wkName(i)}: ${sums[i]} played"><div class="gs-stack" style="height:${sums[i] / max * 100}%">${series.filter(x => w.get(x.k)).map(x => `<span style="flex:${w.get(x.k)};background:${x.color}" title="${wkName(i)} · ${esc(x.name)}: ${w.get(x.k)}"></span>`).join('')}</div></div>`).join('');
  const table = `<details class="gs-table"><summary class="muted small">Show as a table</summary><table><thead><tr><th>Week</th>${series.map(x => `<th>${x.emoji}</th>`).join('')}<th>All</th></tr></thead><tbody>${weeks.map((w, i) => sums[i] ? `<tr><td>${wkName(i)}</td>${series.map(x => `<td>${w.get(x.k) || ''}</td>`).join('')}<td><b>${sums[i]}</b></td></tr>` : '').join('')}</tbody></table></details>`;
  return `<div class="gs-viz gs-charts">
    <section class="panel"><h3>🥧 What you play</h3>${pie}</section>
    <section class="panel"><h3>📅 Week by week</h3><p class="muted small" style="margin:2px 0 8px">Quizzes and games each week, the last ${GS_WEEKS} weeks${inRange ? '' : ' (none in that time)'}.</p>
      <div class="gs-time"><span class="gs-max muted small">${max}</span><div class="gs-cols">${cols}</div></div>
      <div class="row-between muted small"><span>${GS_WEEKS} weeks ago</span><span>This week</span></div>${inRange ? table : ''}</section>
    <p class="muted small" style="grid-column:1/-1;margin:0 4px">Numbers &amp; ABC counts each round, and Sentence Builder each day you built sentences. Hover or press a piece to see its number.</p></div>`;
}
function gsAllHtml() {
  const d0 = deckById(view.deckId), types = GS_TYPES();
  const all = types.map(gsGame), played = all.filter(g => g.plays || g.tries || g.last).sort((a, b) => b.last - a.last), never = all.filter(g => !played.includes(g));
  const plays = gsEvents().reduce((a, e) => a + e.n, 0),   /* counted the same way as the pie */ time = all.reduce((a, g) => a + g.time, 0), words = gsWords(), weak = words.filter(x => x.v === 'weak').length;
  const scores = all.flatMap(g => g.scores), acc = scores.length ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : null;
  const tile = (v, label, c) => `<div class="stat"><div class="n" style="${c ? `color:${c}` : ''}">${v}</div><div class="l">${label}</div></div>`;
  const crumbs = d0 && view.fromDeck ? `<div class="crumbs"><a data-act="home">Decks</a> / <a data-act="openDeck" data-id="${d0.id}">${esc(d0.name)}</a> / Stats</div>` : `<div class="crumbs"><a data-act="progress">Progress</a> / Stats</div>`;
  const row = g => {
    const G = gsInfo(g.type), T = g.kind && SP_TEXT[g.kind], unit = g.type === 'builder' ? 'sentence' : g.type === 'numbers' ? 'round' : 'game', many = g.type === 'quiz' ? 'quiz' : g.type === 'quick' ? 'review' : 'game';
    const count = g.plays ? `${g.plays} ${many}${g.plays === 1 ? '' : many === 'quiz' ? 'zes' : 's'}` : g.tries ? `${g.tries} ${unit}${g.tries === 1 ? '' : 's'}` : 'Opened';
    const bits = [count, g.last ? `last ${gsAgo(g.last)}` : '', g.time ? gsTime(g.time) + ' played' : ''].filter(Boolean).join(' · ');
    const spark = g.scores.length > 1 ? `<div class="trend gs-spark" title="Your last ${Math.min(12, g.scores.length)} scores, oldest first">${g.scores.slice(0, 12).reverse().map(x => `<div class="bar" style="height:${Math.max(4, x)}%;background:${scoreColor(x)}"></div>`).join('')}</div>` : '';
    return `<div class="gs-game"><div class="row-between" style="gap:8px;align-items:flex-start"><div><b>${G.emoji} ${esc(G.title)}</b><div class="muted small">${bits}</div></div>
        ${g.acc == null ? '' : `<div class="gs-acc" style="color:${scoreColor(g.acc)}" title="${g.wn ? 'Right on the first try' : 'Average score'}">${g.acc}%</div>`}</div>
      ${g.avg != null ? `<div class="muted small">Average score ${g.avg}% · best ${g.best}%</div>` : ''}${spark}
      ${T && g.words ? `<div class="row-between small" style="gap:8px;margin-top:4px"><span class="muted">${g.words} word${g.words === 1 ? '' : 's'} tracked${g.weak ? ` · <b style="color:var(--again)">🎯 ${g.weak} to practice</b>` : ' · nothing to practice 🎉'}</span>
        <button type="button" class="btn sm" data-act="spKind" data-k="${g.kind}">${T.emoji} Strengths and weaknesses →</button></div>` : ''}</div>`;
  };
  return `${crumbs}<h2 style="margin-bottom:4px">📊 Stats</h2>${gsChips('all')}${gsDeckBar()}
    <p class="muted" style="margin:0 0 14px">Your quizzes, quick reviews and games, the newest first. Each one keeps track of which words you get right and which you keep missing.</p>
    <label class="row small" style="gap:8px;margin:0 0 12px;cursor:pointer;width:fit-content"><input type="checkbox" data-act="gsQuickTog" ${gsUseQuick() ? 'checked' : ''}> Include ⚡ Quick review in these totals and charts</label>
    <section class="stats ret-stats">${tile(plays, 'Quizzes and games')}${tile(time ? gsTime(time) : '–', 'Time spent')}${tile(acc == null ? '–' : acc + '%', 'Average score', acc == null ? '' : scoreColor(acc))}${weak ? `<button type="button" class="stat gs-tile" data-act="gsToWeak" title="Show these words"><div class="n" style="color:var(--again)">${weak}</div><div class="l">🎯 Words to practice</div></button>` : tile(0, '🎯 Words to practice')}</section>
    ${gsChartsHtml()}
    ${gsWeakHtml(words)}
    ${gsKnowHtml(words, 'Every word your quizzes and games keep track of, counted once. <b>You know these</b>: right at least 3 times and nearly always. <b>Need practice</b>: missed often, until you get it right 3 times in a row. A word that needs practice anywhere counts as needing practice.')}
    ${played.length ? `<section class="panel gs-list" style="margin-top:16px">${played.map(row).join('')}</section>` : '<div class="panel" style="margin-top:16px"><p class="muted" style="margin:0">Nothing yet. Take a quiz or play a game from one of your decks!</p></div>'}
    ${never.length ? `<p class="muted small" style="margin:12px 4px 0">Not played yet: ${never.map(g => `${gsInfo(g.type).emoji} ${esc(gsInfo(g.type).title)}`).join(' · ')}</p>` : ''}`;
}
{ const v = views.speakstats; views.speakstats = function () {
    const d = gsDeck(); if (!d) return v.apply(this, arguments);
    gsAllHist = S.history || []; S.history = gsAllHist.filter(h => h.deckId === d.id);
    try { return v.apply(this, arguments); } finally { S.history = gsAllHist; gsAllHist = null; }
  }; }
{ const st = document.createElement('style');
  st.textContent = `.gs-list{display:grid;gap:0;padding-top:4px;padding-bottom:4px}.gs-game{padding:12px 0;border-top:1px solid var(--border)}.gs-game:first-child{border-top:0}
    .gs-acc{font-size:22px;font-weight:800;line-height:1}
    .gs-viz{--gs-good:#0aac23;--gs-warn:#fbb315;--gs-bad:#dc3c3d;--gs-c1:#257de0;--gs-c2:#f47230;--gs-c3:#00b894;--gs-c4:#f2a600;--gs-c5:#ee7fac;--gs-c6:#008a17;--gs-c7:#6a4ce2;--gs-other:#a3a3a3}
    :root[data-theme="dark"] .gs-viz{--gs-c1:#338ced;--gs-c2:#e76624;--gs-c3:#00a888;--gs-c4:#d28e05;--gs-c5:#e24d8b;--gs-c6:#0aac23;--gs-c7:#9887ef;--gs-other:#6e6e6e}
    .gs-charts{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.4fr);gap:16px;margin-top:16px}.gs-charts>.panel{margin:0}
    @media (max-width:760px){.gs-charts{grid-template-columns:minmax(0,1fr)}}
    .gs-pie{display:flex;gap:16px;align-items:center;flex-wrap:wrap;margin-top:8px}.gs-pie svg{width:150px;height:150px;flex:none}
    .gs-arc{transition:stroke-width .15s;cursor:default}.gs-arc:hover,.gs-arc.on{stroke-width:22px}.gs-arc.go{cursor:pointer}
    button.gs-tile{font:inherit;color:inherit;cursor:pointer}button.gs-tile:hover{border-color:var(--accent)}
    .gs-legend li.go{display:block}.gs-leg{display:grid;grid-template-columns:12px 1fr auto 38px 14px;gap:8px;align-items:center;width:100%;font:inherit;color:inherit;text-align:left;background:none;border:1px solid transparent;border-radius:10px;padding:7px 8px;cursor:pointer}
    .gs-leg:hover,.gs-leg.on{background:var(--surface2)}.gs-leg.on{border-color:var(--border)}.gs-leg>span.muted{text-align:right}.gs-chev{color:var(--muted);font-size:12px}
    #gsWeak{scroll-margin-top:76px}.gs-fold{display:flex;justify-content:space-between;align-items:center;gap:10px;width:calc(100% + 16px);margin:-8px;padding:8px;border:0;border-radius:10px;background:none;font:inherit;color:inherit;text-align:left;cursor:pointer}.gs-fold:hover{background:var(--surface2)}.gs-fold h3{margin:0}.gs-fold .gs-chev{font-size:16px}.gs-group{margin-top:12px;padding:12px;border-radius:12px;border:1px solid var(--border);border-left:4px solid var(--gs-c)}
    .gs-prac{gap:10px;flex-wrap:wrap;margin-bottom:8px;align-items:center}.gs-prac label{display:flex;gap:6px;align-items:center}.gs-prac .inp{margin:0;width:auto}
    @media (max-width:520px){.gs-prac label{flex:1 1 0;min-width:0;flex-direction:column;align-items:stretch;gap:3px}.gs-prac label+label{flex-grow:2}.gs-prac .inp{width:100%}.gs-prac .btn{width:100%}}.gs-from{display:block;margin:2px 5px 0}
    .gs-pie-n{font-size:22px;font-weight:800;fill:var(--text)}.gs-pie-l{font-size:10px;fill:var(--muted)}
    .gs-legend{list-style:none;margin:0;padding:0;display:grid;gap:5px;flex:1;min-width:170px;font-size:14px}
    .gs-legend li{display:grid;grid-template-columns:12px 1fr auto 38px;gap:8px;align-items:center}.gs-legend i{width:12px;height:12px;border-radius:3px}.gs-legend li>span:last-child{text-align:right}
    .gs-time{position:relative;padding-left:22px}.gs-max{position:absolute;left:0;top:-4px}
    .gs-cols{height:130px;display:flex;align-items:flex-end;gap:4px;border-bottom:1px solid var(--border);background:linear-gradient(var(--border),var(--border)) 0 0/100% 1px no-repeat}
    .gs-col{flex:1;height:100%;display:flex;align-items:flex-end}.gs-col:hover{background:color-mix(in srgb,var(--text) 6%,transparent);border-radius:4px 4px 0 0}
    .gs-stack{width:100%;max-width:28px;margin:0 auto;display:flex;flex-direction:column-reverse;gap:2px;border-radius:4px 4px 0 0;overflow:hidden}.gs-stack>span{display:block;min-height:3px}
    .gs-table{margin-top:8px}.gs-table table{border-collapse:collapse;font-size:13px;margin-top:6px;width:100%}.gs-table th,.gs-table td{padding:3px 6px;text-align:right;border-bottom:1px solid var(--border)}.gs-table th:first-child,.gs-table td:first-child{text-align:left}.gs-spark{height:34px;margin-top:6px;max-width:260px;justify-content:flex-start}.gs-spark .bar{flex:0 0 14px;max-width:14px}`;
  document.head.appendChild(st); }
/* on the Progress page */
function spPanel() {
  const all = `<section class="panel" style="margin-top:16px"><div class="row-between"><h3>📊 Stats</h3><button type="button" class="btn sm" data-act="statsOpen" ${view.name === 'progress' && deckById(view.deckId) ? `data-id="${view.deckId}" data-from="${view.fromDeck ? 1 : 0}"` : ''}>Open Stats →</button></div><p class="muted small" style="margin:6px 0 0">Your quizzes, quick reviews and games: how often, how well, and the words to practice.</p></section>`;
  if (view.subj && !['lang', '@all'].includes(view.subj)) return all;
  return all + Object.keys(SP_TEXT).filter(k => !SP_TEXT[k].hist).map(spPanelOf).join('');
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
  const kind = spKind(), d = spDeck(lang), s = spStats(lang, kind);
  if (SP_TEXT[kind]?.hist && s?.weak.length) return gsQuiz(s.weak.slice(0, 60).map(x => x.k));
  if (kind === 'matching' && s?.weak.length) return mtPractice(lang, s.weak.slice(0, 60).map(x => x.k));
  if (kind === 'sentence' && s?.weak.length) return snPractice(s.weak.slice(0, 30).map(x => x.k));
  if (kind === 'builder' && s?.weak.length) return rsPractice(lang, s.weak.slice(0, 30).map(x => x.k));
  if (kind === 'numbers' && s?.weak.length) return ngPractice(lang, s.weak.slice(0, 30).map(x => x.k));
  if (!d || !s?.weak.length) return toast('Nothing to practice right now 🎉');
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
const spSay = (w, rate, voice) => { const k = spShown(), l = voice || spDeck(k)?.frontLang || k; if (!l.startsWith('@')) speak(w, l, rate); };   // '@other': decks with no language
Object.assign(actions, {
  spOpen: el => go({ name: 'speakstats', kind: el.dataset.kind, deckId: el.dataset.id || undefined, fromDeck: !!el.dataset.id }),
  gsSentence: el => { const d = deckById(el.dataset.id); d ? startGame('sentence', d.id) : go({ name: 'home' }); },
  gsBuilder: el => { const d = deckById(el.dataset.id); d ? startSentenceBuilder(d.id) : go({ name: 'home' }); },
  statsOpen: el => go({ name: 'speakstats', kind: 'all', deckId: el?.dataset?.id || undefined, fromDeck: el?.dataset?.from === '1' }),
  deckStats: el => go({ name: 'speakstats', kind: 'all', deckId: el.dataset.id, fromDeck: true }),
  gsQuickTog: el => { S.settings.gsQuick = el.checked; save(); render(); },
  spKind: el => { view.kind = el.dataset.k; view.spWord = null; view.spAll = false; render(); },
  spSayIt: el => startSpeak(el.dataset.id),
  spLang: el => { view.spLang = el.dataset.k; view.spWord = null; view.spAll = false; render(); },
  spWord: el => { view.spWord = view.spWord === el.dataset.k ? null : el.dataset.k; render(); if (view.spWord) spSay(el.dataset.w); },
  spHear: el => spSay(el.dataset.w, +el.dataset.rate || 1, el.dataset.l),
  spAll: () => { view.spAll = !view.spAll; render(); },
  spPractice: el => spPractice(el.dataset.k),
  spClear: el => {
    const kind = spKind(), box = gsStoreRaw(kind), k = el.dataset.k, old = box?.[k], d = gsDeck(); if (!old) return;
    if (d) { const keys = gsDeckKeys(d, kind, k), w = { ...old.w }; for (const key of keys) delete w[key]; box[k] = { ...old, w }; }   // a deck's page: only that deck's words go
    else delete box[k];
    save(); render();
    const undo = () => { gsStoreRaw(kind)[k] = old; save(); render(); toast('Stats restored'); };
    if (typeof undoToast === 'function') undoToast(`Cleared your ${retLangName(k)} ${SP_TEXT[kind].noun} stats`, undo); else toast('Cleared');
  },
});
{ const st = document.createElement('style');
  st.textContent = `.sp-list{display:grid;gap:2px}.sp-item{padding:6px 0;border-bottom:1px solid var(--border)}.sp-item:last-child{border-bottom:0}.sp-item .sp-w{font-weight:700;font-size:17px}.sp-w{padding:2px 5px}
    .sp-ex{margin:-2px 0 8px}.sp-strong .sp-w{background:var(--surface2);padding:4px 10px;margin:0 2px 6px 0;border-radius:99px}.sp-strong .sp-w.on{background:var(--accent-soft)}`;
  document.head.appendChild(st); }
