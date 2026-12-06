---
title: SDK (Rust and JS)
description: The clawd-chain-sdk Rust crates and the JavaScript helpers for Clawd Chain.
---
# SDK (Rust and JS)

## Rust: clawd-chain-sdk

https://github.com/Solizardking/clawd-chain-sdk is Anza's [Solana SDK](https://github.com/anza-xyz/solana-sdk) (fork of commit `916c242f`, all upstream crates unmodified) plus Clawd Chain crates. Licence: Apache-2.0, as upstream.

> [!WARNING]
> Experimental. The post-quantum crates are unaudited and nothing on the live chain verifies PQ signatures yet.

| Crate | What it is | Status |
|---|---|---|
| `clawd-chain-cluster` | Genesis hash, shred version, feature set, endpoints, validator keys, faucet constants, exact CLAWD ⇄ lamport formatting and parsing | Stable data, no network calls |
| `clawd-pq-key-registry-interface` | PQ registry wire format: scheme ids, commitment, inclusion proofs, instructions, 120-byte record, PDA, reference processor | Experimental |
| `clawd-pq-key-registry-program` | The registry as an upgradeable SBF program; stores commitments only | Live on Clawd Chain, experimental, unaudited |
| `clawd-pq-signatures` | `PqSigner` trait, `verify()`, HKDF-SHA512 key derivation from an Ed25519 seed; SLH-DSA (default), Falcon-512 (`falcon`), ML-DSA-44 (`ml-dsa`) | Experimental, unaudited |
| `clawd-privacy-rings` | Typed models and a blocking client (`http` feature) for the Helius Solana Privacy Rings indexer | Works against Helius mainnet; no Clawd Chain indexer exists |

### Build and test

```bash
git clone https://github.com/Solizardking/clawd-chain-sdk.git && cd clawd-chain-sdk
cargo check --workspace
cargo test -p clawd-chain-cluster -p clawd-pq-key-registry-interface -p clawd-pq-key-registry-program
cargo test -p clawd-pq-signatures --features all-schemes
python3 scripts/clawd/check_vectors.py
```

The toolchain is pinned by `rust-toolchain.toml` (Rust 1.97.1). Workspace MSRV stays 1.89.0 so on-chain crates build with Solana platform-tools. The `file-download` crate links OpenSSL.

### Example

```rust
use clawd_chain_cluster::{format_clawd_with_symbol, parse_clawd, ENDPOINTS, GENESIS_HASH};

let lamports = parse_clawd("68.55")?;                  // 68_550_000_000
println!("{}", format_clawd_with_symbol(lamports));     // "68.55 CLAWD"
assert!(clawd_chain_cluster::is_clawd_chain_genesis("BjbvUdJLreJzCfVEQZHi3D4QttNyp3P5mNXEvHw56kBP"));
```

Post-quantum usage: [Post-quantum key registry](pq-registry). SDK docs: `docs/POST-QUANTUM-PLAN.md`, `docs/PQ-KEY-REGISTRY-INTEGRATION.md`, `docs/PRIVACY-RINGS.md`, `docs/FORMAL-VERIFICATION.md`.

## JavaScript and TypeScript

There is **no separate Clawd Chain npm package**. Clawd Chain is wire-compatible with Solana, so use the standard libraries with the Clawd Chain RPC:

```js
// @solana/web3.js v1
const { Connection } = require('@solana/web3.js');
const conn = new Connection('https://rpc.clawdchain.trade', { wsEndpoint: 'wss://rpc.clawdchain.trade' });
```

```ts
// @solana/kit
import { createSolanaRpc, createSolanaRpcSubscriptions } from '@solana/kit';
const rpc = createSolanaRpc('https://rpc.clawdchain.trade');
const rpcSubscriptions = createSolanaRpcSubscriptions('wss://rpc.clawdchain.trade');
```

Metaplex Umi works the same way (`createUmi('https://rpc.clawdchain.trade')`), because Core, Candy Machine, Token Metadata and the agent programs are on chain.

### In-repo JS helpers (`chain/`)

The `clawd-chain` repository includes CommonJS helpers used by the services and tests. They are not published to npm; import them from a checkout.

| Module | What it does |
|---|---|
| `chain/nft.js` | Metaplex Core NFTs: `createNft`, `fetchNft`, `updateNft`, `transferNft`, `burnNft` |
| `chain/token.js` | Token-2022 fungible mint with on-mint name and symbol, plus transfers |
| `chain/agent.js` | Agent register, read, delegate, revoke, and a one-time token bind |
| `chain/public-mint.js` | Public mint rules: any wallet can mint until the cap or close |
| `chain/market.js` | Bonding-curve trades that migrate into a constant-product AMM |
| `chain/assets.js`, `chain/names.js` | Holdings with token names, parsed transfers |
| `chain/anchor.js`, `chain/asset-program.js` | In-memory Anchor-compatible runtime and a modelled asset program ([details](anchor-runtime)) |
| `chain/sign.js` | FIPS 204 ML-DSA-65 identities |
| `chain/far.js` | Far protocol demo: named accounts, scoped keys, receipts (in memory) |
| `chain/shield.js` | Local shielded pool model; Groth16 proofs checked with snarkjs |
| `chain/vault.js`, `chain/compress.js`, `chain/permanence.js`, `chain/attest.js`, `chain/relayer.js` | Lock-and-release vault, Merkle-compressed accounts, content-addressed logs, attestation checks |
| `lib/payments.js`, `lib/metadata.js`, `lib/agent-doc.js`, `lib/priority-fee.js` | Pure x402/MPP rules, metadata and agent-document checks, a priority-fee estimate from `getRecentPrioritizationFees` |

```bash
npm install
CLAWD_RPC=http://127.0.0.1:8899 node --test test/nft.test.js   # needs a local validator with the programs loaded
npm test                                                     # unit tests; Node 24 (see .nvmrc)
```
