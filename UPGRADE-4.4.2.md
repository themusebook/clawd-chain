# Upgrade runbook: Agave 4.3.2 → 4.4.2 (in place, same genesis)

Status: **prepared, not run.** Nothing in this file has been run on the live host. The owner approves the live rollout first.

| | Value |
|---|---|
| Host | `ubuntu-24gb-hel1-1`, 95.216.154.157 (Hetzner, Helsinki) |
| Process | `solana-test-validator --alpenglow` inside the `validator` container (`deploy/alpenglow/Dockerfile`, `start.sh`), host networking, `seccomp=unconfined` |
| Ledger | external Docker volume `clawd-ledger-alpenglow` → `/data/ledger` |
| Genesis | `BjbvUdJLreJzCfVEQZHi3D4QttNyp3P5mNXEvHw56kBP` (must not change) |
| Identity | `G8n4ULCi7maxGKK6PR5QJ3MzTbhWwPRf4J4cAZkg2HHR` (must not change) |
| Shred version | 1106 (must not change) |
| Before | `solana-core 4.3.2`, feature-set `3383571666` |
| After | `solana-core 4.4.2`, feature-set `2681577653` |
| Release archive | `solana-release-x86_64-unknown-linux-gnu.tar.bz2`, v4.4.2 sha256 `165d29fa81f8a0bce57c647124e38b3e0f1a03fedbb29c2d197df1a780467b1b`, v4.3.2 sha256 `5c9599d7fa397375df69d58e8d4f550ee45463dd6d1ecad9e5a1f053ce8e0933` (both match GitHub's asset digests) |

## Verdict: in-place upgrade, no re-genesis

- 4.4.2 opens a 4.3.2 ledger and snapshot directly. It replays the blockstore past the last snapshot. The genesis hash, shred version, accounts, programs and transaction history all stay the same.
- `solana-test-validator` ignores genesis flags (`--alpenglow`, `--clone*`, `--bpf-program`, faucet amount) when `genesis.bin` already exists. `start.sh` only builds the clone list on first boot, so it needs no change.
- The `solana-test-validator` CLI is byte-for-byte identical between 4.3.2 and 4.4.2 (`--help` diff is just the version line). `--limit-ledger-size` is still accepted (deprecated since 4.3, warning only).
- Rollback works both ways. 4.3.2 reopened the ledger that 4.4.2 had written. Restoring the 4.3.2 backup also worked.

## What changes in 4.4.x (4.4.0 → 4.4.2)

Breaking changes:
- RPC: `/v0/circulating-supply` now needs `--full-rpc-api` (4.4.2). The test validator runs full RPC, and the gateway doesn't expose that path.
- RPC: `getLeaderSchedule` returns the new error `-32022` for an identity that isn't in the schedule.
- Validator: scheduler-bindings v5 (external schedulers only). The old `--experimental-retransmit-xdp-*` flags are removed. Clawd Chain uses neither.
- No prebuilt Windows binaries.
- The Linux archive still doesn't ship `agave-validator` or `solana-gossip`, same as 4.3.2. Replica nodes still need a source build.

Additions: `getTransaction` and `getSignatureStatuses` accept `minContextSlot` (and `commitment`), `accountSubscribe` and `programSubscribe` honour `dataSlice`, and there are new CLI vote-commission commands. 4.4.1 fixed a loader-v3 ProgramData size floor during account loading. 4.4.2 bumped QUIC (quinn) and fixed TLS early data.

Feature gates, comparing `feature-set/src/lib.rs` at v4.3.2 and v4.4.2 (289 → 292 gates):

| Gate | 4.3.2 key (live chain) | 4.4.2 key | Effect on Clawd Chain after the upgrade |
|---|---|---|---|
| SIMD-0326 Alpenglow fast leader handover | `FLHoAWBD…VnKH` **active@0** | `FastLeaderHandover111…` absent | **Rekeyed → turns off.** Single leader, so there is no practical effect |
| SIMD-0123 Block revenue sharing | `B1ockRevenueSharing111…` **active@0** | `Crbnc267…yWKLT` absent | **Rekeyed → turns off.** Block fees go back to the pre-SIMD-0123 split. Test CLAWD only |
| SIMD-0550 Double disinflation rate | `55oikhjJ…7gg` **active@0** | `ddibiks7…cS38` absent | **Rekeyed → turns off.** Inflation goes back to the standard schedule |
| SIMD-0317 Enforce Merkle proof size | — | `turbzzBJ…sK5` absent | New, off |
| SIMD-0599 Remove inactive stakes | — | `RMsTKfD6…tRg` absent | New, off |
| SIMD-0433 Loader-v3 ProgramData = ELF length | — | `EhisBfVt…7Kxy` absent | New, off |
| Loader-v3 ProgramData size floor | — | `8whkDenE…9cWg1` absent | New, off |
| Turbine extended fanout experiments | `turbRpTz…9bN` active@0 | removed (cleaned up) | Networking only |
| Stake program v5.1 upgrade buffer | `p51x11QC…` | removed (gate `s51VG…` kept) | none |

Alpenglow itself (`A1pengvuM6JEcyNuTnMqepBKhwHE3N6PmUrdATGawhJS`) stays active. Votor and Rotor are unchanged in shape. The rekeyed and new gates can't be switched on for this chain later: a feature account has to be created by the feature-ID keypair, and Anza holds those. Getting them would take a new genesis, which isn't proposed here.

## Local test (2026-12-06, on the box)

Harness: `harness/run.sh` + `check.js` + `marker.js`, all ports offset (RPC 18899). Sequence:

1. Fresh `solana-test-validator 4.3.2 --alpenglow` genesis with 20 programs loaded from byte-exact dumps. 13 came from the live Clawd Chain RPC: the PQ registry `ArWFpGy…PWvD`, Shield, Launchpad v2 + AMM, clawd_launch, launch legacy, clawd_amm, Percolator wrapper/stake/NFT, ORE, ORE noop and SIMD Money. 7 came from mainnet: Core, Candy Machine, Candy Guard, Agent Identity, Agent Tools, Genesis and Token Metadata.
2. On 4.3.2: every program executed (each answered a junk instruction with a program-level error after it ran). SPL mint + mint-to, a real PQ registry `Register`, then marker tx m1 (covered by a snapshot) and marker tx m2 (sent right before the stop).
3. `kill -9` (what `docker stop` does to `start.sh` as PID 1 after its timeout), then a ledger copy as the backup.
4. **Restart on 4.4.2 against the same ledger:** healthy in ~1 s (about 4 s from kill to healthy, on a ~170 MB ledger). `getVersion` = 4.4.2 / 2681577653. Genesis hash and shred version unchanged, and it resumed from the snapshot slot and replayed the rest. All 20 programs executed. The PQ record was byte-identical, the SPL balance was intact, and the old transaction was still findable. Both m1 and m2 were preserved. New on 4.4.2: SPL transfer, PQ `Replace` + `Register`, and a fresh `solana program deploy` (loader-v3) all succeeded.
5. **In-place rollback:** 4.3.2 started on the ledger 4.4.2 had written. All checks passed, including the transactions made under 4.4.2.
6. **Backup rollback:** restoring the pre-upgrade copy and starting 4.3.2 passed, and the state went back to the backup point (as expected).

Gate status on the local chain matched the live chain exactly (old keys active@0, 4.4 keys absent).

Limits of the test: the ledger was small. The live one is about 20 M slots, so snapshot unpack and replay take longer. Only one validator, as on the live chain. It didn't use Docker or the gateway. Gossip advertisement with `--bind-address 95.216.154.157` was not re-checked on 4.4.2, so check it on the host (step 6).

## Expected downtime

Build the image while 4.3.2 keeps running. The switch is stop → start → snapshot load → replay. Plan for **2–5 minutes of RPC unavailability**. The docs measured ~30–60 s for a plain restart of this validator, plus the cost of the larger snapshot. If you take the full-volume backup while the validator is stopped (step 3b), add that copy time; measure the volume size first in step 0. During the window, RPC, WebSocket, faucet, explorer, API and the MCP server return errors.

## Commands

Run as root on the host. `TS` names the backup directory. Raw RPC is `http://95.216.154.157:8899` (the validator binds the public IP; UFW blocks it from outside). **Don't run `docker compose up` for the whole stack. Never set `LEDGER_RESET_TOKEN`. Never `docker volume rm`.**

### 0. Preflight (read-only)

```bash
set -euo pipefail
TS=$(date -u +%Y%m%dT%H%M%SZ); B=/opt/backups/agave-442-$TS; mkdir -p -m 700 $B
rpc(){ curl -s http://95.216.154.157:8899 -H 'content-type: application/json' -d "{\"jsonrpc\":\"2.0\",\"id\":1,\"method\":\"$1\"${2:+,\"params\":$2}}"; echo; }
V=$(docker ps --format '{{.Names}} {{.Image}}' | awk '/validator/{print $1; exit}'); echo "validator container: $V"
docker inspect $V > $B/validator.inspect.json
docker inspect $V --format '{{.Image}}' | tee $B/predecessor-image-id
docker inspect $V --format '{{json .Config.Env}}' | tr ',' '\n' | grep -c LEDGER_RESET_TOKEN && { echo "ABORT: LEDGER_RESET_TOKEN present"; exit 1; } || true
docker exec $V solana-test-validator --version            # expect 4.3.2
for m in getVersion getGenesisHash getSlot getHealth getHighestSnapshotSlot getIdentity; do echo -n "$m "; rpc $m; done | tee $B/before.txt
rpc getClusterNodes | tee -a $B/before.txt                # gossip 95.216.154.157:8000, shredVersion 1106
docker system df -v | grep clawd-ledger-alpenglow; df -h /var/lib/docker /opt
docker ps --format '{{.Names}}\t{{.Status}}\t{{.Image}}' > $B/containers-before.txt
```

Stop if another deploy is running: compare `containers-before.txt` against the other agent's api/faucet/explorer/docs work and wait for it to finish.

### 1. Build the 4.4.2 image (no restart)

Build on top of the **live** image, so the running `start.sh`, `proxy.js`, brain and percolator files stay exactly as they are (the host source can differ from Git; see `deploy/hetzner/README.md`). Only `/opt/solana-release` is swapped.

```bash
PRED=$(cat $B/predecessor-image-id)
docker tag $PRED clawd-chain-validator-alpenglow:4.3.2-rollback-$TS
mkdir -p /opt/clawd-agave-442 && cd /opt/clawd-agave-442
cat > Dockerfile <<'DOCKER'
ARG BASE
FROM ${BASE}
ARG AGAVE_VERSION=v4.4.2
ARG SHA256=165d29fa81f8a0bce57c647124e38b3e0f1a03fedbb29c2d197df1a780467b1b
RUN curl -sSfL -o /tmp/agave.tar.bz2 https://github.com/anza-xyz/agave/releases/download/${AGAVE_VERSION}/solana-release-x86_64-unknown-linux-gnu.tar.bz2 \
 && echo "${SHA256}  /tmp/agave.tar.bz2" | sha256sum -c - \
 && rm -rf /opt/solana-release && tar -xjf /tmp/agave.tar.bz2 -C /opt && rm /tmp/agave.tar.bz2 \
 && ln -sf /opt/solana-release/bin/* /usr/local/bin/
DOCKER
docker build --build-arg BASE=$PRED -t clawd-chain-validator-alpenglow:4.4.2 .
docker run --rm --entrypoint solana-test-validator clawd-chain-validator-alpenglow:4.4.2 --version   # 4.4.2 (src:1def29ed; feat:9fd5a0b5)
docker run --rm --entrypoint cat clawd-chain-validator-alpenglow:4.4.2 /start.sh | diff - <(docker run --rm --entrypoint cat $PRED /start.sh) && echo "start.sh unchanged"
```

### 2. Optional rehearsal on a copy (no impact on the live chain)

Use the newest full snapshot plus `genesis.bin` and the ledger keypairs, in a throwaway volume with `--network none`. That way nothing gossips and nothing is reachable.

```bash
docker volume create agave442-rehearsal
docker run --rm -v clawd-ledger-alpenglow:/src:ro -v agave442-rehearsal:/dst debian:bookworm-slim sh -c '
  mkdir -p /dst/ledger && cd /src/ledger && cp -a genesis.bin *-keypair.json /dst/ledger/ &&
  cp -a $(ls -1t snapshot-*.tar.* | head -1) /dst/ledger/'
docker run --rm --network none --security-opt seccomp=unconfined -v agave442-rehearsal:/data --entrypoint bash \
  clawd-chain-validator-alpenglow:4.4.2 -c '
  solana-test-validator --ledger /data/ledger --bind-address 127.0.0.1 --rpc-port 18899 --gossip-port 18000 \
    --dynamic-port-range 18001-18040 --faucet-port 19950 --quiet & 
  for i in $(seq 1 600); do curl -s 127.0.0.1:18899 -H "content-type: application/json" -d "{\"jsonrpc\":\"2.0\",\"id\":1,\"method\":\"getHealth\"}" | grep -q ok && break; sleep 1; done
  echo "healthy after ${i}s"; for m in getVersion getGenesisHash getSlot; do curl -s 127.0.0.1:18899 -H "content-type: application/json" -d "{\"jsonrpc\":\"2.0\",\"id\":1,\"method\":\"$m\"}"; echo; done'
docker volume rm agave442-rehearsal      # rehearsal volume only
```

"healthy after Ns" is a realistic estimate of the live snapshot-load part of the downtime.

### 3. Backup

a) Online and always: the newest snapshot, genesis and keypairs (small).

