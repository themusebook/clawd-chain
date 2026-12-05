#!/bin/bash
# Deploy the easier-claim faucet page to the LIVE Clawd Chain faucet.
#
# Run ON the Hetzner host (ubuntu-24gb-hel1-1, 95.216.154.157) as root:
#   curl -fsSL https://raw.githubusercontent.com/themusebook/clawd-chain/faucet-easy-claim/deploy-faucet-easy.sh | bash
# (or copy this file to the host and run: bash deploy-faucet-easy.sh)
#
# What it does — and ONLY this:
#   1. Downloads the new faucet/index.html from the faucet-easy-claim branch
#      (commit c45bb78) and sanity-checks it.
#   2. Finds the running faucet container, backs up its current
#      /app/index.html to /root/faucet-index-backup-<timestamp>.html.
#   3. docker-cp's the new page into the container (server.js reads
#      index.html once at startup) and restarts ONLY the faucet container.
#   4. Also drops the new page into any on-disk source checkout that has a
#      faucet/index.html, so a future `docker compose up --build faucet`
#      keeps the new page instead of reverting to the baked-in old one.
#   5. Verifies on localhost:9900 — /health, the served page (new UI
#      strings, no unsubstituted {{...}} placeholders), and /challenge.
#
# It does NOT touch server.js, env (the live 6,942 CLAWD/claim amount is
# env-driven and stays exactly as-is), the validator, explorer, or any
# other service. No git pull/reset anywhere.
#
# Rollback:  docker cp /root/faucet-index-backup-<timestamp>.html <container>:/app/index.html
#            docker restart <container>
set -euo pipefail

RAW_URLS=(
  "https://raw.githubusercontent.com/themusebook/clawd-chain/faucet-easy-claim/faucet/index.html"
  "https://raw.githubusercontent.com/Solizardking/clawd-chain/faucet-easy-claim/faucet/index.html"
)
TS=$(date +%Y%m%d-%H%M%S)
WORK=$(mktemp -d)
NEW="$WORK/index.html"
BACKUP="/root/faucet-index-backup-${TS}.html"

echo "== 1. Download new faucet page =="
ok=0
for u in "${RAW_URLS[@]}"; do
  if curl -fsSL --max-time 60 "$u" -o "$NEW"; then ok=1; echo "fetched: $u"; break; fi
done
[ "$ok" = 1 ] || { echo "FAIL: could not download the new page from GitHub"; exit 1; }
grep -q "Connect Wallet" "$NEW"   || { echo "FAIL: downloaded page is missing the Connect Wallet UI — aborting"; exit 1; }
grep -q "{{AMOUNT}}" "$NEW"       || { echo "FAIL: downloaded page lost its {{AMOUNT}} templating — aborting"; exit 1; }
echo "size: $(wc -c < "$NEW") bytes, sha256: $(sha256sum "$NEW" | cut -d' ' -f1)"

echo "== 2. Find the faucet container =="
CONTAINER="${FAUCET_CONTAINER:-}"
if [ -z "$CONTAINER" ]; then
  CONTAINER=$(docker ps --format '{{.Names}}' | grep -i faucet | head -1 || true)
fi
[ -n "$CONTAINER" ] || { echo "FAIL: no running container with 'faucet' in its name. Running containers:"; docker ps --format '{{.Names}} {{.Image}}'; exit 1; }
echo "container: $CONTAINER"
# server.js does fs.readFileSync(__dirname + '/index.html'); the image WORKDIR is /app.
PAGE_PATH=$(docker exec "$CONTAINER" sh -c 'test -f /app/index.html && echo /app/index.html || find / -maxdepth 4 -name index.html 2>/dev/null | head -1')
[ -n "$PAGE_PATH" ] || { echo "FAIL: could not locate index.html inside $CONTAINER"; exit 1; }
echo "page path in container: $PAGE_PATH"

echo "== 3. Back up the live page =="
docker cp "$CONTAINER:$PAGE_PATH" "$BACKUP"
echo "backup: $BACKUP ($(wc -c < "$BACKUP") bytes, sha256: $(sha256sum "$BACKUP" | cut -d' ' -f1))"

echo "== 4. Swap the page + restart ONLY the faucet =="
docker cp "$NEW" "$CONTAINER:$PAGE_PATH"
docker restart "$CONTAINER"

echo "== 5. Keep on-disk source checkouts in sync (plain file copy, no git ops) =="
for d in /opt/clawd-chain-new /opt/clawd-chain-release /opt/clawd-chain-gossip-20261112T235154Z /opt/clawd-chain-git; do
  if [ -f "$d/faucet/index.html" ]; then
    cp "$d/faucet/index.html" "$d/faucet/index.html.bak-${TS}"
    cp "$NEW" "$d/faucet/index.html"
    echo "updated: $d/faucet/index.html (old kept as index.html.bak-${TS})"
  fi
done

echo "== 6. Verify (localhost, faucet port 9900) =="
for i in $(seq 1 30); do curl -sf --max-time 5 http://127.0.0.1:9900/health >/dev/null && break || sleep 2; done
curl -sf http://127.0.0.1:9900/health && echo " <- /health OK"
PAGE=$(curl -s --max-time 10 http://127.0.0.1:9900/)
echo "$PAGE" | grep -q "Connect Wallet" && echo "OK: new page is live (Connect Wallet found)" || { echo "FAIL: served page does not contain the new UI"; exit 1; }
if echo "$PAGE" | grep -q "{{"; then echo "FAIL: served page still has unsubstituted {{...}} placeholders"; exit 1; fi
echo "OK: templating substituted — page headline:"
echo "$PAGE" | grep -o "per claim[^<]*" | head -1
curl -s --max-time 10 http://127.0.0.1:9900/challenge | head -c 200; echo " <- /challenge"
curl -s --max-time 10 http://127.0.0.1:9900/balance; echo " <- /balance"

echo
echo "Done. Public check: https://faucet.clawdchain.trade/ should now show the Connect Wallet button."
echo "Rollback if needed: docker cp $BACKUP $CONTAINER:$PAGE_PATH && docker restart $CONTAINER"
