---
title: Anchor-compatible runtime
description: What the Anchor-compatible runtime in the Clawd Chain repository is, and what it is not.
---
# Anchor-compatible runtime

The repository ships `chain/anchor.js`, described in its header as an **"In-memory Anchor runtime for the clawd chain."** It is a JavaScript test harness that follows Anchor's conventions so program logic can be modelled and tested quickly. It is **not** a program deployed on Clawd Chain, and it does not change how the validator runs programs.

> [!NOTE]
> Clawd Chain runs standard Agave, so real Anchor programs built with `anchor build` / `cargo build-sbf` deploy and run on it exactly as on Solana. The in-memory runtime is a separate testing tool. If "Anchor layer" is meant to refer to something beyond these two, that is to verify.

## What the in-memory runtime implements

From `chain/anchor.js` and its tests (`test/anchor.test.js`):

- **Discriminators** are the first 8 bytes of `sha256("global:<name>")` for instructions and `sha256("account:<Name>")` for accounts, matching published Anchor vectors.
- **PDAs** derived with `PublicKey.findProgramAddressSync`; a mismatched address is rejected.
- **Account init** with size checks; an init smaller than the encoded account fails closed.
- **CPI** between modelled programs, with signer checks on CLAWD transfers.
- **Atomic rollback:** a failed instruction, including a failed CPI, restores every account, the clock and the log.
- **Rent** modelled as 128 + 3,480 lamports per byte for rent exemption.
- **IDL** output with instruction discriminators, account types and PDA seeds.
- Lamports on these modelled accounts are CLAWD.

## The asset program built on it

`chain/asset-program.js` is "defined only through the in-memory Anchor runtime". Its tests cover fungible metadata, CLAWD transfers, freeze and immutable metadata, hybrid swaps and launch pools that crank collected lamports and pay integer shares. It is a model, not an on-chain program.

## Run the tests

```bash
nvm use 24 && npm ci
node --test test/anchor.test.js
```

## Real Anchor programs on Clawd Chain

- `clawd-shield-main/` in the repository is an Anchor project for the Shield program (`2AMyS5oLqvh2j4We5EUe9cHryd2vrCuVSdZtsZrP2PVH`), built with `cargo build-sbf`.
- Deploy your own Anchor program with the Solana CLI pointed at `https://rpc.clawdchain.trade` and a wallet funded from the [faucet](faucet):

```bash
anchor build
solana program deploy target/deploy/<program>.so -u https://rpc.clawdchain.trade
```

Note that `getProgramAccounts` is disabled on the public RPC, so clients that rely on it (including Anchor's `program.account.<name>.all()`) need your own RPC node.
