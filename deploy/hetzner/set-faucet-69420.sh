#!/bin/bash
# SUPERSEDED (2026-12-06): the live faucet pays 6,942 CLAWD per claim and the repo now defaults to 6,942.
# This one-off script targeted 69,420 and is kept for history only; it refuses to run.
echo "superseded: faucet is 6,942 CLAWD per claim; see faucet/server.js and deploy/hetzner/docker-compose.yml"; exit 1
# Run ON the Hetzner host (ubuntu-24gb-hel1-1, 95.216.154.157) as root.
# Sets the clawd faucet pour to 69,420 CLAWD per claim and restarts ONLY the
# faucet service. The validator is not touched.
#
# Terms after this runs (faucet/server.js defaults + compose env):
#   AIRDROP_SOL=69420  -> 69,420 CLAWD per claim
#   wallet cap         -> 1 claim (69,420) per wallet per rolling 12h
#   IP cap             -> 138,840 CLAWD per IP per 12h = max 2 pours
#   PoW                -> unchanged (20-bit SHA-256 challenge)
#
# Usage:
#   cd /opt/clawd-chain-new && bash deploy/hetzner/set-faucet-69420.sh
set -euo pipefail
cd "$(dirname "$0")/../.."   # repo root (/opt/clawd-chain-new on the host)

# 1. Get the new code (server.js default 69420 + compose AIRDROP_SOL=69420).
#    If git pull is not how this checkout is updated, copy the changed files in
#    before running this script — it verifies the values are present either way.
git pull --ff-only || echo "WARN: git pull failed — continuing with the on-disk tree (verify step will catch stale code)"

grep -q 'AIRDROP_SOL.*69420\|69420' deploy/hetzner/docker-compose.yml || { echo "FAIL: AIRDROP_SOL=69420 not in deploy/hetzner/docker-compose.yml"; exit 1; }
grep -q '|| 69420' faucet/server.js || { echo "FAIL: faucet/server.js default is not 69420"; exit 1; }

# 2. Restart ONLY the faucet (build picks up faucet/ + compose env).
cd deploy/hetzner
docker compose -p clawd-chain -f docker-compose.yml --env-file .env up -d --build faucet

# 3. Verify: page shows the new pour, /balance claimsLeft math uses 69,420.
for i in $(seq 1 30); do curl -sf http://127.0.0.1:9900/health >/dev/null && break || sleep 2; done
PAGE=$(curl -s http://127.0.0.1:9900/)
echo "$PAGE" | grep -q '69,420 per claim' && echo "OK: faucet page pours 69,420 CLAWD per claim" || { echo "FAIL: page does not show 69,420"; exit 1; }
curl -s http://127.0.0.1:9900/balance
echo
echo "Done. Public check: https://faucet.clawdchain.trade/ should show 69,420 per claim."
