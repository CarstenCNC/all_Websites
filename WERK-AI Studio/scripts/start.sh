#!/usr/bin/env sh
set -eu
cd -- "$(dirname -- "$0")/.."

if [ -f .env ]; then
  set -- --env-file=.env
else
  set --
fi

node "$@" scripts/build.mjs
exec node "$@" server.mjs
