/* ================= Lexicon Saga part 14: 🆘 I'm stuck =================
   Like Wordling Trails: a choice in the main menu that gets you out of glitches.
   - 🧱 I can't move: the controls are reset; if you are really boxed in (or inside a wall), you move to the nearest open spot.
   - 🚪 Take me back outside: inside a building, cave, well or tent, go back out the door.
   - 🏘️ Go back to the last town: always works. A ship you were sailing waits where you left it.
   Loading a save where the hero stands inside a wall also moves them to an open spot. */

const SG_STUCK_DIRS = [[1, 0], [-1, 0], [0, 1], [0, -1]];
const sgOpenAround = (map, x, y) => SG_STUCK_DIRS.filter(([dx, dy]) => sgCanWalk(map, x + dx, y + dy)).length;

/* the nearest spot you can stand on with at least two ways out (not a door, warp or stairs) */
function sgNearestOpen(map, fx, fy, walk = (x, y) => sgCanWalk(map, x, y)) {
  const m = SG_MAPS[map]; if (!m) return null;
  const H = m.rows.length, W = m.rows[0].length; let best = null, bd = 1e9;
  for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) {
    if (x === fx && y === fy) continue;
    const k = x + ',' + y, t = m.rows[y][x];
    if (!walk(x, y) || m.warps?.[k] || m.doors?.[k] || t === '<' || t === '>') continue;
    if (SG_STUCK_DIRS.filter(([dx, dy]) => walk(x + dx, y + dy)).length < 2) continue;
    const d = Math.abs(x - fx) + Math.abs(y - fy) + Math.hypot(x - fx, y - fy) / 100;   // closest first, straight lines win ties
    if (d < bd) { bd = d; best = { x, y }; }
  }
  return best;
}

function sgUnjam() { if (!sg) return; sg.moving = null; sg.held = null; sg.turnHold = 0; sg.trail = []; }

function sgStuckMove() {
  const s = sgS(); sgUnjam(); sg.ui = null; sgBox();
  if (sgOpenAround(s.map, s.x, s.y) > 0) return sgSay('🆘 Your controls were reset. You can walk from here now.');
  const spot = sgNearestOpen(s.map, s.x, s.y);
  if (!spot) return sgStuckTown();
  Object.assign(s, spot); sgSaveNow(true);
  sgSay('🆘 You squeeze out to the nearest open spot.');
}
function sgStuckOutside() {
  const s = sgS(), m = SG_MAPS[s.map], e = m?.exitTo; sgUnjam(); sg.ui = null; sgBox();
  if (!e || !SG_MAPS[e.map]) return sgStuckTown();
  sgWarp(e.map, e.x, e.y, e.dir || 'down');
  sgSay('🆘 You step back outside.');
}
function sgStuckTown() {
  const s = sgS(); sgUnjam(); sg.ui = null; sgBox();
  if (s.boat) { s.shipMap = s.map; s.shipAt = s.x + ',' + s.y; }   // the ship waits where you left it
  const town = SG_MAPS[s.home]?.town ? s.home : 'town', tm = SG_MAPS[town];
  Object.assign(s, { boat: false, fly: false });
  let spot = tm.home && sgCanWalk(town, tm.home.x, tm.home.y) ? tm.home : null;
  if (!spot) spot = sgNearestOpen(town, Math.floor(tm.rows[0].length / 2), Math.floor(tm.rows.length / 2)) || { x: 9, y: 9 };
  sgWarp(town, spot.x, spot.y, 'down');
  sgSay('🆘 You head back to town.');
}
function sgStuckMenu() {
  const s = sgS(), m = SG_MAPS[s.map];
  sgMenu('🆘 I’m stuck · what’s wrong?', [
    { label: '🧱 I can’t move, or I’m stuck in a wall', sub: 'Move to the nearest open spot.', fn: () => sgStuckMove() },
    ...(m?.inside && m.exitTo ? [{ label: '🚪 Take me back outside', sub: 'Go back out the way you came in.', fn: () => sgStuckOutside() }] : []),
    { label: '🏘️ Go back to the last town', sub: 'Walk into the last town you visited. Your ship waits where you left it.', fn: () => sgStuckTown() },
  ], () => sgMainMenu());
}
{ const before = sgMainMenuMore; sgMainMenuMore = () => [...before(), { label: '🆘 I’m stuck', sub: 'Get out of a glitch: an open spot, outside, or back to town.', fn: () => sgStuckMenu() }]; }

