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
> The live faucet page, `/quota`, `/recent`, the MCP `faucet_info` tool, the README and the repository defaults (`faucet/server.js`, Hetzner compose) all report **6,942** CLAWD per claim and **13,884** per IP per 12 h as of the 2026-12-06 alignment. Older entries in the [Changelog](changelog) show earlier values (5, 69, 69,420).

## How a claim works

1. `GET /challenge` returns a signed challenge and the difficulty.
2. Find a `nonce` such that `sha256(challenge + ":" + nonce)` has at least `bits` leading zero bits. The faucet page does this in your browser.
3. `POST /airdrop` with JSON `{ "address": "<base58>", "challenge": "<challenge>", "nonce": "<nonce>" }`.
4. The faucet sends the transfer, waits for confirmation (up to 30 s) and returns the signature.

Challenges expire after 10 minutes and cannot be reused. The faucet also checks per-wallet and per-IP quotas.

### Errors (checked against the live faucet on 2026-12-06)

| HTTP | Body | Cause |
|---|---|---|
| 400 | `{"error":"invalid address"}` | Not a base58 address of 32 to 44 characters |
| 400 | `{"error":"invalid or expired challenge"}` | Unsigned or tampered challenge, older than 10 minutes, or already used |
| 400 | `{"error":"proof of work failed"}` | `sha256(challenge:nonce)` has fewer than 20 leading zero bits |
| 429 | `{"error":"wallet limit: 1 claim(s) of 6942 CLAWD per 12h"}` | The wallet already claimed in the last 12 hours |
| 429 | `{"error":"IP limit: 13884 CLAWD per 12h"}` | The IP address already received 2 claims in the last 12 hours |
| 503 | `{"error":"faucet is empty (... CLAWD left), try again later"}` | The faucet wallet is nearly empty |
| 502 | `{"error":"..."}` | The airdrop failed on-chain, was not confirmed in 30 s, or the RPC refused it. The quota slot is released, so retry |
| 500 | `{"error":"faucet error"}` | Unexpected faucet failure |

A successful claim returns `200 {"signature":"...","amount":6942}`. Quotas and the recent-drops feed are kept in the faucet's memory, so a faucet restart opens a new quota window.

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
