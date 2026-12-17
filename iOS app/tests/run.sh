#!/bin/bash
# Starts the built app on a simulated iPhone, runs checks.js inside it and takes screenshots into results/.
# Run from the project's top folder, after the build.
set -eu
ID=com.lemonkiwi.estudiamos
mkdir -p results
PHONE=$(xcrun simctl list devices available -j | python3 -c '
import json, sys
found = [d for system, list in json.load(sys.stdin)["devices"].items() if "iOS" in system for d in list if d["name"].startswith("iPhone")]
print(found[-1]["name"], file=sys.stderr)
print(found[-1]["udid"])')
xcrun simctl boot "$PHONE"
xcrun simctl bootstatus "$PHONE" -b
xcrun simctl install "$PHONE" "iOS app/build/dd/Build/Products/Debug-iphonesimulator/Estudiamos.app"
DOCS="$(xcrun simctl get_app_container "$PHONE" $ID data)/Documents"

# run <script> <seconds>: starts the app fresh and waits for the script's answer (Documents/test.json)
run() {
  xcrun simctl terminate "$PHONE" $ID 2>/dev/null || true
  rm -f "$DOCS/test.json"
  SIMCTL_CHILD_EST_JS="$1" xcrun simctl launch "$PHONE" $ID
  for _ in $(seq "$2"); do [ -f "$DOCS/test.json" ] && return 0; sleep 1; done
  echo "No answer from the app after $2 seconds"
}
# shot <name> <script>: opens a page and takes a picture of it, in the Professional look
shot() {
  run "const wait = ms => new Promise(r => setTimeout(r, ms)), shut = () => document.querySelectorAll('dialog[open]').forEach(d => d.close());
    for (let i = 0; i < 80 && (document.documentElement.classList.contains('booting') || !window.currentProfileId); i++) await wait(250);
    S.settings.tourDone = S.settings.tour2 = true; save(); currentProfile().look = 'pro'; saveProfiles(); applyLook(); render();
    await wait(2500); shut(); $2; await wait(1500); shut(); await wait(1000); shut(); return { view: view.name };" 40
  sleep 2
  xcrun simctl io "$PHONE" screenshot "results/$1.png"
  echo "$1: $(tr -d '\n' < "$DOCS/test.json" || true)"
}

xcrun simctl launch "$PHONE" $ID
sleep 12
xcrun simctl io "$PHONE" screenshot results/0-first-start.png
sleep 20
xcrun simctl io "$PHONE" screenshot results/0-first-start-later.png      # GitHub's Macs can be slow
run "$(cat 'iOS app/tests/checks.js')" 240
cp "$DOCS/test.json" results/checks.json
cat results/checks.json

# ---- syncing with a PC: a real Estudiamos server runs on this Mac, at its network address (not localhost, which would count as "this PC")
IP=$(ipconfig getifaddr en0 || ipconfig getifaddr en1 || true)
export ESTUDIAR_PORT=5199 ESTUDIAR_DATA="$PWD/results/pcdata" ESTUDIAR_SHORTCUTS="$PWD/results/lnk"
mkdir -p "$ESTUDIAR_DATA" "$ESTUDIAR_SHORTCUTS"
node StudyCards/server.js > results/pc-server.log 2>&1 &
SERVER=$!
for _ in $(seq 60); do curl -sf http://localhost:5199/api/ping > /dev/null && break; sleep 1; done      # GitHub's Macs can be slow
curl -sf http://localhost:5199/api/ping > /dev/null || { echo "The test server didn't start:"; cat results/pc-server.log; }
code() {
  local answer; answer=$(curl -s -X POST -H 'Content-Type: application/json' -d '{}' http://localhost:5199/api/pair/code) || true
  echo "$answer" | python3 -c 'import json, sys; print(json.load(sys.stdin)["code"])' || echo "No pairing code. The server said: $answer" >&2
}
part() { run "$2" 180; [ -f "$DOCS/test.json" ] || xcrun simctl io "$PHONE" screenshot "results/pc-$1-stuck.png" || true; cp "$DOCS/test.json" "results/pc-$1.json" || echo '{"error":"no answer"}' > "results/pc-$1.json"; echo "pc $1: $(tr -d '\n' < "results/pc-$1.json")"; }
READY="const wait = ms => new Promise(r => setTimeout(r, ms)), until = async f => { for (let i = 0; i < 120; i++) { if (await f()) return true; await wait(250); } return false; };
  await until(() => !document.documentElement.classList.contains('booting') && window.currentProfileId && window.idbReady);"
echo "server at $IP, $(curl -s "http://$IP:5199/api/ping")"
# 1: connect with a code, like after scanning the QR code
part 1-connect "$READY const a = syncPcAddress('http://$IP:5199/#pair=$(code)'); await syncAppLink(a.base, a.code, 'Test iPhone'); return { base: SYNC.base, linked: !!SYNC.meta.token };"
# 2: started again, it sends its cards and a picture
part 2-send "$READY const ok = await until(() => SYNC.status === 'ok'); S.decks[0].name = 'Renamed on the iPhone'; save(); await syncNow();
  const c = document.createElement('canvas'); c.width = c.height = 40; c.getContext('2d').fillRect(0, 0, 20, 40); const pic = await putMedia(await new Promise(r => c.toBlob(r)));
  S.cards[0].frontHtml = '<img data-mid=\"' + pic + '\" alt=\"\">'; save(); await until(() => !SYNC.inflight); await syncNow(); await until(() => !SYNC.minflight); await syncMediaNow(); return { ok, status: SYNC.status, deck: S.decks[0].id, cards: S.cards.length, pic, pics: Object.keys((await syncGetJson('/api/media')).index).length };"
# 3: changed on the PC, seen on the iPhone
python3 - <<'PY' || true
import json, time, urllib.request
def ask(body): return json.load(urllib.request.urlopen(urllib.request.Request('http://localhost:5199/api/sync', json.dumps(body).encode(), {'Content-Type': 'application/json'})))
now = int(time.time() * 1000)
records = ask({'since': 0, 'now': now, 'changes': []})['records']
key = next(k for k, r in records.items() if r.get('v') == 'Renamed on the iPhone')
print('the PC has', len(records), 'records'); ask({'since': 0, 'now': now, 'changes': [{'k': key, 'v': 'Renamed on the PC', 'ts': now}]})
PY
part 3-receive "$READY const ok = await until(() => S.decks.some(d => d.name === 'Renamed on the PC')); return { ok, name: S.decks[0].name, status: SYNC.status, ms: Math.round(performance.now()) };"
# 4: a new iPhone gets everything from the PC
xcrun simctl uninstall "$PHONE" $ID
xcrun simctl install "$PHONE" "iOS app/build/dd/Build/Products/Debug-iphonesimulator/Estudiamos.app"
DOCS="$(xcrun simctl get_app_container "$PHONE" $ID data)/Documents"
part 4-new-connect "$READY const a = syncPcAddress('$IP:5199'); await syncAppLink(a.base, '$(code)', 'New iPhone'); return { linked: !!SYNC.meta.token };"
part 5-new-copy "$READY const ok = await until(() => SYNC.status === 'ok' && mediaURL.size > 0); return { ok, name: S.decks[0].name, cards: S.cards.length, profiles: profiles.list.length, pics: mediaURL.size };"
# 6: with the PC off, the app still opens and works
kill $SERVER
part 6-pc-off "const t = performance.now(); $READY const ms = Math.round(performance.now() - t); const ok = await until(() => SYNC.status === 'offline'); return { ok, ms, name: S.decks[0].name };"
rm -rf "$ESTUDIAR_DATA" "$ESTUDIAR_SHORTCUTS"
python3 - <<'PY'
import json
def part(n):
    try: return json.load(open(f'results/pc-{n}.json'))
    except Exception: return {}
a, b, c, d, e, f = (part(n) for n in ['1-connect', '2-send', '3-receive', '4-new-connect', '5-new-copy', '6-pc-off'])
say = lambda good, info: 'ok' if good else 'FAILED: ' + json.dumps(info)
pc = {
    'pc: connect with a code': say(a.get('linked'), a), 'pc: send cards and a picture': say(b.get('ok') and b.get('status') == 'ok' and b.get('pics') == 1, b),
    'pc: receive a change': say(c.get('ok'), c), 'pc: a new iPhone gets a copy': say(d.get('linked') and e.get('ok') and e.get('name') == 'Renamed on the PC' and e.get('cards') == b.get('cards') and e.get('profiles') == 1, [d, e]),
    'pc: works with the PC off': say(f.get('ok') and f.get('name') == 'Renamed on the PC', f)}
checks = json.load(open('results/checks.json')); checks.update(pc)
checks['passed'] = bool(checks.get('passed')) and all(v == 'ok' for v in pc.values())
json.dump(checks, open('results/checks.json', 'w'), indent=2, ensure_ascii=False)
print(json.dumps(pc, indent=2, ensure_ascii=False))
PY
xcrun simctl uninstall "$PHONE" $ID      # the pictures below start from a clean, unconnected app
xcrun simctl install "$PHONE" "iOS app/build/dd/Build/Products/Debug-iphonesimulator/Estudiamos.app"
DOCS="$(xcrun simctl get_app_container "$PHONE" $ID data)/Documents"

shot 1-today "go({ name: 'home' })"
shot 2-deck "go({ name: 'deck', deckId: S.decks[0].id })"
shot 3-study "startStudy(S.decks[0].id)"
shot 4-quiz "go({ name: 'quizSetup', deckId: S.decks[0].id })"
shot 5-games "go({ name: 'games', deckId: S.decks[0].id })"
shot 6-stats "go({ name: 'speakstats', kind: 'all' })"
shot 7-settings "go({ name: 'settings' })"
run "const wait = ms => new Promise(r => setTimeout(r, ms)); await wait(5000); document.querySelectorAll('dialog[open]').forEach(d => d.close()); go({ name: 'settings' }); await wait(500); UL.full = true; syncAppConnect(); await wait(800); return { ok: true };" 40
sleep 1
xcrun simctl io "$PHONE" screenshot results/7-connect-pc.png
shot 7-unlock "unlockShow('decks')"
shot 8-credits "go({ name: 'credits' })"
xcrun simctl ui "$PHONE" appearance dark
shot 9-today-dark "go({ name: 'home' })"
