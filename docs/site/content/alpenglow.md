---
title: Alpenglow consensus
description: Clawd Chain runs Agave 4.4.2 with Alpenglow (SIMD-0326) active from slot 0.
---
# Alpenglow consensus

On **2026-10-22** Clawd Chain moved to **Agave 4.3.2** with **Alpenglow** consensus active from epoch 0 on a new genesis, `BjbvUdJLreJzCfVEQZHi3D4QttNyp3P5mNXEvHw56kBP`. The validator was later upgraded in place to Agave 4.4.2 on the same genesis and ledger (see `UPGRADE-4.4.2.md`). Live counters: https://clawdchain.trade/alpenglow.

## What Alpenglow is

Alpenglow is a consensus protocol for Solana proposed by Anza researchers and specified in SIMD-0326. It retires TowerBFT and Proof-of-History from the core consensus path and introduces two components:

- **Votor**: voting and finalisation. Per Anza, a block is finalised in one round of voting if 80% of stake participates, or in two rounds if only 60% of stake is responsive.
- **Rotor**: block propagation. It refines Turbine's erasure-coded approach, uses node bandwidth in proportion to stake and relays through a single layer of nodes instead of Turbine's multi-layer tree.

The design aims for much faster, deterministic finality than TowerBFT. Clawd Chain publishes **no benchmark numbers of its own**; use the live counters.

## What it means on Clawd Chain

| | |
|---|---|
| Feature gate | `A1pengvuM6JEcyNuTnMqepBKhwHE3N6PmUrdATGawhJS`, active from slot 0 (feature account read live) |
| Validator | Agave 4.4.2, started as `solana-test-validator --alpenglow` (see `deploy/alpenglow/`) |
| Also active from slot 0 | Transaction v1 (SIMD-0385, 4,096-byte transactions), per the SDK README (read 2026-12-04) |
| Programs | Reloaded into the new genesis at the **same addresses** with the same upgrade authorities |
| Votes | Not on-chain transactions, so "user TPS" on https://clawdchain.trade/network counts only real transactions |

The `/alpenglow` page shows the processed slot, the finalised slot and the finality lag in slots, refreshed from the RPC every few seconds.

## Check it yourself

```bash
solana -u https://rpc.clawdchain.trade feature status A1pengvuM6JEcyNuTnMqepBKhwHE3N6PmUrdATGawhJS
solana -u https://rpc.clawdchain.trade genesis-hash
```

Local smoke test from the release notes (no Docker needed):

```bash
solana-test-validator --alpenglow --ledger /tmp/ag --rpc-port 18899 --quiet &
solana -u http://127.0.0.1:18899 feature status A1pengvuM6JEcyNuTnMqepBKhwHE3N6PmUrdATGawhJS   # active since epoch 0
```

## Wallets after the reset

Balances and tokens from the previous genesis were not carried over automatically; the `/alpenglow` page says they are "being restored separately". If a wallet cached the old network, remove the custom RPC and add it again.

## Operator notes

- Agave 4.3 panics (`assertion failed: io_uring_supported()`) under Docker's default seccomp profile; the Alpenglow compose overlay sets `security_opt: seccomp=unconfined` (from `deploy/alpenglow/RESET-RUNBOOK.md`).
- Reset runbook: `deploy/alpenglow/RESET-RUNBOOK.md`. Program list: `deploy/alpenglow/programs.manifest`.

## Roadmap: Firedancer

Firedancer (full client) supports Alpenglow from v26.10.2. Clawd Chain plans to run Firedancer validators alongside Agave once a cluster-grade genesis exists; `solana-test-validator` is single-node and cannot take outside voters. Frankendancer is out of scope because its support ends with Alpenglow. Firedancer's minimum hardware (24 cores, 256 GB RAM, 2 TB NVMe) exceeds the current host (12 cores, about 22 GB). Plan: `FIREDANCER.md`. Nothing is provisioned yet.
