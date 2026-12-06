---
title: Changelog
description: Notable changes to Clawd Chain.
---
# Changelog

Dates are when the change landed on the network or in the repository. Sources: `CHANGELOG.md`, `RELEASE.md`, the SDK and the live endpoints.

## Upcoming · Agave 4.4.2

- In-place upgrade of the validator from Agave 4.3.2 to 4.4.2, with the same genesis, ledger and shred version. `getVersion` changes to `solana-core 4.4.2`, feature-set `2681577653`. Wallets need no change. Expect a few minutes of RPC downtime during the switch. Runbook: `UPGRADE-4.4.2.md` in the repository.

## 2026-12-06 · Docs site

- This documentation site (`docs/site`), served at `/docs/` on the main site and built for `docs.clawdchain.trade`.
- `SKILL.md` for agents at the repo root, served at `/SKILL.md`.
- Backpack Wallet listing package prepared in `docs/backpack-listing` (not submitted).

## 2026-12-04 · Post-quantum key registry

- `clawd-pq-key-registry-program` deployed to Clawd Chain at `ArWFpGyeMPSno5dVwcYoHoCuSR2qA8RMHn845AADPWvD` (slot 19,392,805), experimental and unaudited.
- `clawd-chain-sdk` published: Anza's Solana SDK fork plus cluster constants, PQ registry, PQ signatures and Privacy Rings crates.
- Explorer `/sdk` page.

## Faucet amount changes

The faucet amount has changed several times. The repository history shows 5 CLAWD per 24 h (older operations doc), 69 per 12 h (2026-10-23 changelog) and a commit "pour 69,420 CLAWD per claim (was 69)". The live faucet pays 6,942 per 12 h on 2026-12-06. See [Faucet](faucet).

## 2026-10-23 · ORE and Alpenglow release

- **Alpenglow:** Agave 4.3.2 with Alpenglow (SIMD-0326, feature `A1pengvuM6JEcyNuTnMqepBKhwHE3N6PmUrdATGawhJS`) active from epoch 0 on new genesis `BjbvUdJLreJzCfVEQZHi3D4QttNyp3P5mNXEvHw56kBP` (2026-10-22). Programs loaded at the same addresses with the same upgrade authorities.
- **ORE mining:** ORE v3.1.0 ported; program `2QHkgHHPxFUak2MC16QvB6zh7aeKQn1ehEn1sEsTaaCP`, cORE test mint `5e2NA8PVis1QCx3aT5qmdFDW3KFJFnpY7WCf26Ds8XT7`.
- **Explorer:** new `/alpenglow` and `/ore` pages.
- **SVM Kit:** Pulumi `single` and `multi` stacks in `deploy/svmkit` (nothing provisioned).
- **Faremeter x402 gate** in `payments/x402` (tested locally, not public).
- **Firedancer:** plan in `FIREDANCER.md`.
- Ops: `deploy/alpenglow/` and `deploy/hetzner/docker-compose.alpenglow.yml`.

## Release v-next (prepared)

`RELEASE.md` describes a release that syncs the production tree on Hetzner into GitHub (API, explorer, faucet, payments, brain, chain, extension, mint, Shield), adds Hetzner and Fly deploy configs, Percolator and price-keeper services, and a pre-deploy checklist.

## Before 2026-10-22

The chain ran Agave 2.2.20 `solana-test-validator` on genesis `7nu7q65M7dhJu9j6Zo1XkL4VRfMdg8544Xy62KR8TiHY`, first on Railway, then on a dedicated Hetzner host.
