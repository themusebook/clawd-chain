---
title: Validators and operators
description: How Clawd Chain is operated, its single validator, and how to run your own copy.
---
# Validators and operators

## The live network

| | |
|---|---|
| Validators | 1 |
| Identity | `G8n4ULCi7maxGKK6PR5QJ3MzTbhWwPRf4J4cAZkg2HHR` |
| Vote account | `6J5BtS3wGG4jsEwDLoKW9AghcT4fty1PfqNMVcMaQVBA` |
| Commission | 0 (`getVoteAccounts`) |
| Gossip | `95.216.154.157:8000` |
| Host | Dedicated Hetzner server in Helsinki, 12 cores, 24 GB RAM, about 450 GB disk, behind Caddy with automatic HTTPS (API description) |
| Process | `solana-test-validator --alpenglow`, Agave 4.4.2 |

Because the network runs `solana-test-validator`, a single-node tool, outside validators cannot join today. A cluster-grade genesis (`solana-genesis` + `agave-validator`) is the prerequisite for more validators and for Firedancer; see `FIREDANCER.md` and `deploy/svmkit`.

## Services on the host

From `deploy/hetzner/docker-compose.yml`:

| Service | Port on host | Source |
|---|---|---|
| validator + RPC gateway | 8080 | `Dockerfile`, `start.sh`, `proxy.js` |
| faucet | 9900 | `faucet/` |
| explorer and landing site (also serves these docs) | 9901 | `explorer/` |
| api and MCP | 9902 | `api/` |
| payments (x402) | 9903 | `payments/` |
| percolator-launch | 9904 | private repo, BuildKit git context |
| price-keeper | none | `keeper/` (read-only, keyless) |

Caddy terminates TLS for each `*.clawdchain.trade` host and proxies to these ports. The Caddy configuration is not in the repository: to verify.

## Run your own copy

### Hetzner / any Docker host

```bash
git clone https://github.com/themusebook/clawd-chain && cd clawd-chain
cp deploy/hetzner/env.example deploy/hetzner/.env   # set FAUCET_KEY and POW_SECRET; never commit
docker compose -p clawd-chain -f deploy/hetzner/docker-compose.yml --env-file deploy/hetzner/.env up -d --build
# Alpenglow overlay (new genesis, separate ledger volume):
docker compose -p clawd-chain -f deploy/hetzner/docker-compose.yml -f deploy/hetzner/docker-compose.alpenglow.yml --env-file deploy/hetzner/.env up -d --build
```

### Railway (the original recipe)

```bash
npm i -g @railway/cli && railway login
railway init -n clawd-chain
railway add -s clawd-validator && railway service clawd-validator
railway volume add -m /data      # ledger persists here
railway up --detach
railway domain                   # public HTTPS RPC + WSS
```

The faucet reaches the validator over Railway's private network; `FAUCET_KEY` lets it bypass the public gateway limits and must never be committed. Recommended: about 4 vCPU and 8 GB RAM.

### SVMKit (Pulumi)

`deploy/svmkit` has `single` and `multi` validator stacks that reproduce the chain on bare metal over SSH with [SVMKit](https://github.com/abklabs/svmkit) by ABK Labs. Preview dry runs passed; nothing has been provisioned with it. `pulumi up` needs explicit approval before it touches a host.

### Fly

`deploy/fly/*.fly.toml` comes from a 2026-10-21 Alpenglow trial on Fly. See `deploy/fly/README.md`.

## Ledger operations

- Reset once: set `LEDGER_RESET_TOKEN` to a new value and redeploy.
- `LEDGER_LIMIT` caps ledger size.
- Disk supervision (per the README): at `DISK_PURGE_PCT` (70%) the validator stops, purges and compacts slots below the latest snapshot and restarts; above `DISK_HARD_PCT` (85%) it drops the blockstore and restarts from the latest snapshot. `LEDGER_RECOVER_TOKEN` forces that recovery once on boot.
- Alpenglow resets follow `deploy/alpenglow/RESET-RUNBOOK.md`.
