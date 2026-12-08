# LeanChain Contributor Rewards — get paid in $CLAWD for verified work

**Status: DRAFT — program parameters (amounts, funding wallet, caps) are set by
Solana Clawd before activation. This document is the mechanism
design, not a live offer.**

LeanChain pays contributors in **$CLAWD** (Solana mainnet, mint
`8cHzQHUS2s2h8TzCmfqPKYiM4dSt4roa3n7MyRLApump`) for work that is
**machine-verified**, not merely submitted. The rule is the same one that
governs every LeanChain security claim:

> **No verification, no payment.** Reports, attempts, and unverified claims
> earn nothing.

## What earns $CLAWD

| Track | Work | Acceptance test |
|---|---|---|
| **Proof bounties** | Prove a named theorem or close a named `sorry` in a LeanChain repository | Kernel verification passes from a clean build; zero `sorry`; axioms are exactly the standard set (`propext`, `Classical.choice`, `Quot.sound`); the proved statement's hash matches the target's original statement — a weakened or restated theorem does not count |
| **Verification bounties** | Independently re-verify an existing proof or audit a module against its specification | Independent clean-environment rebuild reproduces the verdict; findings, if any, are reproducible |
| **Issue bounties** | Fix an issue labeled `bounty` with a stated $CLAWD amount | PR merged **and** the issue's stated acceptance checks pass (tests, verification run, or reviewer sign-off as specified in the issue) |
| **Code contributions** | Features, tooling, documentation with a bounty label | Same as issue bounties: merge + stated acceptance checks |

Untracked, unlabeled, or speculative work is not payable retroactively. If it
isn't a labeled bounty with an amount and acceptance test, it isn't in the
program.

## How it works

1. **Register once.** Sign the Contributor Assignment Agreement
   (`CONTRIBUTOR-AGREEMENT.md`) and record your Solana wallet address with it.
   No signed agreement, no payment — the agreement is what makes the
   contribution mergeable at all.
2. **Claim before you work.** Comment on the bounty issue to claim it. First
   claim holds the target for the claim window stated in the issue; an expired
   claim reopens the target. This prevents five people proving the same
   theorem for one reward.
3. **Submit.** Open the PR. For proofs, the PR must include the exact source
   pins (repository + commit) the verification was run against.
4. **Verification runs.** A maintainer (or the automated verifier) rebuilds
   from clean state and checks: kernel verdict, axiom audit, statement-hash
   match. The verifier's output — not the contributor's claim — is the
   evidence.
5. **Payment.** On acceptance, $CLAWD is sent to your registered wallet from
   the program's designated rewards wallet. The transaction signature is
   posted on the issue as the public receipt. First verified acceptance wins;
   later duplicates earn nothing.

## Rules that keep it honest

- **Statement integrity.** Proving a weaker statement than the target is a
  non-submission. Statement hashes are pinned in the bounty issue itself.
- **No positional shortcuts.** A proof that relies on assumptions the bounty
  excludes (extra axioms, `sorryAx`, native-code trust beyond the stated
  policy) fails acceptance regardless of the kernel verdict.
- **Upstream code is excluded.** Work that is substantially third-party or
  upstream code is not an original contribution and is not payable (see the
  CAA's upstream exclusion).
- **AI assistance is allowed; the bar is identical.** The verifier does not
  care who or what wrote the proof. It cares that the proof checks.
- **One reward per target.** Split rewards happen only if the issue says so
  in advance.
- **Taxes and eligibility are the contributor's responsibility.** Amounts are
  denominated in $CLAWD; the token's market price at payment time is whatever
  it is — the program pays the stated token amount, not a dollar guarantee.

## Program parameters (to be set before activation)

- [ ] Rewards wallet / multisig address and funding source
- [ ] Standard bounty tiers per track (proof / verification / issue)
- [ ] Claim window length (default suggestion: 14 days)
- [ ] Per-period program cap
- [ ] Maintainer/verifier rotation for acceptance runs

## Relationship to the rest of the framework

Rewards sit **on top of** the Contributor Assignment Agreement, never instead
of it: payment buys the work, the CAA settles the ownership. A paid
contribution is assigned on the same terms as an unpaid one. Commercial
licensing revenue is one possible funding source for the rewards pool; that
link is a policy decision for Solana Clawd, not a promise in this
document.

*Open development. Independent verification. Responsible stewardship.*
*Don't just execute. Prove.*
