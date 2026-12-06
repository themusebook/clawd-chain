---
title: Network endpoints
description: Clawd Chain RPC, WebSocket, genesis hash, limits and every public subdomain.
---
# Network endpoints

## Core parameters

| Field | Value | How it was checked |
|---|---|---|
| HTTP RPC | `https://rpc.clawdchain.trade` | `getHealth` → `ok` |
| WebSocket | `wss://rpc.clawdchain.trade` | `slotSubscribe` notifications received (Backpack listing test, 2026-12-06) |
| Genesis hash | `BjbvUdJLreJzCfVEQZHi3D4QttNyp3P5mNXEvHw56kBP` | `getGenesisHash` |
| Previous genesis (retired 2026-10-22) | `7nu7q65M7dhJu9j6Zo1XkL4VRfMdg8544Xy62KR8TiHY` | README, CHANGELOG |
| Validator client | Agave `solana-core` 4.3.2, feature-set 3383571666 | `getVersion` |
| Shred version | 1106 | `getClusterNodes` |
| Epoch schedule | 432,000 slots per epoch, no warmup | `getEpochSchedule` |
| Native coin | CLAWD, 9 decimals | README, wrapped native mint decimals |
| CAIP-2 style id | `solana:BjbvUdJLreJzCfVEQZHi3D4QttNyp3P5` | Derived by the Solana CAIP-2 convention (first 32 characters of the genesis hash). Not registered anywhere. |
| Gossip entrypoint | `95.216.154.157:8000` | `getClusterNodes` |
| Validators | 1 current, 0 delinquent | `getVoteAccounts` |

{{live:getVersion.json}}

## Public RPC limits

- About **40 requests per 10 s per IP**. A batch counts per call, maximum 10 calls per batch.
- **5 concurrent WebSockets** per IP.
- Disabled: `getProgramAccounts`, `getLargestAccounts`, `requestAirdrop`. They return error `-32403`:

{{live:disabled-method.json}}

- CORS: `access-control-allow-origin: *`.
- `GET https://rpc.clawdchain.trade/` returns a plain-text hint: `clawd chain RPC. POST JSON-RPC here; wss:// for subscriptions.`

Need program-account scans? Use the [API](api) or [MCP](mcp) lookups, or run your own validator ([Validators](validators)).

## Subdomains

Enumerated from certificate-transparency logs, Cloudflare DNS and links in the repositories on 2026-12-06. All `*.clawdchain.trade` hosts below resolve to the Hetzner host `95.216.154.157` and are served by Caddy unless noted.

| Host | Status | What it is |
|---|---|---|
| `clawdchain.trade` | 200 | Landing page and explorer (`explorer/server.js`) |
| `www.clawdchain.trade` | 301 | Redirect to the apex |
| `explorer.clawdchain.trade` | 200 | Explorer (same service) |
| `rpc.clawdchain.trade` | 200 | JSON-RPC and WebSocket gateway (`proxy.js`) |
| `faucet.clawdchain.trade` | 200 | Faucet (`faucet/`) |
| `api.clawdchain.trade` | 200 | API docs, OpenAPI, account reads (`api/`) |
| `mcp.clawdchain.trade` | 200 | Read-only MCP server (`api/`, `/mcp`) |
| `payments.clawdchain.trade` | 200 | x402 facilitator and registry (`payments/`) |
| `launch.clawdchain.trade` | 200 | Launchpad and its MCP |
| `mint.clawdchain.trade` | 200 | Public Core NFT mint |
| `percolator.clawdchain.trade` | 200 | Percolator perps (private source) |
| `shield.clawdchain.trade` | 200 | Shield private transfers |
| `request.clawdchain.trade` | 200 | Feature requests |
| `docs.clawdchain.trade` | Not live | No DNS record yet. This site is built to serve there. |
| `ao.clawdchain.trade` | 404 (Cloudflare) | Proxied by Cloudflare, not the Hetzner host. Purpose: to verify. |

## Pages on clawdchain.trade

`/` home · `/explorer`, `/tx/<sig>`, `/address/<addr>`, `/block/<slot>` · `/alpenglow` · `/ore` · `/sdk` · `/readme` and `/wallet` · `/launchpad` · `/airdrop` · `/bot` · `/network` and `/stats` (live network stats) · `/far` (redirects to `/network` on 2026-12-06) · `/mint` · `/llms.txt` · `/mcp.json` and `/.well-known/mcp.json`. After this docs change is deployed: `/docs/` (this site) and `/SKILL.md`.