```bash
docker run --rm -v clawd-ledger-alpenglow:/src:ro -v $B:/dst debian:bookworm-slim sh -c '
  cd /src/ledger && tar -cf /dst/ledger-min.tar genesis.bin *-keypair.json $(ls -1t snapshot-*.tar.* incremental-snapshot-*.tar.* 2>/dev/null | head -2)'
sha256sum $B/ledger-min.tar > $B/ledger-min.sha256; chmod 600 $B/*
```

b) Full and consistent, after the stop in step 4 (recommended if disk allows; adds downtime). Run it between `docker stop` and `docker compose up`:

```bash
docker run --rm -v clawd-ledger-alpenglow:/src:ro -v $B:/dst debian:bookworm-slim tar -C /src -cf /dst/ledger-full.tar .
```

### 4. Switch (downtime starts)

```bash
rpc getSlot | tee $B/slot-at-stop.txt
docker stop -t 120 $V
# (3b full backup here if chosen)
docker tag clawd-chain-validator-alpenglow:4.4.2 "$(docker inspect $V --format '{{.Config.Image}}')"
cd <live compose dir>    # where the running stack's compose file lives (docker inspect $V --format '{{index .Config.Labels "com.docker.compose.project.working_dir"}}')
# The compose service's `image:` must equal the tag above; check with: docker compose -f <live compose file> config | grep -A2 'validator:'
docker compose -f <live compose file> up -d --no-deps --no-build --force-recreate validator
docker logs -f --since 1m $V | grep -m1 -E 'Waiting for fees|Identity|panicked|ERROR'   # Ctrl-C when the chain is up
```

