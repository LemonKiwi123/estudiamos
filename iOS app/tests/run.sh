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
    currentProfile().look = 'pro'; saveProfiles(); applyLook(); render();
    await wait(2500); shut(); $2; await wait(1500); shut(); await wait(1000); shut(); return { view: view.name };" 40
  sleep 2
  xcrun simctl io "$PHONE" screenshot "results/$1.png"
  echo "$1: $(tr -d '\n' < "$DOCS/test.json" || true)"
}

xcrun simctl launch "$PHONE" $ID
sleep 12
xcrun simctl io "$PHONE" screenshot results/0-first-start.png
run "$(cat 'iOS app/tests/checks.js')" 240
cp "$DOCS/test.json" results/checks.json
cat results/checks.json

shot 1-today "go({ name: 'home' })"
shot 2-deck "go({ name: 'deck', deckId: S.decks[0].id })"
shot 3-study "startStudy(S.decks[0].id)"
shot 4-quiz "go({ name: 'quizSetup', deckId: S.decks[0].id })"
shot 5-games "go({ name: 'games', deckId: S.decks[0].id })"
shot 6-stats "go({ name: 'speakstats', kind: 'all' })"
shot 7-settings "go({ name: 'settings' })"
shot 8-credits "go({ name: 'credits' })"
xcrun simctl ui "$PHONE" appearance dark
shot 9-today-dark "go({ name: 'home' })"
