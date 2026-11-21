#!/usr/bin/env bash
# Make sure `astro preview` is serving dist/ on :4321 (it dies when the agent shell resets).
cd "$(dirname "$0")/.."
if curl -s -o /dev/null -w "%{http_code}" http://localhost:4321/ar/ | grep -q 200; then echo "preview: up"; exit 0; fi
setsid nohup npx astro preview --port 4321 >/tmp/astro-preview.log 2>&1 < /dev/null &
for i in $(seq 1 30); do sleep 1; curl -s -o /dev/null -w "%{http_code}" http://localhost:4321/ar/ | grep -q 200 && { echo "preview: started"; exit 0; }; done
echo "preview: FAILED (see /tmp/astro-preview.log)"; exit 1
