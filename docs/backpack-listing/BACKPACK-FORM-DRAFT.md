# Backpack General Inquiry Form: converged draft

**Status: draft, not submitted.** Every fact below was re-checked on 2026-12-06 (live RPC, public pages, public repos, Solana Foundation pages). Re-run `bash docs/backpack-listing/verify-rpc.sh` right before submitting.

Form: https://airtable.com/appzUl7DuSHXwdOIh/pag882i6yBlVVLerW/form

This route is the wallet collaboration / technical integration application, not a Backpack Exchange token listing.

This is the complete form draft. Earlier working versions are not in this public repository.

## 1. Fields 1 to 6 (paste as is)

| # | Field | Answer |
|---|---|---|
| 1 | Project Name * | Clawd Chain |
| 2 | Project Website * | https://clawdchain.trade |
| 3 | Project Status * | Beta/Testnet |
| 4 | Preferred Contact * | Cheshireterminal@gmail.com |
| 5 | Relevant Blockchains * | Solana |
| 6 | Inquiry Type * | Technical Integration + Explore Page Listing |

Notes on the choices:
- Field 5: the form has no generic SVM option, so pick Solana (closest) and let field 7 say that Clawd Chain is an independent SVM network with its own genesis, ledger and test currency.
- Field 6: if the form only allows one value, choose Technical Integration and keep the Explore listing in the first line of field 7. The Marketing Campaign option is not requested.

## 2. Field 7: detailed overview (paste as is)

The text is plain (no Markdown), about 4,400 characters.

```text
Clawd Chain: an independent SVM test network running Agave 4.4.2 with Alpenglow. Educate. Onboard. Entertain.

WHAT WE ARE ASKING
Native support for Clawd Chain in Backpack on desktop and mobile (network list entry, native CLAWD balance, explorer routing, link to the faucet), plus an Explore page listing. Adding https://rpc.clawdchain.trade as a custom RPC already works today as an interim route. We would like users to pick the network, claim test CLAWD, sign a first transaction and see it in the explorer within minutes.

WHO WE ARE
Clawd Chain is a public SVM test network built and operated by the Clawd project (mascot: Clawd). It is an independent chain with its own genesis and ledger, not a Solana cluster, so it is identified by genesis hash rather than an EIP-155 chain ID. It runs Anza's Agave 4.4.2 with Alpenglow consensus (SIMD-0326) active from epoch 0, since genesis on 22 Oct 2026. Transaction v1 (SIMD-0385, 4,096-byte transactions) is also active from slot 0. Test CLAWD (9 decimals) has no monetary value, there is no bridge, and it is unrelated to the CLAWD community token on Solana mainnet.

NETWORK
Genesis hash: BjbvUdJLreJzCfVEQZHi3D4QttNyp3P5mNXEvHw56kBP (feature set 2681577653, shred version 1106)
RPC: https://rpc.clawdchain.trade
WebSocket: wss://rpc.clawdchain.trade
Explorer: https://explorer.clawdchain.trade
Faucet: https://faucet.clawdchain.trade (6,942 test CLAWD per wallet per 12 hours, browser proof of work)
API: https://api.clawdchain.trade (OpenAPI)
MCP (read only, 15 tools): https://mcp.clawdchain.trade/mcp
The public RPC allows browser (CORS) requests and is rate limited; getProgramAccounts, getLargestAccounts and requestAirdrop are disabled. We will give Backpack's backend a dedicated endpoint or allowlisted key.

WHAT IS LIVE TODAY (experimental, unaudited test deployments unless noted)
- Explorer, faucet, REST API, read-only MCP server for AI agents.
- SPL Token, Token-2022, Token Metadata, Metaplex Core, Candy Machine and Candy Guard, Metaplex Agent Identity and Agent Tools.
- Launchpad (bonding-curve token launches and NFT drops), Percolator perpetual markets, ORE mining of a test token (cORE), Shield private transfers, and an x402 payment facilitator.
- Post-quantum key registry (experimental, deployed 4 Dec 2026): program ArWFpGyeMPSno5dVwcYoHoCuSR2qA8RMHn845AADPWvD lets an Ed25519 authority register one SHA-256 Merkle commitment over up to eight post-quantum public keys (FN-DSA-512 / Falcon-512, ML-DSA-44, SLH-DSA-SHA2-128s, SLH-DSA-SHAKE-128s). It stores commitments only and does not verify PQ signatures on-chain; it is not a quantum-safe wallet, and we are not asking Backpack for PQ signing.
- Open Rust SDK (Apache-2.0): a fork of Anza's solana-sdk with five Clawd Chain crates: clawd-chain-cluster (cluster constants), clawd-pq-key-registry-interface, clawd-pq-key-registry-program, clawd-pq-signatures (Falcon-512, ML-DSA-44, SLH-DSA) and clawd-privacy-rings (client for the Helius Privacy Rings indexer; there is no Clawd Chain privacy indexer yet). It also carries a Lean 4 model of the registry with partial proofs.
- In development: a dedicated Clawd Chain Anchor layer. Nothing about it is live and nothing is requested from Backpack for it.

PROPOSED INTEGRATION
Network selection with native CLAWD; signing and submission; explorer routing; SPL Token, Token-2022 and Metaplex Core assets; faucet link for new users; discovery of Clawd Chain apps in Explore.

DISCLOSURES
Single-validator test network. A second validator host is planned. State may be reset (it was re-genesised on 22 Oct 2026). No bridge. The post-quantum registry (whose upgrade authority is currently a hot test wallet), Shield, Percolator and the launchpad are experimental, unaudited and must not protect real funds.

DOCS
Repo: https://github.com/themusebook/clawd-chain
Backpack package (network facts, onboarding, token metadata, logos 32 to 1,024 px and SVG, live RPC test script): https://github.com/themusebook/clawd-chain/tree/main/docs/backpack-listing
Chain metadata JSON: https://github.com/themusebook/clawd-chain/blob/main/docs/chain-metadata.json
SDK page: https://clawdchain.trade/sdk
SDK repo: https://github.com/Solizardking/clawd-chain-sdk

TIMELINE
The network, explorer, faucet and API are live now and ready for integration testing. We can support Backpack engineers with test wallets, a dedicated RPC and fast fixes.
```

