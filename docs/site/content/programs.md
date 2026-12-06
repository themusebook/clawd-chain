---
title: Programs on chain
description: Every program address on Clawd Chain, checked executable against the live RPC.
---
# Programs on chain

Every address below was read with `getMultipleAccounts` on 2026-12-06: each program account exists, is executable and is owned by the upgradeable BPF loader (`BPFLoaderUpgradeab1e11111111111111111111111`).

## Loaded at genesis

The Metaplex and agent programs are cloned from Solana mainnet when a new genesis is created (`start.sh` / `deploy/alpenglow`). SPL Token and Token-2022 are built into the validator.

| Program | Address |
|---|---|
| Metaplex Core | `CoREENxT6tW1HoK8ypY1SxRMZTcVPm7R94rH4PZNhX7d` |
| Core Candy Machine | `CMACYFENjoBMHzapRXyo1JZkVS6EtaDDzkjMrmQLvr4J` |
| Core Candy Guard | `CMAGAKJ67e9hRZgfC5SFTbZH8MgEmtqazKXjmkaJjWTJ` |
| Token Metadata | `metaqbxxUerdq28cj1RbAWkYQm3ybzjb6a8bt518x1s` |
| SPL Token | `TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA` |
| Token-2022 | `TokenzQdBNbLqP5VEhdkAS6EPFLC1PHnBqCXEpPxuEb` |
| Agent Identity | `1DREGFgysWYxLnRnKQnwrxnJQeSMk2HmGaC6whw2B2p` |
| Agent Tools | `TLREGni9ZEyGC3vnPZtqUh95xQ8oPqJSvNjvB7FGK8S` |
| Genesis (Metaplex) | `GNS1S5J5AspKXgpjz6SvKL66kPaKWAhaGRhCqPRxii2B` |
| Wrapped native mint (account, not a program) | `So11111111111111111111111111111111111111112` (9 decimals) |

## Clawd Chain programs

| Program | Address | Notes |
|---|---|---|
| PQ Key Registry | `ArWFpGyeMPSno5dVwcYoHoCuSR2qA8RMHn845AADPWvD` | Experimental, unaudited. [Docs](pq-registry) |
| Shield (`clawd_shield`) | `2AMyS5oLqvh2j4We5EUe9cHryd2vrCuVSdZtsZrP2PVH` | Testnet, unaudited, dev trusted setup. [Docs](shield) |
| Launchpad v2 | `7xNWgfCr3ckt8hwEHT8KXDXS6HWPeat25LSJ17A8GJ5K` | New coins. [Docs](launch) |
| Launchpad AMM | `6Bayf1z8ZmhWDPbfdrHAVRkFD9yUn4LHAQKijfEpopy3` | Constant product, 0.30% fee |
| `clawd_launch` (older coins) | `AC5Pa5KtLsDiCkupD2JfTUHVbZzbRrntGtqCfGqHhdxD` | Source not located in the repo (release notes); to verify |
| Launch legacy | `8urHiHAX9f3QhWndFQ4xNxFnpXJDovk6qEK6mpGp9mx3` | Reported by `/api/airdrop` |
| `clawd_amm` | `79Y18fL6zUDEuiBVCMYy9wsAheoGJifmJ22oCfvXecRT` | In `programs.manifest` |
| Percolator wrapper | `6Grr3eyuJVME5gDbeT6g6Q3pojQGSuSDaEmHDM7QYhzx` | Private source. [Docs](percolator) |
| Percolator stake | `85rgQvJsqVq5gF9TPMtxmPQaoVMGK1wd6qx1FZqfXk5q` | Insurance pool |
| Percolator NFT | `GDaUkuhbErfBuL92oV93bWWHEVn9NF7pRNikSeq6nHLR` | Position NFTs (Token-2022) |
| ORE (test) | `2QHkgHHPxFUak2MC16QvB6zh7aeKQn1ehEn1sEsTaaCP` | Port of ORE v3.1.0. [Docs](ore) |
| ORE noop | `EHLnnhgdE1tq4bvLaTUaqs6bbmMMT6q88t1ZxDxLcwts` | Used by `mine` for proof authentication |
| SIMD Money (prototype) | `G5jpaNX33M5d93BNorL5MxMWbazYBoLK1YCBK4koyHE7` | Stake-weighted oracle money and term notes prototype; see `docs/simd-money.md`. Not individually checked live. |

## Tokens

| Token | Address |
|---|---|
| cORE (ORE test mint, 11 decimals, max supply 5M, no value) | `5e2NA8PVis1QCx3aT5qmdFDW3KFJFnpY7WCf26Ds8XT7` |

## Deploy your own program

```bash
solana config set --url https://rpc.clawdchain.trade
cargo build-sbf
solana program deploy target/deploy/<program>.so
```

Fund the deployer from the [faucet](faucet). A new genesis loads programs at their existing addresses with `solana-test-validator --upgradeable-program <ID> <file.so> <AUTHORITY>`; see `deploy/alpenglow/programs.manifest`. A chain reset can remove programs that are not in that manifest.