If the stack wasn't started by compose, recreate it with `docker run` from `$B/validator.inspect.json`, using the same env, mounts, `--network host`, `--security-opt seccomp=unconfined`, ulimits and restart policy. Use image `clawd-chain-validator-alpenglow:4.4.2`.

### 5. Verify (downtime ends at the first healthy getHealth)

```bash
for m in getHealth getVersion getGenesisHash getIdentity getHighestSnapshotSlot; do echo -n "$m "; rpc $m; done
# getVersion → {"feature-set":2681577653,"solana-core":"4.4.2"}
# getGenesisHash → "BjbvUdJLreJzCfVEQZHi3D4QttNyp3P5mNXEvHw56kBP"
# getIdentity → G8n4ULCi7maxGKK6PR5QJ3MzTbhWwPRf4J4cAZkg2HHR
a=$(rpc getSlot | grep -o '[0-9]*' | tail -1); sleep 5; b=$(rpc getSlot | grep -o '[0-9]*' | tail -1); echo "slot $a -> $b (stop was $(grep -o '[0-9]*' $B/slot-at-stop.txt | tail -1))"
rpc getClusterNodes        # shredVersion 1106, gossip 95.216.154.157:8000
rpc getSignatureStatuses '[["2JMTMAcuTjiqavryTjocoLZFUYmUG34t2gadAuuFGTVDEr2MbuYyGvJ7hrroMtSAYWKL6e4XbN2NQ9ZVbtWA79ej"],{"searchTransactionHistory":true}]'
rpc getMultipleAccounts '[["ArWFpGyeMPSno5dVwcYoHoCuSR2qA8RMHn845AADPWvD","A1pengvuM6JEcyNuTnMqepBKhwHE3N6PmUrdATGawhJS","2QHkgHHPxFUak2MC16QvB6zh7aeKQn1ehEn1sEsTaaCP","6Grr3eyuJVME5gDbeT6g6Q3pojQGSuSDaEmHDM7QYhzx"],{"encoding":"base64","dataSlice":{"offset":0,"length":0}}]'   # all present, programs executable
```