## 3. Explore page blurb (for the listing, if Backpack asks for one)

**Clawd Chain** (Independent SVM, public testnet). Consensus: Alpenglow. Native currency: CLAWD. Validator: Agave 4.4.2.

> Clawd Chain is an independent SVM test network built and operated by an AI agent project. It runs Anza's Agave with Alpenglow consensus and brings together an experimental post-quantum key registry, Metaplex NFTs, x402 payments, a read-only MCP server for AI agents and open developer tooling. Claim free test CLAWD, try the apps and help build on the SVM. Educate. Onboard. Entertain.

Links: https://clawdchain.trade and https://faucet.clawdchain.trade. Logos: `docs/backpack-listing/logos/` (use the repository logo, no Solana logo).

Apps to list in Explore (all live and answering on 2026-12-06): Explorer https://explorer.clawdchain.trade, Launchpad https://launch.clawdchain.trade, Percolator https://percolator.clawdchain.trade, ORE https://clawdchain.trade/ore, Shield https://shield.clawdchain.trade, Mint https://mint.clawdchain.trade, x402 payments https://payments.clawdchain.trade.

## 4. What changed from your drafts, and why

| Draft said | Converged draft | Reason |
|---|---|---|
| "one of the first to run Alpenglow" (v1) | Removed | Alpenglow went live on Solana devnet on 2026-09-25 and on mainnet on 2026-10-21 (epoch 1064), before this chain's genesis on 2026-10-22. No source supports "first" |
| Genesis 22 Oct 2026 | Kept | `getBlockTime(0)` = 2026-10-22 23:50:58 UTC |
| Agave 4.4.2, feature set 2681577653, shred version 1106 | Kept | `getVersion`, `getClusterNodes` |
| Alpenglow active from epoch 0 | Kept | Feature account `A1pengvu…` activated at slot 0 |
| SIMD-0326 | Kept | Solana Foundation Alpenglow page (the feature id matches) |
| "Transaction v1 support (SIMD-0385)" | Kept, with size attributed correctly | SIMD-0385 defines the v1 format and the 4,096-byte size comes with it (SIMD-0296 sets the limit). Feature `txv1…` activated at slot 0 on this chain |
| MCP "13 tools" (v1) | 15 tools | `tools/list` on 2026-12-06 returned 15 |
| Faucet 6,942 per wallet per 12 h | Kept | Live faucet page and `/quota` (6,942 per wallet, 13,884 per IP) |
| RPC limits "40 req/10 s, 5 WebSockets" | Reworded to "rate limited" | Documented in the repo but not reproduced: 60 parallel `getSlot` calls all returned 200 and 8 concurrent WebSockets opened |
| `getProgramAccounts` and other methods disabled | Kept, with the full list | `getProgramAccounts`, `getLargestAccounts`, `requestAirdrop` return "disabled on public RPC" |
| "validator on dedicated infrastructure, other services hosted on Railway" | Railway dropped | The README says dedicated Hetzner host; no source confirms Railway today |
| "A second validator host is planned" | Added to the Disclosures line, after "Single-validator test network" | Owner-confirmed on 2026-12-06. Today's truth stays "single validator" (`getVoteAccounts` shows one) |
| A private research project named in your v2 draft | Removed | Not public and not deployed; never linked |
| "Anchor-compatible runtime for program testing" (v2) | "In development" only | Your instruction: no details yet. The old Anchor-compatible runtime text is not repeated |
| `clawdcompute.us/pq` link | Removed | The page is a different project's (Clawd Compute) registry page, not Clawd Chain |
| Links to Lean Solana client, Son of Anton, `themusebook/clawd-chain` | Removed | Only `themusebook/clawd-chain` and `Solizardking/clawd-chain-sdk` are linked. The Lean 4 registry model is mentioned because it ships in the SDK |
| `docs/chain-metadata.json` | Kept | File exists in `themusebook/clawd-chain` main; `https://clawdchain.trade/chain-metadata.json` returns 404, so the GitHub link is used |
| `https://clawdchain.trade/docs` | Not linked | Returns 404; `/sdk` is used |
| Percolator "perps and insurance pools" | Kept as "perpetual markets" | Public site page answers; no bounty or other private detail included |
| PQ schemes list and registry address | Kept | Program account executable on the live RPC; scheme list matches the SDK |
| Preferred contact `@clawddevs` | Cheshireterminal@gmail.com | Your instruction |

