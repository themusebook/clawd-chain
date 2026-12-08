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

## Brand record

Recorded from the LeanChain announcement (2026-12-08), completing the brand definition begun above.

### Palette

| Color | Hex |
| --- | --- |
| Lean Purple | #9945FF |
| Proof Green | #14F195 |
| Carbon | #090909 |
| Titanium | #DBDBDB |

### Website

Proposed: leanchain.clawdcompute.us. Proposed only — no domain or service has been deployed.

### Announced component list

The announcement names eight components: LeanChain Core, LeanChain Client, LeanChain Verifier, LeanChain Prover, LeanChain Block-0, LeanChain Forge, LeanChain SDK and LeanChain Molt. The component table above remains the status of record. Of the announced names, LeanChain Core, LeanChain Forge and LeanChain Molt are proposed only and are not yet specified; no component status is changed by this record.
