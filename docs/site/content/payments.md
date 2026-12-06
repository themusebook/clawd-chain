---
title: Payments (x402)
description: The Clawd Chain x402 facilitator, its schemes, routes and the open registry.
---
# Payments (x402)

https://payments.clawdchain.trade is a self-hosted [x402](https://www.x402.org) facilitator that settles machine payments in CLAWD on network `clawd`. No account and no API key.

| | |
|---|---|
| Network | `clawd` |
| Asset | CLAWD (native) |
| Schemes | `exact`, `x402`, `mpp` (split to several recipients) |
| Fee payer | The facilitator pays the network fee |
| Source | `payments/` (`payments/server.js`, `lib/payments.js`) |

## How a client pays

1. **Request the resource.** An unpaid call returns `402 Payment Required` with the amount, `payTo`, `feePayer` and a nonce.
2. **Sign a transfer** of `amount` lamports to each recipient, with `feePayer` set to the facilitator. Sign as the payer only, on your own machine.
3. **Retry with the proof** in the `X-PAYMENT` header (base64 payload). `POST /verify` checks it and does not move funds; `POST /settle` co-signs, submits and confirms.
4. **Read the receipt.** A paid `GET /resource` returns the body with an `X-PAYMENT-RESPONSE` header. The demo body is the text `CLAWD_PROTECTED_RESOURCE`.

```bash
curl -i https://payments.clawdchain.trade/resource            # 402 with a challenge
curl -i 'https://payments.clawdchain.trade/resource?scheme=mpp' # split payment challenge
```

## Routes

| Method | Path | Purpose |
|---|---|---|
| `GET` | `/supported` | Schemes, network, feePayer, payTo, amount, mpp recipients |
| `POST` | `/verify` | Check a signed payment; response includes `movesFunds: false` |
| `POST` | `/settle` | Co-sign, submit and confirm |
| `GET` | `/resource` | Demo paid resource (`?scheme=mpp` for the split) |
| `GET` | `/discovery/resources` | x402 discovery list (`q`, `network`, `limit`, `offset`) |
| `GET`, `POST` | `/registry/resources` | List or register an x402-paid tool |
| `GET`, `POST` | `/registry/facilitators` | List or register a facilitator |
| `GET` | `/discovery/facilitators`, `/registry` | Facilitator list, registry page |
| `GET` | `/health` | `{ "ok": true }` |

{{live:payments-supported.json}}

> [!WARNING]
> The registry is **public, free and unmoderated**. On 2026-12-06 it already contained test probes and an entry named "OFFICIAL CLAWD Gateway Payment" pointing at an `.example` domain. Treat every registry entry as untrusted, whatever its name says. The only facilitator operated by the project is `https://payments.clawdchain.trade`.

## Faremeter gate (staging)

`payments/x402/` is a separate [Faremeter](https://github.com/faremeter/faremeter) stack: a facilitator plus a gate charging 0.001 CLAWD for `GET /api/premium/chain-stats`. It uses wrapped CLAWD (`So11111111111111111111111111111111111111112`) because `exact` there is an SPL transfer, and the CAIP-2 network `solana:BjbvUdJLreJzCfVEQZHi3D4QttNyp3P5`. Tested locally on 2026-10-22 (settlement tx `3qU8aesdAfyG6SyChhFuqZP4tzhGovP2koVR92oGovbwo8WaPDLzDEvfLtnCFPqvujo6pme29n3UmpQUeN2mveeB`); not deployed publicly.