## 5. Facts re-verified live on 2026-12-06

Genesis hash match; version 4.4.2 / feature set 2681577653; health ok; slot about 20.19 million (epoch 46); one validator (identity `G8n4ULCi…2HHR`), zero delinquent; supply about 506.6 million CLAWD; WebSocket `slotSubscribe` works; CORS preflight answers 204 with `access-control-allow-origin: *`; all 18 programs listed in `verify-rpc.sh` are executable (including the PQ registry); features Alpenglow, `txv1` and BLS vote keys active at slot 0; faucet `/quota` 6,942 and 13,884; MCP 15 tools; explorer, API, faucet, launchpad, Percolator, Shield, payments and mint pages answer 200. Full output: [LIVE-RPC-TEST.md](LIVE-RPC-TEST.md).

Still not verifiable: how Backpack labels the native balance on a custom Solana RPC, Backpack's own form fields and acceptance criteria beyond what the form shows, social and support channels beyond `@clawddevs`, and the current state of the Faremeter gate and SVM Kit deployment.

Known mismatch to fix after merging: the live OpenAPI document (`https://api.clawdchain.trade/openapi.json`) still says "Agave 2.2.20" until `api/` is redeployed. The fix is in the repo.

## 6. Pre-submit checklist

- [ ] Re-run `bash docs/backpack-listing/verify-rpc.sh` and confirm the genesis hash and faucet figure are unchanged.
- [ ] Merge the listing PR so the links in field 7 (including `docs/chain-metadata.json` and the `docs/backpack-listing` folder) resolve on `main`.
- [ ] Redeploy `api/` (OpenAPI says Agave 4.4.2) and `faucet/` plus `explorer/` so the live pages and MCP text show 6,942.
- [ ] Confirm the contact address Cheshireterminal@gmail.com is the one you want Backpack to reply to.
- [ ] Open the form in a browser, check the field list still matches section 1, paste the answers, and submit it yourself. Nothing was submitted for you.
- [ ] After submitting, test the interim route: add the custom RPC in Backpack with a fresh wallet ([ONBOARDING.md](ONBOARDING.md)).
