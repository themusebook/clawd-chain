---
title: Open questions
description: Facts on this site that are not yet confirmed.
---
# Open questions

Everything here is either contradicted between sources or not yet confirmed by the project. Each item is marked to verify where it appears.

| # | Question | What the sources say |
|---|---|---|
| 1 | **Faucet amount** | Live page, `/quota`, `/recent` and the SDK's `clawd-chain-cluster` crate: **6,942** CLAWD per wallet per 12 h (IP cap 13,884). `faucet/server.js` default, Hetzner compose and README: 69,420. CHANGELOG and MCP `faucet_info`: 69 (IP cap 138). Repo pages `/alpenglow`, `/ore`, `/readme` and the home page still say 69. |
| 2 | **"Anchor layer"** | The repo contains an in-memory Anchor-compatible runtime (`chain/anchor.js`) and the Shield program is an Anchor project. No separately deployed on-chain Anchor layer was found. |
| 3 | **Own Falcon-512 implementation** | The registry supports the Falcon-512 scheme id. The project's own Falcon-512 implementation is not public or deployed. |
| 4 | **Community links** | Only X [@clawddevs](https://x.com/clawddevs) and https://request.clawdchain.trade are known. No Discord, Telegram or support email found. |
| 5 | **OpenAPI text** | The live spec says "Agave 2.2.20"; the validator reports 4.3.2. Fixed in `api/server.js` in this change; needs a deploy. |
| 6 | **Deployed source** | Some live routes (`/far`, `/bot`, `/airdrop`, `/network`, `/stats`) are not in this repository's `explorer/server.js`. The deployed explorer is built from a different tree. |
| 7 | **Caddy configuration** | TLS and host routing on the Hetzner host are done by Caddy; its config is not in the repository. |
| 8 | **`ao.clawdchain.trade`** | Proxied by Cloudflare and returns 404. Purpose unknown. |
| 9 | **Backpack coin label** | Whether Backpack shows "SOL" or "CLAWD" under a custom RPC was not tested in a real install. |
| 10 | **Wallet menu names** | Phantom and Solflare custom-RPC menu paths differ by version. |
| 11 | **Percolator price source** | The network page says Binance/Coinbase/CoinGecko median; the keeper source reads Phoenix and DexScreener. |
| 12 | **`clawd_launch` source** | Program `AC5Pa5KtLsDiCkupD2JfTUHVbZzbRrntGtqCfGqHhdxD` is live but its source was not located (release notes). |
| 13 | **Airdrop referral rules** | The API exposes referral parameters that the page does not describe. |
