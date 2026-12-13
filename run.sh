#!/bin/sh
set -eu
cd "$(dirname "$0")"
export PATH="$PWD/.node-runtime/bin:$PATH"
if [ "$(node -p 'process.versions.node.split(".")[0]')" != 26 ]; then
  echo 'Use Node.js 26 (see .nvmrc).' >&2
  exit 1
fi

case "$1" in
  setup) npm --prefix client ci && npm --prefix server ci ;;
  build) npm --prefix client run build && npm --prefix server run build ;;
  test) npm --prefix server test ;;
  start) exec npm --prefix server start ;;
  dev)
    (cd server && exec ./node_modules/.bin/tsx watch src/main.ts) &
    backend=$!
    trap 'kill "$backend" 2>/dev/null || true' EXIT
    trap 'exit 130' INT TERM
    npm --prefix client run dev
    ;;
  *) exit 2 ;;
esac
