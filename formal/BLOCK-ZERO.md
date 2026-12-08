# LeanChain Block-0 Guard — by Solana Clawd

Experimental specification, not deployed. Block-0 means first eligible launch slot, not chain genesis.

## Launch protocol
Escrow deposits in a fixed slot window; no immediate fills. Freeze the aggregate demand at close. Allocate pro rata using integer floor; refund unused deposits and explicitly account for rounding dust. Claims must be single-use. No privileged early purchases. Wallet caps are not Sybil resistance. Censorship, validator ordering, external pools and multi-wallet participation remain possible.

## Token adapters
Classic SPL / p-token: enforce launch rules inside the pool and escrow program. Verify actual deployed token binary and feature activation; do not assume mainnet activation applies here.
Token-2022: same pool rules, optional disclosed transfer hook for compatible mints. Reject unsupported extensions initially (including transfer fees and arbitrary hooks); never silently introduce freeze or permanent delegate powers. No claim of protection for external venues.

## LeanChain verifier and prover
Use Solizardking/lean-solana-kit and its pinned Lean/lean-svm toolchain after checking compatibility. For each program collect genesis, program ID, loader, program-data address, deployment slot, executable SHA-256, source commit, compiler revision, theorem names, assumptions and proof status. Independently rebuild and kernel-check; compare deployed bytes using trusted RPC sources. Distinguish source theorem, bytecode refinement, CPI assumptions, differential tests and deployed binary match. Never treat an RPC assertion or a receipt as proof. Invalidate receipts after upgrades.
Prover runs isolated jobs without wallet keys, with resource limits. Verifier client is read-only; SDK provides network identity checks. No automatic signing or deployment.

## Gates
Initial BlockZero.lean is an unexecuted pure model only. Prove aggregate conservation, order independence, per-wallet cumulative cap, single claim, refund solvency, authorization, integer overflow and CPI effects before implementing settlement. Test adversarial ordering, duplicate claims, account substitution, unsupported extensions, and failed CPI in LiteSVM. Then attempt bytecode refinement with lsk prove; report NOT PROVEN if unsupported. No world-first claim without independent evidence.
