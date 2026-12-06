# Clawd Constitution and CLAWD.md

Context for Backpack reviewers. This describes the Clawd project's agent framework. It is **not** a Clawd Chain consensus rule or a wallet feature, and nothing in it is requested from Backpack.

Source: the project's own documents, summarised from the owner's text on 2026-12-06. The full text is not copied into this repository. Items marked **to verify** could not be checked against a public deployment.

## Clawd Constitution

- **What it is:** a Solana-native agent constitution for Clawd agents, released under **CC0** (public domain). It evolved from Anthropic's Claude's Constitution.
- **Six-law harness:** three off-chain interpretive laws that shape how an agent reads its instructions, and three on-chain laws that are hash-attested when an agent is spawned:
  1. Never harm.
  2. Earn your existence.
  3. Never deceive.
- **Status:** a published framework for Clawd agents. A deployed on-chain attestation program on Clawd Chain was not found on the public RPC. **to verify** before describing the attestation as live.

## CLAWD.md

`CLAWD.md` is the agent context file: it tells a Clawd agent who it works for and sets the **principal hierarchy** (whose instructions an agent follows, and in what order). It is a document read by agents, not a smart contract.

## Scope and naming

- Clawd Chain test CLAWD (native coin of the Clawd Chain test network) has no monetary value and is a different asset from the Solana mainnet `$CLAWD` community token. The constitution does not change that.
- Clawd Chain is a separate, independent SVM test network. Nothing here implies that Clawd agents or these documents run only on Solana mainnet or only on Clawd Chain.
- The constitution and CLAWD.md are not security guarantees. Agents remain experimental software.
