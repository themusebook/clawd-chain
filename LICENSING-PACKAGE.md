# LeanChain Licensing Package — PREP ONLY, NOT ACTIVATED

Draft intellectual-property file set for **LeanChain by Solana Clawd**,
prepared locally for review. Nothing here is in effect. The copyright owner
was designated by the project owner on 2026-12-08 as **Solana Clawd**, and
that name now appears wherever the documents name the owner.

## Hard blockers before activation

1. **Attorney review.** The Contributor Assignment Agreement
   (`CONTRIBUTOR-AGREEMENT.md`) and the trademark policy (`TRADEMARKS.md`)
   must be reviewed by an intellectual-property attorney before anyone is
   asked to sign or rely on them. (The former first blocker — identifying the
   legal copyright owner — was resolved on 2026-12-08: Solana Clawd.)

Two further limits apply no matter what is signed later:

- **A CAA cannot reach back.** It covers contributions made after it is
  signed. Contributions already accepted — by anyone other than the owner
  themselves — need separate, individual assignments if ownership of them is
  wanted. A policy document alone transfers nothing retroactively.
- **Apache 2.0 grants already made are irrevocable.** Code already released
  under Apache 2.0 (or MIT, in the case of lean-prover) stays available under
  that license forever, to everyone, including competitors. Owning the
  copyright does not revoke permissions already granted; it only controls
  future releases and code not yet distributed.

## Files in this package

| File | What it is | Status |
|---|---|---|
| `LICENSE` | Full, unmodified Apache License 2.0 text (canonical text; copy verified against the copy shipped in clawd-chain-sdk) | Final text, ready |
| `NOTICE` | Attribution stub naming the owner (Solana Clawd) and key upstream attributions (Anza/Solana, lean-svm, MidTermDev kit) | Draft |
| `COPYRIGHT.md` | Public copyright statement for LeanChain | Draft |
| `CONTRIBUTING.md` | Contribution policy: signed agreement required before merge; upstream code keeps upstream licenses; DCO sign-off is **not** a substitute for the CAA | Draft |
| `CONTRIBUTOR-AGREEMENT.md` | Copyright **Assignment** Agreement (not a mere license CLA): assigns eligible original contributions to the owner, with a broad license-back to the contributor, upstream/pre-existing exclusions, and an Apache-2.0-consistent patent grant | **DRAFT — pending attorney review** |
| `TRADEMARKS.md` | Trademark policy for LeanChain / Solana Clawd / Clawd: nominative use allowed, no implied endorsement, no product names without permission | Draft |
| `COMMERCIAL-LICENSE.md` | Stub noting proprietary editions/services may be offered for owner-controlled code; Apache 2.0 grants unaffected | Stub |
| `LICENSE-BSL-1.1.md` | Business Source License 1.1 (canonical MariaDB text, parameterized) for designated proprietary components: non-production use free, Additional Use Grant permits production use except offering the work as a competing hosted verification/proving/SVM service; converts to Apache 2.0 on the Change Date. Licensor named (Solana Clawd); Change Date and grant scope remain open decisions | **DRAFT — parameters unset, pending counsel** |
| `CONTRIBUTOR-REWARDS.md` | Paid-contribution program: $CLAWD bounties for proofs, verification, and labeled issues, paid only on machine-verified acceptance (kernel verdict, axiom audit, statement-hash match), claimed-then-verified flow, transaction signature as public receipt | **DRAFT — amounts, funding wallet, caps unset** |
| `SECURITY.md` | Private vulnerability-disclosure policy stub (no public issues for vulnerabilities) | Stub |
| `.github/PULL_REQUEST_TEMPLATE.md` | PR template with original-vs-upstream declaration and contributor-agreement checkbox | Draft |
| `.github/workflows/contributor-agreement.yml` | CLA-Assistant-style merge-gate workflow | **Sketch only — not tested or deployed** |

## Per-repository strategy (from the project plan)