From outside, through the public gateway:

```bash
curl -s https://rpc.clawdchain.trade -H 'content-type: application/json' -d '{"jsonrpc":"2.0","id":1,"method":"getVersion"}'
curl -sI https://explorer.clawdchain.trade | head -1; curl -sI https://faucet.clawdchain.trade | head -1; curl -sI https://api.clawdchain.trade | head -1
curl -s https://api.clawdchain.trade/openapi.json | grep -o 'Agave [0-9.]*' | head -1
```

Also check by hand: one faucet claim with a test wallet lands and shows in the explorer, one `wss://rpc.clawdchain.trade` `slotSubscribe` notification arrives, and `docker logs $V` shows no `panicked`. Keep the 4.3.2 image and `$B` for at least 7 days.

### 6. Rollback to 4.3.2

A, fast. Keeps every transaction made under 4.4.2 (tested locally: 4.3.2 reopens the ledger 4.4.2 wrote).

```bash
docker stop -t 120 $V
docker tag clawd-chain-validator-alpenglow:4.3.2-rollback-$TS "$(docker inspect $V --format '{{.Config.Image}}')"
docker compose -f <live compose file> up -d --no-deps --no-build --force-recreate validator
# re-run step 5; getVersion must say 4.3.2 / 3383571666
```

B, last resort if the ledger is damaged. This **rewinds the chain** to the backup point, and transactions after it are lost.

