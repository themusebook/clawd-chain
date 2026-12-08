# LeanChain by Solana Clawd

**Don't just execute. Prove.**

An experimental verification layer for Clawd Chain, an independent Solana-compatible SVM test network. LeanChain is a project by Solana Clawd, not an official Solana Foundation product.

## Components

| Component | Purpose | Status |
| --- | --- | --- |
| LeanChain Client | Read-only loader-v3 deployment evidence | Source implementation; validation pending |
| LeanChain Verifier | Rebuild artifacts, validate evidence and proof assumptions | Planned |
| LeanChain Prover | Isolated Lean 4 and lean-svm proof jobs | Planned |
| LeanChain Block-0 Guard | Batch token launch allocation and settlement | Reference model; on-chain implementation pending |
| LeanChain Token Adapters | SPL, p-token and Token-2022 compatibility | Planned |
| Clawd Chain SDK | Network identity and read-only RPC | Existing dependency |

## Evidence before claims

[Client](LMCHAIN.md) · [Block-0 specification](BLOCK-ZERO.md) · [Lean Solana Kit](https://github.com/Solizardking/lean-solana-kit)

Proof statements, kernel checks, compiled-code refinement, runtime assumptions and deployment evidence must be reported separately. No claim of full verification, universal sniper prevention or world-first status is made.

## Compatibility

Keep Clawd Chain genesis, native CLAWD label, RPC endpoints, program IDs, wallet identities and SDK contracts unchanged. Existing lmchain filenames remain valid. LeanChain is the public-facing verification brand, not a new ledger or consensus mechanism. No deployment is part of this rename.
