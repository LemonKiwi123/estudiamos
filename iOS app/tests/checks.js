// Runs inside the app on the simulated iPhone (see .github/workflows/ios.yml). Each line is one thing Estudiamos relies on.
const wait = ms => new Promise(r => setTimeout(r, ms)), out = {};
const check = async (name, fn, limit = 20000) => {
  try { out[name] = await Promise.race([fn(), wait(limit).then(() => { throw new Error('took too long'); })]); }
  catch (e) { out[name] = 'FAILED: ' + (e && e.message || e); }
  if (out[name] === false || out[name] == null) out[name] = 'FAILED: not there';
};
await wait(3000);
const need = ['startup', 'saving', 'sentences file', 'chinese words', 'free limits', 'store', 'text scanner', 'anki engine', 'say it bridge', 'sound', 'read aloud'];
await check('startup', async () => typeof S === 'object' && S.decks.length > 0 && `${S.decks.length} deck, ${S.cards.length} cards, version ${APP_VERSION}`);
await check('opens in', async () => { const n = performance.getEntriesByType('navigation')[0]; return n ? Math.round(n.domContentLoadedEventEnd) + ' ms' : 'not measured'; });
await check('saving', async () => { await kvPut('iosCheck', 'ok'); return (await kvGet('iosCheck')) === 'ok' && 'ok'; });
await check('sentences file', async () => (await (await fetch('data/real-es.json')).json()).items.length);
await check('chinese words', async () => { await zhFill(); return zhFilled && zhPinyin('你好'); });
await check('free limits', async () => gameLocked('saga') && !gameLocked('match') && deckSpace() <= 3 && 'ok');
await check('store', async () => { const r = await ulAsk('status'); return r.full === false && `not bought, price: ${r.price || 'none yet'}`; });
await check('text scanner', async () => {
  const c = document.createElement('canvas'); c.width = 500; c.height = 140;
  const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, 500, 140); g.fillStyle = '#000'; g.font = '64px Helvetica'; g.fillText('Hello world', 40, 90);
  const w = await ocrWorker('eng'), text = (await w.recognize(c)).data.text.trim();
  if (!/hello/i.test(text)) throw new Error('read: ' + text);
  return text;
}, 60000);
await check('anki engine', async () => { const { blob, count } = await buildAnkiPackage(S.decks, true); return count > 0 && `${count} cards, ${blob.size} bytes`; }, 60000);
await check('say it bridge', async () => skSupport().how);
await check('sound', async () => !!(window.AudioContext || window.webkitAudioContext) && 'ok');
await check('read aloud', async () => 'speechSynthesis' in window && `${speechSynthesis.getVoices().length} voices`);
await check('phone layout', async () => String(phoneUI()));
await check('secure address', async () => String(isSecureContext));
await check('microphone', async () => String(!!navigator.mediaDevices?.getUserMedia));
await check('sideways overflow', async () => `${document.documentElement.scrollWidth - innerWidth} px`);
out.passed = need.every(k => !String(out[k]).startsWith('FAILED'));
return out;
