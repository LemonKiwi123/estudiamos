/* Gets the iPhone app ready to build: copies the web app into build/www, sets the version and makes the app icon.
   Run before XcodeGen:  node "iOS app/prepare.js"     (the icon needs a Mac; elsewhere that step is skipped) */
'use strict';
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const IOS = __dirname, APP = path.join(IOS, '..', 'StudyCards'), OUT = path.join(IOS, 'build'), WWW = path.join(OUT, 'www');
const walk = d => fs.readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]);
const version = JSON.parse(fs.readFileSync(path.join(APP, 'version.json'), 'utf8')).version;

// the same files the Android app gets: the list in sw.js, plus lib
fs.rmSync(OUT, { recursive: true, force: true });
const list = JSON.parse(fs.readFileSync(path.join(APP, 'sw.js'), 'utf8').match(/const FILES = (\[[\s\S]*?\]);/)[1].replace(/'/g, '"')).filter(f => f !== './');
const missing = list.filter(f => !fs.existsSync(path.join(APP, f)));
if (missing.length) { console.error('Listed in sw.js but not found: ' + missing.join(', ')); process.exit(1); }
for (const f of new Set([...list, ...walk(path.join(APP, 'lib')).map(f => path.relative(APP, f).split(path.sep).join('/'))])) {
  const to = path.join(WWW, f); fs.mkdirSync(path.dirname(to), { recursive: true }); fs.copyFileSync(path.join(APP, f), to);
}
// Creative Commons data can't have copy protection, so it isn't put inside the App Store's file: the app downloads it (iphone.js)
for (const f of fs.readdirSync(path.join(WWW, 'data'))) if (/^(real-|zh-words)/.test(f)) fs.rmSync(path.join(WWW, 'data', f));
const zh = JSON.parse(fs.readFileSync(path.join(APP, 'data', 'zh-words.json'), 'utf8'));
const empty = (file, start, end, want) => {
  const p = path.join(WWW, file), s = fs.readFileSync(p, 'utf8'), a = s.indexOf(start) + start.length, b = s.indexOf(end, a);
  if (a < start.length || s.slice(a, b).replace(/\r/g, '') !== want) { console.error(`${file} and data/zh-words.json don't have the same words (${start}): update zh-words.json`); process.exit(1); }
  fs.writeFileSync(p, s.slice(0, a) + s.slice(b));
};
empty('zh-pinyin.js', 'ZH_PY_CHAR = new Map("', '"', zh.char);
empty('zh-pinyin.js', 'ZH_PY_WORD = new Map("', '"', zh.word);
empty('zh-pinyin.js', 'ZH_VOCAB_LIST = "', '"', zh.vocab);
empty('rsdict-zh.js', 'RS_DICT_SRC.zh = `', '`', zh.dict);
fs.writeFileSync(path.join(OUT, 'version.xcconfig'), `MARKETING_VERSION = ${version}\nCURRENT_PROJECT_VERSION = ${process.env.GITHUB_RUN_NUMBER || 1}\n`);
console.log(`Estudiamos ${version}: ${walk(WWW).length} app files`);

// Apple wants one 1024 x 1024 icon with no see-through parts (a trip through JPEG removes them)
if (process.platform === 'darwin') {
  const set = path.join(IOS, 'Resources', 'Assets.xcassets', 'AppIcon.appiconset'), jpg = path.join(OUT, 'icon.jpg');
  execFileSync('sips', ['-z', '1024', '1024', '-s', 'format', 'jpeg', '-s', 'formatOptions', '100', path.join(APP, 'icon-mask-512.png'), '--out', jpg]);
  execFileSync('sips', ['-s', 'format', 'png', jpg, '--out', path.join(set, 'icon-1024.png')]);
}
