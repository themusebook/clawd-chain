---
title: Post-quantum key registry
description: An experimental on-chain registry where an Ed25519 authority commits to its Falcon-512, SLH-DSA and ML-DSA-44 public keys.
---
# Post-quantum key registry

Solana accounts are secured by Ed25519 keys, and Ed25519 is not post-quantum. The registry lets an authority **anchor its post-quantum public keys on chain now**, while Ed25519 is still safe, so a verifier can later check that a presented PQ key was committed by that authority, ideally from a record written before Ed25519 is at risk.

> [!WARNING]
> **Experimental and unaudited.** The registry stores commitments only and **does not verify PQ signatures on chain**. Every write is authorised by the authority's ordinary Ed25519 signature. The upgrade authority is a hot test wallet (per https://clawdchain.trade/sdk). Do not protect funds with it.

## Deployment

| | |
|---|---|
| Program | `clawd-pq-key-registry-program` |
| Program ID | `ArWFpGyeMPSno5dVwcYoHoCuSR2qA8RMHn845AADPWvD` (executable, upgradeable loader; checked live 2026-12-06) |
| Deployed | 2026-12-04, slot 19,392,805 (per the `/sdk` page) |
| Type | An ordinary upgradeable SBF program. No validator fork. |
| Solana | No deployment on mainnet, devnet or testnet. The wire formats are cluster-agnostic. |
| Source | [clawd-chain-sdk](https://github.com/Solizardking/clawd-chain-sdk) crates `clawd-pq-key-registry-program` and `clawd-pq-key-registry-interface` |

## Schemes

| Scheme id (u16) | Scheme | Public key size |
|---|---|---|
| `0x0001` | FN-DSA-512 / **Falcon-512** | 897 B |
| `0x0010` | SLH-DSA-SHA2-128s | 32 B |
| `0x0011` | SLH-DSA-SHAKE-128s | 32 B |
| `0x0020` | ML-DSA-44 | 1,312 B |

A commitment covers 1 to 8 keys, at most one per scheme, in strictly ascending scheme-id order. FN-DSA-1024 (`0x0002`), XMSS (`0x0030`), LMS (`0x0031`) and Anza Ax (`0x0040`) are reserved and rejected.

## Accounts

One record per authority, at a PDA:

```text
seeds = ["pq-key-registry", authority_pubkey]   program = ArWFpGyeMPSno5dVwcYoHoCuSR2qA8RMHn845AADPWvD
```

```js
// @solana/web3.js
const [record] = PublicKey.findProgramAddressSync([Buffer.from('pq-key-registry'), authority.toBuffer()], programId);
```

Record layout, fixed 120 bytes:

| Offset | Length | Field |
|---:|---:|---|
| 0 | 8 | discriminator `CLWDPQKR` |
| 8 | 1 | version `1` |
| 9 | 1 | key_count `1..=8` |
| 10 | 6 | reserved, zero |
| 16 | 32 | authority (Ed25519 pubkey) |
| 48 | 32 | commitment |
| 80 | 16 | scheme ids, `8 × u16` LE, ascending, zero-padded |
| 96 | 8 | deposit_lamports (u64 LE) |
| 104 | 8 | registered_slot (u64 LE) |
| 112 | 8 | updated_slot (u64 LE) |

## Instructions

Data: Register and Replace are `tag:u8 ‖ commitment:32 ‖ key_count:u8 ‖ key_count × scheme_id:u16 LE`; Remove is `tag:u8` only.

| Tag | Instruction | Accounts | Effect |
|---:|---|---|---|
| 0 | Register | authority (signer, writable, pays) · record PDA (writable) · system program | Creates the record; deposit = rent-exempt minimum for 120 bytes |
| 1 | Replace | authority (signer) · record PDA (writable) | New commitment and scheme list; bumps `updated_slot` |
| 2 | Remove | authority (signer, writable) · record PDA (writable) | Closes the record and refunds its whole balance |

## The commitment

```text
leaf   = SHA256("clawd-pqkr-v1:leaf" ‖ scheme_id:u16 LE ‖ pk_len:u32 LE ‖ pk)
node   = SHA256("clawd-pqkr-v1:node" ‖ left ‖ right)
root   = Merkle root over leaves in ascending scheme order (an odd last node is carried up, never duplicated)
commit = SHA256("clawd-pqkr-v1:root" ‖ authority:32 ‖ key_count:u8 ‖ root)
```

Byte-exact vectors: `vectors/pq-key-registry-v1.json` in the SDK, with a stdlib-only Python checker.

## End-to-end flow

1. **Derive PQ keys** from the wallet's existing 32-byte Ed25519 seed with `clawd-pq-signatures` (HKDF-SHA512 per scheme and index). One seed backup restores every scheme.
2. **Compute the commitment** over 1 to 8 keys: `authority_commitment(&authority, &keys)`.
3. **Register**, signed by the authority's Ed25519 key. Cost is about the refundable rent-exempt deposit for 120 bytes.
4. **Verify off chain:** fetch the record, check an inclusion proof against the stored commitment (`verify_inclusion`), then verify the PQ signature with the scheme's verifier. Both steps are required.

```rust
use clawd_pq_signatures::{PqKeypair, PqSigner, SchemeId, verify};
use clawd_pq_key_registry_interface::{authority_commitment, instruction};

let kp = PqKeypair::derive(&ed25519_seed, SchemeId::SLH_DSA_SHA2_128S, 0)?;
let sig = kp.sign(b"hello")?;
verify(kp.scheme(), &kp.public_key(), b"hello", &sig)?;
let commitment = authority_commitment(&authority.to_bytes(), &[kp.registry_key()])?;
let ix = instruction::register(&authority, commitment, vec![kp.scheme()])?;
```

`clawd-pq-signatures` supports SLH-DSA (default), Falcon-512 (feature `falcon`) and ML-DSA-44 (feature `ml-dsa`). It is experimental and unaudited.

## Formal model

The SDK includes a Lean 4 model of the registry (`formal/PqRegistry`) and a conformance test against the Rust code and vectors (`CLAWD_REQUIRE_LEAN=1 cargo test -p clawd-pq-key-registry-interface --test lean_conformance`). Which properties are machine-checked is listed in the SDK's `docs/FORMAL-VERIFICATION.md`; this site makes no broader claim.

## Wallet support

Wallets such as Backpack do not create or use PQ keys. Today the registry is for developers using the SDK. A wallet integration guide is in the SDK: `docs/PQ-KEY-REGISTRY-INTEGRATION.md`. The project's own Falcon-512 implementation work is not deployed; its status is to verify.

## Related: ML-DSA-65 in the JS chain library

`chain/sign.js` implements FIPS 204 ML-DSA-65 identities in this repository (its tests need Node 24), used by the in-memory Far demo. It is separate from the on-chain registry.
