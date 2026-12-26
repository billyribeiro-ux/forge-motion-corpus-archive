set -eu
cd "$(dirname "$0")"
node_modules/.bin/svelte-kit sync
node_modules/.bin/svelte-check --tsconfig ./tsconfig.json
node_modules/.bin/vp build
