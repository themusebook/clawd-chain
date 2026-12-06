---
title: Shield
description: Private CLAWD transfers with zero-knowledge notes on Clawd Chain (testnet, unaudited).
---
# Shield

https://shield.clawdchain.trade lets you shield CLAWD into zero-knowledge notes, send privately to a shielded address and withdraw to any wallet through a relayer.

> [!WARNING]
> **Testnet, unaudited, DEV trusted setup (not a ceremony).** CLAWD has no value. Your shielded key lives in the browser's local storage: back it up. Do not use with anything of value.

| | |
|---|---|
| Program | `2AMyS5oLqvh2j4We5EUe9cHryd2vrCuVSdZtsZrP2PVH` |
| Proof system | Groth16 on BN254, proofs generated in your browser |
| Notes | `Poseidon(amount, pubKey, blinding, asset)`, 2-in / 2-out |
| Tree | Poseidon Merkle tree, depth 20 |
| Caps | 100 CLAWD per deposit, 10,000 CLAWD pool total |
| Source | `clawd-shield-main/` (Anchor program and circuits) |

## How it works

A note is a leaf in the Merkle tree. Spending proves you know a note in the tree and reveals only its nullifier, which the program records so the note cannot be spent twice. Recipient, amount, fee and encrypted notes are hashed into the proof, so a relayer cannot redirect a withdrawal. Amounts inside the pool are hidden; deposits and withdrawals show public amounts.

## API

| Method | Path | Returns |
|---|---|---|
| `GET` | `/api/stats` | Program, pool, vault, TVL, leaves, nullifiers, caps |
| `GET` | `/api/commitments?from=0` | Note commitments and encrypted notes |
| `GET` | `/api/nullifiers` | Spent nullifiers |
| `GET` | `/api/txs` | Pool transactions |
| `GET` | `/api/relayer` | Relayer address, minimum fee, balance |
| `POST` | `/api/relay` | Submit a withdrawal through the relayer |
| `GET` | `/llms.txt` | Summary for agents |

{{live:shield-stats.json}}

{{live:shield-relayer.json}}

The old pool was reset; 1.99 test CLAWD left in it stays stuck (wallet README).
