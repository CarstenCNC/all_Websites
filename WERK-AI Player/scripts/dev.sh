#!/bin/sh
set -eu

cd "$(dirname "$0")/.."

if [ ! -x node_modules/.bin/ng ]; then
    npm ci
fi

exec npm start -- --port "${PLAYER_DEV_PORT:-4200}"