/* loading a save where the hero stands inside a wall: move to an open spot (checks the map's tiles only) */
function sgFix14(s) {
  const m = SG_MAPS[s.map]; if (!m || s.fly) return;
  const tile = (x, y) => (m.rows[y] || '')[x];
  const ok = (x, y) => { const t = tile(x, y); return SG_WALK.has(t) || (t === 'W' && !!s.flags?.ship) || !!m.doors?.[x + ',' + y] || !!m.warps?.[x + ',' + y]; };
  if (ok(s.x, s.y)) return;
  const spot = sgNearestOpen(s.map, s.x, s.y, (x, y) => SG_WALK.has(tile(x, y)));
  if (spot) { Object.assign(s, spot, { boat: false }); s.unstuckNote = 1; }
}
{ const before = typeof sgFixMore === 'function' ? sgFixMore : null; sgFixMore = s => { before?.(s); sgFix14(s); }; }

/* ---------- the new lines in every game language (🆘 I’m stuck itself is already in each book, from Wordling Trails) ---------- */
const GT14_EN = ['🆘 I’m stuck · what’s wrong?', '🧱 I can’t move, or I’m stuck in a wall', 'Move to the nearest open spot.', '🚪 Take me back outside', 'Go back out the way you came in.',
  '🏘️ Go back to the last town', 'Walk into the last town you visited. Your ship waits where you left it.', 'Get out of a glitch: an open spot, outside, or back to town.',
  '🆘 You squeeze out to the nearest open spot.', '🆘 You step back outside.', '🆘 You head back to town.', '🆘 Your controls were reset. You can walk from here now.'];
