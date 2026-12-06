---
title: Explorer
description: The Clawd Chain block explorer, its URLs and its data relay.
---
# Explorer

https://explorer.clawdchain.trade (also https://clawdchain.trade/explorer) shows the live chain tip, latest blocks, latest non-vote transactions and a live faucet feed. Search by slot, signature or address.

## URL patterns

| Page | URL |
|---|---|
| Home | `https://explorer.clawdchain.trade/explorer` |
| Transaction | `https://explorer.clawdchain.trade/tx/<signature>` |
| Account | `https://explorer.clawdchain.trade/address/<address>` |
| Block | `https://explorer.clawdchain.trade/block/<slot>` |
| Network stats | `https://clawdchain.trade/network` (also `/stats`) |

The stats page reports block time, time to finality, user TPS over 5 minutes, peak user TPS over 1 hour, slot, epoch, validators and stake, supply and total transactions. Because Alpenglow keeps votes off chain, TPS counts only real transactions.

## Data source

The explorer never talks to the validator directly from your browser. It calls `POST /api/rpc`, a cached, read-only relay with an allow-list of methods and a 60 requests per 10 s per IP limit. See [API reference](api#explorer-relay).

## Other pages served by the same service

`/alpenglow`, `/ore`, `/sdk`, `/readme` and `/wallet`, `/launchpad`, `/airdrop`, `/bot`, `/mint`, `/llms.txt`, `/mcp.json`. With this change: `/docs/` and `/SKILL.md`.
