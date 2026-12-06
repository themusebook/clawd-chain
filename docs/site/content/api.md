---
title: API reference
description: Every HTTP endpoint on Clawd Chain, from the published OpenAPI spec plus live-tested routes.
---
# API reference

Interactive docs: https://api.clawdchain.trade · Spec: https://api.clawdchain.trade/openapi.json (OpenAPI title "clawd chain API", version 1.0.0). A copy taken on 2026-12-06 is served here as [openapi.snapshot.json](openapi.snapshot.json).

> [!VERIFY]
> The live OpenAPI description still says "Agave 2.2.20" and its faucet route says 69 CLAWD. The live validator reports 4.3.2 and the live faucet pays 6,942. This PR updates the version text in `api/server.js`; the faucet number is to verify.

## Routes in the OpenAPI spec

Generated from the spec. URLs use each route's server.

{{openapi}}

## Other live routes (not in the spec)

| Method | URL | Returns |
|---|---|---|
| `GET` | `https://api.clawdchain.trade/health` | `ok` |
| `GET` | `https://api.clawdchain.trade/llms.txt` | LLM summary |
| `GET` | `https://api.clawdchain.trade/.well-known/mcp.json` | MCP manifest (15 tools) |
| `GET` | `https://api.clawdchain.trade/nft` · `/token` · `/agent` | Lookup description and program id |
| `GET` | `https://api.clawdchain.trade/payments` | Same body as `/x402` |
| `POST` | `https://mcp.clawdchain.trade/mcp` | MCP JSON-RPC ([MCP](mcp)) |
| `GET` | `https://faucet.clawdchain.trade/quota?address=` · `/balance` · `/recent` · `/stream` · `/health` | [Faucet](faucet) |
| `GET` | `https://payments.clawdchain.trade/supported` · `/health` · `/discovery/facilitators` · `/registry` | [Payments](payments) |
| `POST` | `https://payments.clawdchain.trade/verify` · `/settle` | [Payments](payments) |
| `GET` | `https://payments.clawdchain.trade/resource` | Demo paid resource, HTTP 402 when unpaid |
| `GET` | `https://clawdchain.trade/api/faucet/recent` · `/api/faucet/stream` | Faucet feed relay |
| `GET` | `https://clawdchain.trade/api/airdrop` · `/api/airdrop/<wallet>` | [Airdrop](airdrop) points preview |
| `GET` | `https://clawdchain.trade/mcp.json` · `/.well-known/mcp.json` · `/llms.txt` | Discovery files |
| `GET` | `https://shield.clawdchain.trade/api/stats` · `/api/commitments?from=0` · `/api/nullifiers` · `/api/txs` · `/api/relayer` | [Shield](shield) |
| `POST` | `https://shield.clawdchain.trade/api/relay` | Shield relayer |
| `POST` | `https://launch.clawdchain.trade/mcp` | Launchpad MCP ([Launchpad](launch)) |

## JSON-RPC

`POST https://rpc.clawdchain.trade` accepts standard Solana JSON-RPC 2.0; `wss://rpc.clawdchain.trade` accepts subscriptions. Limits and disabled methods: [Network endpoints](network).

```bash
curl -s https://rpc.clawdchain.trade -H 'content-type: application/json' \
  -d '{"jsonrpc":"2.0","id":1,"method":"getEpochInfo"}'
```

{{live:getEpochInfo.json}}

`getFeeRateGovernor` (removed in recent Agave versions) returns `Method not found`.

## Explorer relay

`POST https://clawdchain.trade/api/rpc` with `{"method": "...", "params": [...]}`. Read-only allow-list, cached per method, 60 requests per 10 s per IP, 8 KB body limit. Allowed: `getSlot`, `getEpochInfo`, `getRecentPerformanceSamples`, `getBlock`, `getBlocks`, `getBlockTime`, `getTransaction`, `getAccountInfo`, `getBalance`, `getSignaturesForAddress`, `getSupply`, `getVersion`, `getBlockHeight`, `getTransactionCount`, `getHealth`, `getGenesisHash`, `getClusterNodes`, `getSignatureStatuses`, `getTokenAccountsByOwner`, `getLatestBlockhash`, `getVoteAccounts`. Anything else returns 403 `method not allowed`.

## Account reads

`GET https://api.clawdchain.trade/{nft|token|agent}/{address}` decodes an account. When the account is not the expected kind, the response says `"match": false`.

{{live:api-agent-lookup.json}}

{{live:api-nft.json}}

## x402 info

{{live:api-x402.json}}
