#!/usr/bin/env bash
# EUA-A10p: refaz as seis capturas de loja em inglês (docs/store/assets/en-US/), 1242x2688.
#
#   bash scripts/qa/eua-a10p-capturas-de-loja.sh
#
# Rode de novo depois da troca do nome nos EUA (D2): as telas leem `appName` do catálogo.
# Usa o roteiro radiant-app/.maestro/eua-a9/loja.yaml, gerado por scripts/qa/eua-a9-flows.mjs.
# Precisa do binário Debug já instalado no simulador (dev client) e sobe o Metro sozinho, se não houver um:
# sem modo dev (sem LogBox nem o link Developer Console) e com as variáveis do perfil production do eas.json.
# RADIANT_KEEP_SIM=1 deixa o simulador ligado ao fim (ligar de novo custa minutos numa máquina carregada).
# shortcut: o Metro é reaproveitado se a porta 8081 já responder, sem conferir as variáveis dele; para a ficha final, deixe o script subir o próprio.
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/../.." && pwd)"
UDID="${RADIANT_STORE_UDID:-C9E7C090-533D-4CA7-9E75-6260F72619B6}" # "Radiant Loja 65", iPhone 11 Pro Max
OUT="$ROOT/docs/store/assets/en-US"
NODE20="$HOME/.nvm/versions/node/v20.20.2/bin"
STAGE="$(mktemp -d)"
METRO_PID=""

cleanup() {
  [ -n "$METRO_PID" ] && kill "$METRO_PID" 2>/dev/null || true
  [ -n "${RADIANT_KEEP_SIM:-}" ] || xcrun simctl shutdown "$UDID" 2>/dev/null || true
  rm -rf "$STAGE"
}
trap cleanup EXIT

PATH="$NODE20:$PATH" node "$ROOT/scripts/qa/eua-a9-flows.mjs" --check

xcrun simctl boot "$UDID" 2>/dev/null || true
xcrun simctl bootstatus "$UDID" >/dev/null
# A ficha en-US pede o aparelho em inglês dos EUA (relógio "9:41", não "09:41"). Trocar o idioma exige religar o simulador, então o script só confere.
[ "$(xcrun simctl spawn "$UDID" defaults read -g AppleLocale)" = "en_US" ] || { echo "ponha o simulador em en-US: xcrun simctl spawn $UDID defaults write -g AppleLanguages -array en-US; xcrun simctl spawn $UDID defaults write -g AppleLocale en_US; e religue-o"; exit 1; }
xcrun simctl status_bar "$UDID" override --time "9:41" --batteryState discharging --batteryLevel 100 --cellularBars 4 --wifiBars 3 --operatorName ""
xcrun simctl get_app_container "$UDID" com.ascendcreative.radiant >/dev/null 2>&1 || { echo "instale o binário Debug no simulador $UDID antes (xcrun simctl install)"; exit 1; }

if ! curl -s localhost:8081/status | grep -q running; then
  (
    cd "$ROOT/radiant-app"
    export PATH="$NODE20:$PATH" EXPO_NO_TYPESCRIPT_SETUP=1 EXPO_NO_METRO_LAZY=1 EXPO_NO_DOTENV=1 CI=1 EXPO_PUBLIC_API_BASE_URL=""
    # As variáveis EXPO_PUBLIC_* do perfil production, lidas do eas.json para não haver duas listas.
    eval "$(node -e 'for (const [k, v] of Object.entries(require("./eas.json").build.production.env)) if (k.startsWith("EXPO_PUBLIC_")) console.log(`export ${k}=${JSON.stringify(v)}`)')"
    exec npx expo start --dev-client --no-dev --port 8081
  ) >"$STAGE/metro.log" 2>&1 &
  METRO_PID=$!
  for _ in $(seq 60); do curl -s localhost:8081/status | grep -q running && break; sleep 2; done
fi

cd "$ROOT/radiant-app"
touch "$STAGE/marker"
# O driver do Maestro demora a subir num simulador recém-ligado: o prazo padrão estourou em 2026-12-05.
MAESTRO_DRIVER_STARTUP_TIMEOUT=${MAESTRO_DRIVER_STARTUP_TIMEOUT:-300000} MAESTRO_CLI_NO_ANALYTICS=1 maestro --udid "$UDID" test .maestro/eua-a9/loja.yaml

# O Maestro grava em ~/.maestro/tests/<execução>/<roteiro>/takeScreenshot/ (docs/store/ASSETS_DE_LOJA.md).
mkdir -p "$STAGE/shots"
pick() {
  local src
  src="$(find "$HOME/.maestro/tests" -name "$1.png" -newer "$STAGE/marker" -print -quit)"
  [ -n "$src" ] || { echo "captura ausente: $1"; exit 1; }
  cp "$src" "$STAGE/shots/$2.png"
}
pick loja-01-path 01-path
pick loja-02-lesson 02-lesson
pick loja-aula-03-03-feedback 03-quiz
pick loja-04-formats 04-formats
pick loja-aula-08-02-summary 05-review
pick loja-06-profile 06-profile

# O normalizador valida o tamanho exato (1242x2688) e recria a pasta: a captura de revisão da assinatura, de outro tamanho, é guardada e devolvida.
[ -f "$OUT/subscription-review.png" ] && cp "$OUT/subscription-review.png" "$STAGE/subscription-review.png"
uv run --with pillow python "$ROOT/scripts/assets/normalize-screenshots.py" --spec ios-65 --src "$STAGE/shots" --out "$OUT"
[ -f "$STAGE/subscription-review.png" ] && cp "$STAGE/subscription-review.png" "$OUT/subscription-review.png"
ls -l "$OUT"