const GT14 = {
  es: ['🆘 Estoy atascado · ¿qué pasa?', '🧱 No me puedo mover o estoy dentro de una pared', 'Ve al sitio libre más cercano.', '🚪 Sácame afuera', 'Sal por donde entraste.',
    '🏘️ Volver al último pueblo', 'Entra en el último pueblo que visitaste. Tu barco te espera donde lo dejaste.', 'Sal de un fallo: un sitio libre, afuera o de vuelta al pueblo.',
    '🆘 Te escurres hasta el sitio libre más cercano.', '🆘 Vuelves a salir.', '🆘 Vuelves al pueblo.', '🆘 Se reiniciaron los controles. Ya puedes caminar desde aquí.'],
  fr: ['🆘 Je suis coincé · que se passe-t-il ?', '🧱 Je ne peux pas bouger, ou je suis dans un mur', 'Va à l’endroit libre le plus proche.', '🚪 Ramène-moi dehors', 'Ressors par où tu es entré.',
    '🏘️ Retourner au dernier village', 'Entre dans le dernier village visité. Ton bateau t’attend là où tu l’as laissé.', 'Sors d’un bug : un endroit libre, dehors ou retour au village.',
    '🆘 Tu te faufiles jusqu’à l’endroit libre le plus proche.', '🆘 Tu ressors.', '🆘 Tu rentres au village.', '🆘 Les commandes ont été remises à zéro. Tu peux marcher d’ici maintenant.'],
  ja: ['🆘 うごけない・どうしたの？', '🧱 うごけない、またはかべの中にいる', 'いちばん近いあいている場所へうつる。', '🚪 外にもどる', '入ってきたところから外へ出る。',
    '🏘️ さいごの町にもどる', 'さいごに行った町に入る。船はおいた場所でまっている。', 'バグからぬけ出す：あいている場所、外、または町へ。',
    '🆘 いちばん近いあいている場所へぬけ出した。', '🆘 外にもどった。', '🆘 町にもどった。', '🆘 そうさをリセットした。ここから歩けるよ。'],
  it: ['🆘 Sono bloccato · cosa succede?', '🧱 Non riesco a muovermi, o sono dentro un muro', 'Vai al punto libero più vicino.', '🚪 Riportami fuori', 'Esci da dove sei entrato.',
    '🏘️ Torna all’ultimo paese', 'Entra nell’ultimo paese che hai visitato. La tua nave ti aspetta dove l’hai lasciata.', 'Esci da un errore: un punto libero, fuori o di nuovo in paese.',
    '🆘 Sgusci fino al punto libero più vicino.', '🆘 Torni fuori.', '🆘 Torni in paese.', '🆘 I comandi sono stati azzerati. Ora puoi camminare da qui.'],
  pt: ['🆘 Estou preso · o que houve?', '🧱 Não consigo me mexer, ou estou dentro de uma parede', 'Vá para o lugar livre mais perto.', '🚪 Me leve para fora', 'Saia por onde você entrou.',
    '🏘️ Voltar à última vila', 'Entre na última vila que você visitou. Seu barco espera onde você o deixou.', 'Saia de um erro: um lugar livre, lá fora ou de volta à vila.',
    '🆘 Você se espreme até o lugar livre mais perto.', '🆘 Você volta para fora.', '🆘 Você volta para a vila.', '🆘 Os controles foram reiniciados. Agora você pode andar daqui.'],
  ro: ['🆘 Am rămas blocat · ce s-a întâmplat?', '🧱 Nu mă pot mișca sau sunt într-un zid', 'Mergi la cel mai apropiat loc liber.', '🚪 Du-mă înapoi afară', 'Ieși pe unde ai intrat.',
    '🏘️ Înapoi în ultimul oraș', 'Intră în ultimul oraș vizitat. Corabia te așteaptă unde ai lăsat-o.', 'Scapă de o eroare: un loc liber, afară sau înapoi în oraș.',
    '🆘 Te strecori până la cel mai apropiat loc liber.', '🆘 Ieși din nou afară.', '🆘 Te întorci în oraș.', '🆘 Comenzile au fost resetate. Acum poți merge de aici.'],
  la: ['🆘 Haereo · quid accidit?', '🧱 Movere non possum, aut in muro haereo', 'Ad proximum locum liberum i.', '🚪 Me foras reduc', 'Exi qua intravisti.',
    '🏘️ Ad ultimum oppidum redi', 'In ultimum oppidum quod visitavisti intra. Navis te exspectat ubi eam reliquisti.', 'Ex errore exi: locus liber, foris, aut in oppidum.',
    '🆘 Ad proximum locum liberum te expedis.', '🆘 Foras redis.', '🆘 In oppidum redis.', '🆘 Imperia renovata sunt. Nunc hinc ambulare potes.'],
  gl: ['🆘 Estou atrapado · que pasa?', '🧱 Non me podo mover, ou estou dentro dunha parede', 'Vai ao sitio libre máis próximo.', '🚪 Lévame fóra', 'Sae por onde entraches.',
    '🏘️ Volver á última vila', 'Entra na última vila que visitaches. O teu barco agarda onde o deixaches.', 'Sae dun erro: un sitio libre, fóra ou de volta á vila.',
    '🆘 Escápaste ao sitio libre máis próximo.', '🆘 Volves saír fóra.', '🆘 Volves á vila.', '🆘 Os controis reiniciáronse. Xa podes camiñar desde aquí.'],
  de: ['🆘 Ich stecke fest · was ist los?', '🧱 Ich kann mich nicht bewegen oder stecke in einer Wand', 'Geh zum nächsten freien Platz.', '🚪 Bring mich nach draußen', 'Geh dort hinaus, wo du hereingekommen bist.',
    '🏘️ Zurück in die letzte Stadt', 'Geh in die letzte Stadt, die du besucht hast. Dein Schiff wartet, wo du es gelassen hast.', 'Raus aus einem Fehler: freier Platz, nach draußen oder zurück in die Stadt.',
    '🆘 Du zwängst dich zum nächsten freien Platz.', '🆘 Du gehst wieder nach draußen.', '🆘 Du gehst zurück in die Stadt.', '🆘 Die Steuerung wurde zurückgesetzt. Jetzt kannst du von hier aus laufen.'],
  eo: ['🆘 Mi estas blokita · kio okazas?', '🧱 Mi ne povas moviĝi, aŭ mi estas en muro', 'Iru al la plej proksima libera loko.', '🚪 Reportu min eksteren', 'Eliru tra kie vi eniris.',
    '🏘️ Reiri al la lasta urbo', 'Eniru la lastan urbon, kiun vi vizitis. Via ŝipo atendas, kie vi lasis ĝin.', 'Eliru el eraro: libera loko, ekstere aŭ reen al urbo.',
    '🆘 Vi elŝteliĝas al la plej proksima libera loko.', '🆘 Vi reiras eksteren.', '🆘 Vi reiras al la urbo.', '🆘 La regiloj estis rekomencigitaj. Nun vi povas marŝi de ĉi tie.'],
  ca: ['🆘 Estic encallat · què passa?', '🧱 No em puc moure, o soc dins d’una paret', 'Ves al lloc lliure més proper.', '🚪 Porta’m a fora', 'Surt per on has entrat.',
    '🏘️ Tornar a l’últim poble', 'Entra a l’últim poble que has visitat. El teu vaixell t’espera on el vas deixar.', 'Surt d’un error: un lloc lliure, a fora o de tornada al poble.',
    '🆘 T’esmunyes fins al lloc lliure més proper.', '🆘 Tornes a sortir.', '🆘 Tornes al poble.', '🆘 Els controls s’han reiniciat. Ja pots caminar des d’aquí.'],
  ko: ['🆘 갇혔어요 · 무슨 일이에요?', '🧱 움직일 수 없거나 벽 안에 있어요', '가장 가까운 빈 곳으로 가요.', '🚪 밖으로 데려가 주세요', '들어온 곳으로 다시 나가요.',
    '🏘️ 마지막 마을로 돌아가기', '마지막으로 간 마을로 들어가요. 배는 두고 온 곳에서 기다려요.', '버그에서 빠져나와요: 빈 곳, 밖, 또는 마을로.',
    '🆘 가장 가까운 빈 곳으로 빠져나왔어요.', '🆘 다시 밖으로 나왔어요.', '🆘 마을로 돌아왔어요.', '🆘 조작을 초기화했어요. 이제 여기서 걸을 수 있어요.'],
  zh: ['🆘 我卡住了 · 怎么了？', '🧱 我动不了，或者卡在墙里了', '去最近的空地。', '🚪 带我出去', '从进来的地方出去。',
    '🏘️ 回到上一个城镇', '走进你最后去过的城镇。你的船在你留下的地方等你。', '摆脱故障：空地、外面，或回城镇。',
    '🆘 你挤到了最近的空地。', '🆘 你回到了外面。', '🆘 你回到了城镇。', '🆘 操作已重置。现在你可以从这里走了。'],
  nl: ['🆘 Ik zit vast · wat is er?', '🧱 Ik kan niet bewegen, of ik zit in een muur', 'Ga naar de dichtstbijzijnde vrije plek.', '🚪 Breng me naar buiten', 'Ga naar buiten waar je binnenkwam.',
    '🏘️ Terug naar het laatste dorp', 'Loop het laatste dorp binnen dat je bezocht. Je schip wacht waar je het liet.', 'Uit een fout: een vrije plek, buiten of terug naar het dorp.',
    '🆘 Je wurmt je naar de dichtstbijzijnde vrije plek.', '🆘 Je gaat weer naar buiten.', '🆘 Je gaat terug naar het dorp.', '🆘 De besturing is gereset. Nu kun je hiervandaan lopen.'],
  sv: ['🆘 Jag sitter fast · vad är fel?', '🧱 Jag kan inte röra mig, eller jag sitter i en vägg', 'Gå till närmaste lediga plats.', '🚪 Ta mig ut', 'Gå ut där du kom in.',
    '🏘️ Tillbaka till den senaste staden', 'Gå in i den senaste staden du besökte. Ditt skepp väntar där du lämnade det.', 'Ut ur ett fel: en ledig plats, ut eller tillbaka till staden.',
    '🆘 Du tränger dig ut till närmaste lediga plats.', '🆘 Du går ut igen.', '🆘 Du går tillbaka till staden.', '🆘 Kontrollerna har återställts. Nu kan du gå härifrån.'],
  nb: ['🆘 Jeg sitter fast · hva er galt?', '🧱 Jeg kan ikke bevege meg, eller jeg sitter i en vegg', 'Gå til nærmeste ledige plass.', '🚪 Ta meg ut', 'Gå ut der du kom inn.',
    '🏘️ Tilbake til den siste byen', 'Gå inn i den siste byen du besøkte. Skipet ditt venter der du forlot det.', 'Ut av en feil: en ledig plass, ut eller tilbake til byen.',
    '🆘 Du presser deg ut til nærmeste ledige plass.', '🆘 Du går ut igjen.', '🆘 Du går tilbake til byen.', '🆘 Kontrollene er nullstilt. Nå kan du gå herfra.'],
  da: ['🆘 Jeg sidder fast · hvad er der galt?', '🧱 Jeg kan ikke bevæge mig, eller jeg sidder i en væg', 'Gå til det nærmeste ledige sted.', '🚪 Tag mig udenfor', 'Gå ud, hvor du kom ind.',
    '🏘️ Tilbage til den sidste by', 'Gå ind i den sidste by, du besøgte. Dit skib venter, hvor du forlod det.', 'Ud af en fejl: et ledigt sted, udenfor eller tilbage til byen.',
    '🆘 Du maser dig ud til det nærmeste ledige sted.', '🆘 Du går udenfor igen.', '🆘 Du går tilbage til byen.', '🆘 Styringen er nulstillet. Nu kan du gå herfra.'],
  id: ['🆘 Aku terjebak · ada apa?', '🧱 Aku tidak bisa bergerak, atau aku di dalam dinding', 'Pindah ke tempat kosong terdekat.', '🚪 Bawa aku keluar', 'Keluar lewat jalan masukmu.',
    '🏘️ Kembali ke kota terakhir', 'Masuk ke kota terakhir yang kamu kunjungi. Kapalmu menunggu di tempat kamu meninggalkannya.', 'Keluar dari gangguan: tempat kosong, keluar, atau kembali ke kota.',
    '🆘 Kamu menyelinap ke tempat kosong terdekat.', '🆘 Kamu keluar lagi.', '🆘 Kamu kembali ke kota.', '🆘 Kontrol sudah diatur ulang. Sekarang kamu bisa berjalan dari sini.'],
  tr: ['🆘 Sıkıştım · ne oldu?', '🧱 Hareket edemiyorum ya da bir duvarın içindeyim', 'En yakın boş yere git.', '🚪 Beni dışarı çıkar', 'Girdiğin yerden geri çık.',
    '🏘️ Son kasabaya dön', 'Son ziyaret ettiğin kasabaya gir. Gemin onu bıraktığın yerde bekliyor.', 'Bir hatadan kurtul: boş bir yer, dışarısı ya da kasaba.',
    '🆘 En yakın boş yere sıyrılıp çıktın.', '🆘 Tekrar dışarı çıktın.', '🆘 Kasabaya döndün.', '🆘 Kontroller sıfırlandı. Artık buradan yürüyebilirsin.'],
  ru: ['🆘 Я застрял · что случилось?', '🧱 Я не могу двигаться или застрял в стене', 'Перейти на ближайшее свободное место.', '🚪 Выведи меня наружу', 'Выйти там, где ты вошёл.',
    '🏘️ Вернуться в последний город', 'Войти в последний город, где ты был. Твой корабль ждёт там, где ты его оставил.', 'Выбраться из сбоя: свободное место, наружу или в город.',
    '🆘 Ты протискиваешься на ближайшее свободное место.', '🆘 Ты снова выходишь наружу.', '🆘 Ты возвращаешься в город.', '🆘 Управление сброшено. Теперь отсюда можно идти.'],
  uk: ['🆘 Я застряг · що сталося?', '🧱 Я не можу рухатися або застряг у стіні', 'Перейти на найближче вільне місце.', '🚪 Виведи мене назовні', 'Вийти там, де ти увійшов.',
    '🏘️ Повернутися до останнього міста', 'Увійти до останнього міста, де ти був. Твій корабель чекає там, де ти його залишив.', 'Вибратися зі збою: вільне місце, назовні або до міста.',
    '🆘 Ти протискуєшся на найближче вільне місце.', '🆘 Ти знову виходиш назовні.', '🆘 Ти повертаєшся до міста.', '🆘 Керування скинуто. Тепер звідси можна йти.'],
  he: ['🆘 נתקעתי · מה קרה?', '🧱 אני לא יכול לזוז, או שנתקעתי בקיר', 'לעבור לנקודה הפנויה הקרובה.', '🚪 להוציא אותי החוצה', 'לצאת בדרך שבה נכנסתם.',
    '🏘️ לחזור לעיר האחרונה', 'להיכנס לעיר האחרונה שביקרתם בה. הספינה מחכה איפה שהשארתם אותה.', 'לצאת מתקלה: נקודה פנויה, החוצה, או חזרה לעיר.',
    '🆘 אתם נדחקים החוצה אל הנקודה הפנויה הקרובה.', '🆘 אתם יוצאים בחזרה החוצה.', '🆘 אתם חוזרים לעיר.', '🆘 המקשים אופסו. אפשר ללכת מכאן עכשיו.'],
  ar: ['🆘 أنا عالق · ما المشكلة؟', '🧱 لا أستطيع الحركة، أو أنا عالق في جدار', 'انتقل إلى أقرب مكان مفتوح.', '🚪 أخرجني إلى الخارج', 'اخرج من حيث دخلت.',
    '🏘️ عد إلى آخر بلدة', 'ادخل آخر بلدة زرتها. سفينتك تنتظر حيث تركتها.', 'اخرج من الخلل: مكان مفتوح، أو الخارج، أو العودة إلى البلدة.',
    '🆘 تنسلّ إلى أقرب مكان مفتوح.', '🆘 تخرج من جديد.', '🆘 تعود إلى البلدة.', '🆘 أُعيدت أزرار التحكم إلى الأصل. تستطيع أن تمشي من هنا الآن.'],
};
// Applied after every script has loaded: some language books (gametr-de.js and later) are defined after this file and replace the whole book.
function gt14Apply() { if (typeof GT_BOOKS !== 'undefined') for (const [l, tr] of Object.entries(GT14)) {
  const B = GT_BOOKS[l]; if (!B || tr.length !== GT14_EN.length) continue;
  B.lines ||= {}; GT14_EN.forEach((en, i) => { B.lines[en] = tr[i]; }); B.ready = false;
} }
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', gt14Apply); else gt14Apply();