| Repository | Strategy |
|---|---|
| LeanChain (clawd-chain) | Apache 2.0 + CAA |
| Clawd Chain SDK (clawd-chain-sdk) | Preserve upstream license (Apache 2.0, Anza) + CAA for original contributions |
| Clawd Chain Wallet (clawd-wallet) | Apache 2.0 + CAA |
| Clawd Chain X1 | Preserve upstream license + CAA for original contributions |
| Lean Solana Kit fork (lean-solana-kit) | Preserve upstream license (Apache 2.0; MidTermDev / lean-svm) |
| LeanChain Block-0 | Apache 2.0 + CAA |
| LeanChain Prover (lean-prover) | Open-source core + optional commercial services |
| Clawd Compute hosted infrastructure | Proprietary components where permitted |

Upstream code can never be claimed: existing Solana, Agave, lean-svm, and
Lean Solana Kit copyrights stay with their holders, and their notices and
license obligations must be preserved in every fork and modification.

## Current license state (audit, 2026-12-08)

Verified by direct read of each repository's root (GitHub API) and, where a
local clone already existed, the clone's files.

| Repo | LICENSE today | NOTICE / COPYRIGHT | CONTRIBUTING | Origin |
|---|---|---|---|---|
| themusebook/clawd-chain | **None** | None | None | Original (not a GitHub fork) |
| Solizardking/clawd-chain-sdk | **Apache-2.0** (upstream Anza text) | NOTICE ✓ (fork attribution: anza-xyz/solana-sdk @ 916c242f; "Copyright 2026 Clawd Chain developers") | None | Manual fork of anza-xyz/solana-sdk; upstream crates unmodified + original `clawd-*` crates |
| Solizardking/clawd-wallet | **None** | THIRD_PARTY_NOTICES.md ✓; SECURITY.md ✓ | None | Original |
| Solizardking/lean-solana-kit | **Apache-2.0** | NOTICE ✓ ("Copyright 2026 MidTermDev and contributors"; built with lean-svm, Apache-2.0; a program file derives from lean-svm's Examples/Amm.lean) | None | Derivative of MidTermDev's kit + lean-svm material |
| Solizardking/lean-prover | **MIT** (Copyright (c) 2026 Solizardking) | None | None | Original |
| Solizardking/solana-protocol-spec | **None** | None (GOVERNANCE.md present) | CONTRIBUTING.md ✓; SECURITY.md ✓ | Original |

### Audit findings that complicate the plan

1. **lean-prover is MIT, not Apache 2.0.** MIT has no patent grant, which is
   one of the reasons the plan prefers Apache 2.0. The copyright holder can
   license future releases under Apache 2.0, but every copy already
   distributed under MIT keeps its MIT rights permanently. Decide explicitly
   whether the Prover's "open-source core" means staying MIT or moving to
   Apache 2.0 for future versions — the strategy table should not silently
   assume Apache.
2. **lean-solana-kit is mostly not the project's to assign.** Its NOTICE
   names MidTermDev and contributors as copyright holders and lean-svm
   (Anatoly Yakovenko) as the compiler source. A CAA on this repo can only
   ever cover the maintainer's own original additions; the "preserve
   upstream" strategy is not a preference here, it is the only option. The
   upstream NOTICE must survive any file changes.
3. **clawd-chain-sdk's single LICENSE is the upstream Apache 2.0 text.** That
   is correct and should stay. The CAA's value there is limited to the
   original `clawd-*` crates and other original additions — the NOTICE
   already draws exactly that line (fork point 916c242f, upstream crates
   unmodified).
4. **clawd-chain and clawd-wallet have no license at all.** Until a LICENSE
   lands they are all-rights-reserved by default: nobody outside the owner
   has permission to use, copy, or fork them, which cuts against the
   open-ecosystem goal. The upside: there are no existing public grants to
   unwind, so adopting Apache 2.0 + CAA there is a clean start — except for
   any outside contributions already merged, which a new CAA still cannot
   reach retroactively.
5. **solana-protocol-spec is unlicensed.** It is a specification document,
   not software; if it is adopted into the LeanChain framework, choose
   deliberately (Apache 2.0 is workable; a Creative Commons license is the
   other common choice for specs). Its existing CONTRIBUTING.md predates any
   CAA and does not mention one.
6. **GitHub's license metadata did not surface a license for any of the six
   repos** in search results, including the three that do have LICENSE
   files. File presence was verified by direct read, so this is a metadata /
   detection gap, not missing files — worth a check on each repo's About
   sidebar when the files are eventually updated, since downstream tooling
   (and contributors) rely on that detection.
