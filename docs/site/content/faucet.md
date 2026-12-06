---
title: Faucet
description: Get free test CLAWD from the Clawd Chain faucet, limits, proof of work and the faucet HTTP API.
---
# Faucet

https://faucet.clawdchain.trade gives free **test** CLAWD. No account and no wallet connection are needed: paste any Solana-style address, or connect Phantom, Solflare or Backpack.

## Limits (live, 2026-12-06)

| | |
|---|---|
| Per claim | **6,942 CLAWD** |
| Per wallet | 1 claim per rolling 12 hours |
| Per IP | 13,884 CLAWD per 12 hours |
| Anti-bot | 20-bit proof of work, solved in your browser |

> [!VERIFY]
> The live faucet page, `/quota` and `/recent` all report **6,942** CLAWD per claim. The repository says other numbers: `faucet/server.js` defaults to 69,420 (and the Hetzner compose file sets `AIRDROP_SOL=69420`), the README says 69,420, the CHANGELOG and the MCP `faucet_info` tool say 69 (IP cap 138). The live value is documented here; the intended value is to verify.

## How a claim works

1. `GET /challenge` returns a signed challenge and the difficulty.
2. Find a `nonce` such that `sha256(challenge + ":" + nonce)` has at least `bits` leading zero bits. The faucet page does this in your browser.
3. `POST /airdrop` with JSON `{ "address": "<base58>", "challenge": "<challenge>", "nonce": "<nonce>" }`.
4. The faucet sends the transfer, waits for confirmation (up to 30 s) and returns the signature.

Challenges expire after 10 minutes and cannot be reused. The faucet also checks per-wallet and per-IP quotas.

## Faucet API

| Method | Path | Returns |
|---|---|---|
| `GET` | `/` | Faucet web page |
| `GET` | `/challenge` | `{ challenge, bits }` |
| `POST` | `/airdrop` | Transfer signature, or an error for bad address, bad or reused challenge, weak proof, or quota |
| `GET` | `/quota?address=<addr>` | `{ walletRemaining, ipRemaining }` in CLAWD |
| `GET` | `/balance` | Faucet wallet address, its CLAWD balance and claims left |
| `GET` | `/recent?limit=<n>` | Recent drops: amount, explorer, items |
| `GET` | `/stream` | Server-sent events feed of new drops |
| `GET` | `/pow.js` | The browser proof-of-work script |
| `GET` | `/health` | `{ "ok": true }` |

Live responses:

{{live:faucet-challenge.json}}

{{live:faucet-quota.json}}

{{live:faucet-balance.json}}

{{live:faucet-recent.json}}

The explorer relays the same feed at `https://clawdchain.trade/api/faucet/recent` and `https://clawdchain.trade/api/faucet/stream`.

## For agents

The MCP server's `faucet_info` tool describes the flow but will not solve the proof of work or request funds. Send people to the faucet page. Do not automate claims.
