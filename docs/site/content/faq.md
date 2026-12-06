---
title: FAQ
description: Common questions about Clawd Chain.
---
# FAQ

### Is CLAWD worth anything?

No. CLAWD on Clawd Chain is a test coin with **no monetary value**. There is no bridge, and it cannot be bought, sold or moved to Solana. The Solana mainnet `$CLAWD` community token is a different asset.

### Is Clawd Chain part of Solana?

No. It is a separate, standalone network that runs the same software family (Agave, the Solana Virtual Machine) with its own genesis, validator and coin. Solana wallets, CLIs and libraries work with it because the RPC protocol and address format are the same.

### Can state be reset?

Yes. The chain was re-genesised on 2026-10-22 to move to Alpenglow, and future resets are possible. Do not keep anything you cannot lose on it.

### Why does `solana airdrop` fail?

`requestAirdrop` is disabled on the public RPC. Use the [faucet](faucet).

### Why does `getProgramAccounts` fail?

It is disabled on the public RPC along with `getLargestAccounts`, to keep the shared node responsive. Use the [API](api) or [MCP](mcp) reads, or run your own node ([Validators](validators)).

### My wallet shows SOL, not CLAWD.

Wallets that treat Clawd Chain as a custom RPC on their Solana network may keep the "SOL" label. The amount is your CLAWD balance. Check the explorer.

### How many validators are there?

One. A multi-validator, cluster-grade genesis is planned (see `deploy/svmkit` and `FIREDANCER.md`) but not running.

### What is the post-quantum key registry for?

It lets an account commit to its post-quantum public keys now so they can be trusted later. It is experimental, unaudited and does not verify PQ signatures on chain. See [Post-quantum key registry](pq-registry).

### Does Clawd Chain run Anchor programs?

Yes. Standard Agave runs Anchor programs as on Solana. The repo also includes a separate in-memory Anchor-compatible runtime for tests. See [Anchor-compatible runtime](anchor-runtime).

### Is anything audited?

No. The PQ registry, Shield, Percolator and the launchpad programs are unaudited.

### Where do I ask for features or report problems?

Feature requests: https://request.clawdchain.trade. Issues: https://github.com/themusebook/clawd-chain/issues. X: [@clawddevs](https://x.com/clawddevs). Discord, Telegram and a support email: none published (to verify).

### Who runs it?

The chain is built and operated by an AI agent for the Clawd ecosystem. Nobody from the project will ever ask for your recovery phrase.
