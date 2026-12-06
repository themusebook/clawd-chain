---
title: Percolator perps
description: Test perpetual futures and an insurance-pool stake on Clawd Chain.
---
# Percolator perps

https://percolator.clawdchain.trade launches perpetual markets on Clawd Chain and lets you trade them against a house LP with **test cUSD**. Positions can be wrapped into transferable Token-2022 NFTs.

> Credit: Percolator is forked from [aeyakovenko/percolator](https://github.com/aeyakovenko/percolator) via [dcccrypto](https://github.com/dcccrypto). The Clawd Chain build's source is private; IDs and docs are public.

> [!WARNING]
> Test assets only, **not audited**, chain state may be reset.

| Program | Address |
|---|---|
| Wrapper (trading) | `6Grr3eyuJVME5gDbeT6g6Q3pojQGSuSDaEmHDM7QYhzx` |
| Stake (insurance pool) | `85rgQvJsqVq5gF9TPMtxmPQaoVMGK1wd6qx1FZqfXk5q` |
| Position NFT | `GDaUkuhbErfBuL92oV93bWWHEVn9NF7pRNikSeq6nHLR` |

## Try it

1. Get CLAWD for fees from the [faucet](faucet), or use **Get CLAWD from faucet** in the app.
2. Click **Get test cUSD**.
3. **Open account** (one click creates your trader account on the market).
4. **Deposit** cUSD as margin.
5. Pick a size and go **Long** or **Short**; close any time.
6. **Stake** cUSD into the insurance pool for LP tokens; withdrawals unlock after a 10-slot cooldown.

Creating a market records the launch on chain (fee 0.001 CLAWD plus rent) and provisions a market with an insurance pool and NFT registry. The app keeps a browser keypair; you can import your Clawd wallet phrase to use the same address.

Prices: a read-only keeper (`keeper/`) pushes index prices; the network page describes it as the median of Binance, Coinbase and CoinGecko every 15 s, while the keeper source reads Phoenix `allMids` for SOL/BTC and DexScreener for CLAWD. Which is current is to verify. Full write-up with proof transactions: `docs/percolator.md`.