```bash
docker stop -t 120 $V
docker run --rm -v clawd-ledger-alpenglow:/dst -v $B:/src:ro debian:bookworm-slim sh -c 'cd /dst && mv ledger ledger.broken-$(date +%s) && mkdir ledger && tar -C /dst -xf /src/ledger-full.tar'
# without a full backup: mkdir ledger && tar -C /dst/ledger -xf /src/ledger-min.tar   (snapshot-only; older tx history is gone)
docker tag clawd-chain-validator-alpenglow:4.3.2-rollback-$TS "$(docker inspect $V --format '{{.Config.Image}}')"
docker compose -f <live compose file> up -d --no-deps --no-build --force-recreate validator
```

## Wallets, Backpack and apps

- **No action is needed from wallet users.** Genesis hash, shred version, addresses, keys, balances, programs and the RPC/WS URLs don't change. Backpack and other wallets identify the network by genesis hash. The upgrade only shows as a few minutes of RPC errors.
- What changes: the `getVersion` output (`solana-core` 4.4.2, `feature-set` 2681577653). Update anything that quotes the old values (docs, Backpack form, `chain-metadata.json`, the SDK's `clawd-chain-cluster` constants) **after** the rollout. The PRs that carry those edits should merge after step 5 passes.
- The Backpack form hasn't been submitted. Submit it with the 4.4.2 text once the upgrade is live, or with the 4.3.2 text if the upgrade waits.
- Clients built against 4.3 crates keep working; the RPC changes are additive except for the two niche items above.
