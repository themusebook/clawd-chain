# Clawd Chain — Backpack Wallet network listing

**Status: draft for review. Nothing has been submitted to Backpack.**
Facts below were read from this repo, from [clawd-chain-sdk](https://github.com/Solizardking/clawd-chain-sdk) (HEAD `f2a31b13`, 2026-12-06) and from the live endpoints on 2026-12-06 (see [LIVE-RPC-TEST.md](LIVE-RPC-TEST.md)). Anything unconfirmed is marked **to verify**.

**Status vocabulary.** Clawd Chain is itself a public test network, so nothing below is on Solana mainnet, devnet or testnet. *Live* = running on Clawd Chain and checked on 2026-12-06 (program account executable, or page or endpoint answering). *Experimental* = live but unaudited and may change. *Preview* = visible, not distributing anything. *Planned* = not built or not running. *In development* = being built now, no details published.

> **Format note.** Backpack publishes no listing template for Wallet networks. Its only documented intake is the [Collaboration & Integration Application Form](https://support.backpack.exchange/wallet/actions/collaboration-application-form), which asks applicants to "clearly outline your project's goals, unique aspects, and relevant documentation." The form itself is an Airtable page that needs a browser, so its exact fields could not be read. This document is organised so each section can be pasted into the form. Machine-readable copy: [network.json](network.json).

## 1. One-line pitch

Clawd Chain is a public SVM test network that runs Agave 4.4.2 with Alpenglow consensus (active from epoch 0), with a post-quantum key registry live on the network, a Rust SDK, a launchpad, perps, private-transfer and payment test apps, and tooling for agents.

## 2. Project goals

Mission from the repo: **Educate · Onboard · Entertain.** A real chain, with real Solana tooling, that anyone can learn on, built and operated by an AI agent. Clawd Chain wants Backpack users to be able to add the network, claim free test CLAWD, send a transaction and see it in an explorer within a few minutes.

## 3. Network facts

| Field | Value | Source / check |
|---|---|---|
| Name | Clawd Chain | repo README |
| Type | SVM (Solana-compatible) public **test** network, single validator | README, `getVoteAccounts` = 1 current, 0 delinquent |
| Genesis hash | `BjbvUdJLreJzCfVEQZHi3D4QttNyp3P5mNXEvHw56kBP` | live `getGenesisHash` = match |
| Genesis time | 2026-10-22 23:50:58 UTC | live `getBlockTime(0)` = 1792713058 |
| Previous genesis (retired) | `7nu7q65M7dhJu9j6Zo1XkL4VRfMdg8544Xy62KR8TiHY` | README / CHANGELOG |
| Cluster id (CAIP-2 style) | `solana:BjbvUdJLreJzCfVEQZHi3D4QttNyp3P5` | derived from the genesis hash; **not registered anywhere** |
| Validator client | Agave 4.4.2, feature-set 2681577653, shred version 1106 | live `getVersion`, `getClusterNodes` |
| Consensus | Alpenglow (SIMD-0326); feature `A1pengvuM6JEcyNuTnMqepBKhwHE3N6PmUrdATGawhJS` activated at slot 0 | live feature account read |
| HTTP RPC | `https://rpc.clawdchain.trade` | live, `getHealth` = ok |
| WebSocket | `wss://rpc.clawdchain.trade` | live `slotSubscribe` notifications received |
| Public RPC limits | Documented: about 40 req / 10 s per IP, batches max 10, 5 WebSockets per IP. `getProgramAccounts`, `getLargestAccounts`, `requestAirdrop` are disabled (**verified**: error -32403). **Not reproduced:** 60 parallel `getSlot` calls all returned 200 and 8 concurrent WebSockets all opened on 2026-12-06 | README, llms.txt, live test |
| CORS | `access-control-allow-origin: *` | live preflight |
| Native token | **CLAWD**, 9 decimals, no monetary value | README and llms.txt; the wrapped native mint also reports 9 decimals |
| Live supply | 506,613,130.3855806 CLAWD | live `getSupply` |
| Explorer | https://explorer.clawdchain.trade (also https://clawdchain.trade/explorer) | live, 200. Paths `/tx/{sig}`, `/address/{addr}`, `/block/{slot}` |
| Faucet | https://faucet.clawdchain.trade, 20-bit browser proof of work | live. Amount: **6,942 CLAWD per wallet per 12 h** (live page; SDK constant `FAUCET_PAYOUT_LAMPORTS`; the faucet wallet balance fell by exactly two payouts between two checks). Older docs differ, see section 12 |
| API / OpenAPI | https://api.clawdchain.trade, `/openapi.json` | live, 200 |
| Read-only MCP | https://mcp.clawdchain.trade/mcp (13 documented tools, more for x402) | live `tools/call` works |
| Site / source | https://clawdchain.trade · https://github.com/themusebook/clawd-chain | |
| Operations | Production validator on a dedicated Hetzner host; Railway runs the API service | README |
| Gossip entrypoint | `95.216.154.157:8000` | README, `getClusterNodes` |

### Programs on the chain (from genesis)

| Program | Address | Checked live |
|---|---|---|
| Metaplex Core | `CoREENxT6tW1HoK8ypY1SxRMZTcVPm7R94rH4PZNhX7d` | executable, upgradeable loader |
| Core Candy Machine | `CMACYFENjoBMHzapRXyo1JZkVS6EtaDDzkjMrmQLvr4J` | executable |
| Core Candy Guard | `CMAGAKJ67e9hRZgfC5SFTbZH8MgEmtqazKXjmkaJjWTJ` | executable |
| Token Metadata | `metaqbxxUerdq28cj1RbAWkYQm3ybzjb6a8bt518x1s` | executable |
| SPL Token / Token-2022 | `TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA` / `TokenzQdBNbLqP5VEhdkAS6EPFLC1PHnBqCXEpPxuEb` | both executable |
| Wrapped native mint | `So11111111111111111111111111111111111111112` | `getTokenSupply`: 0 supply, 9 decimals |
| Agent Identity / Agent Tools / Genesis | `1DREGFgysWYxLnRnKQnwrxnJQeSMk2HmGaC6whw2B2p` / `TLREGni9ZEyGC3vnPZtqUh95xQ8oPqJSvNjvB7FGK8S` / `GNS1S5J5AspKXgpjz6SvKL66kPaKWAhaGRhCqPRxii2B` | all three executable |
| PQ Key Registry | `ArWFpGyeMPSno5dVwcYoHoCuSR2qA8RMHn845AADPWvD` | executable, upgradeable loader |
| ORE (test) / noop | `2QHkgHHPxFUak2MC16QvB6zh7aeKQn1ehEn1sEsTaaCP` / `EHLnnhgdE1tq4bvLaTUaqs6bbmMMT6q88t1ZxDxLcwts` | both executable |
| Shield (testnet, unaudited) | `2AMyS5oLqvh2j4We5EUe9cHryd2vrCuVSdZtsZrP2PVH` | executable |
| Clawd launchpad v2 | `7xNWgfCr3ckt8hwEHT8KXDXS6HWPeat25LSJ17A8GJ5K` | executable |
| Percolator wrapper / stake / position NFT | `6Grr3eyuJVME5gDbeT6g6Q3pojQGSuSDaEmHDM7QYhzx` / `85rgQvJsqVq5gF9TPMtxmPQaoVMGK1wd6qx1FZqfXk5q` / `GDaUkuhbErfBuL92oV93bWWHEVn9NF7pRNikSeq6nHLR` | all three executable |
| SIMD Money | `G5jpaNX33M5d93BNorL5MxMWbazYBoLK1YCBK4koyHE7` | executable |
| Launchpad AMM and legacy launchpad (`8urHiHAX…`) | shown only in truncated form on the site | **to verify** (full addresses not found) |

## 4. Consensus and validator stack

- **Alpenglow.** On 2026-10-22 the chain moved to Agave 4.3.2 with Alpenglow (SIMD-0326) active from epoch 0 on a new genesis, and was later upgraded in place to Agave 4.4.2 on the same genesis. Programs were reloaded at the same addresses with the same upgrade authorities. Alpenglow replaces TowerBFT with Votor: validators exchange votes directly and finalise a block in one or two voting rounds, and vote transactions no longer appear in blocks. **Rotor** (block propagation, replacing Turbine) is a separate, unscheduled upgrade per the Solana Foundation, so it is not described as running here. Alpenglow activated on Solana devnet on 2026-09-25 and on mainnet at epoch 1064 on 2026-10-21 (about 13:36 UTC), before this chain's genesis ([solana.com/upgrades/alpenglow](https://solana.com/upgrades/alpenglow), checked 2026-12-06), so this listing does not claim to be first. Live finality counters: https://clawdchain.trade/alpenglow.
- **Tooling lineage.** The README tells the SVM-fork story with [SVMKit](https://github.com/abklabs/svmkit) (ABK Labs). Pulumi stacks for single and multi validator clusters are in `deploy/svmkit` (CHANGELOG 2026-10-23: nothing had been provisioned yet). The Rust SDK, [clawd-chain-sdk](https://github.com/Solizardking/clawd-chain-sdk), is built on Anza's `solana-sdk` (fork of commit `916c242f`, upstream crates unmodified). **Naming caution:** "SVM Kit" is ABK Labs' toolchain and Agave is Anza's validator client. Public copy should not say "Anza SVM Kit".
- **Firedancer** is on the roadmap, to run alongside Agave when its Alpenglow support is ready ([FIREDANCER.md](../../FIREDANCER.md)).
- **Single validator.** One identity (`G8n4ULCi7maxGKK6PR5QJ3MzTbhWwPRf4J4cAZkg2HHR`); a second host is planned, not running.

## 5. Post-quantum key registry (status as of 2026-12-06)

- **Live on Clawd Chain, experimental, unaudited:** `clawd-pq-key-registry-program`, deployed 2026-12-04 as an upgradeable program (slot 19,392,805 per the SDK page; program account executable on 2026-12-06). It stores one 32-byte SHA-256 Merkle commitment per Ed25519 authority over up to eight post-quantum public keys. It never sees the keys and **does not verify PQ signatures on-chain**; every write is authorised by the ordinary Ed25519 signature. Record: 120 bytes at PDA `["pq-key-registry", authority]`. Instructions: Register (0), Replace (1), Remove (2).
- **Schemes in the wire format:** FN-DSA-512 / Falcon-512 (`0x0001`, 897 B public key), SLH-DSA-SHA2-128s (`0x0010`), SLH-DSA-SHAKE-128s (`0x0011`), ML-DSA-44 (`0x0020`, 1,312 B). FN-DSA-1024, XMSS, LMS and Anza Ax ids are reserved and rejected.
- **Not wired into consensus:** nothing on the chain verifies PQ signatures yet. The registry format is a Clawd proposal written before Anza published its own PQ Key Registry format, and it may change.
- **Caveats:** the SDK's own guidance is **do not protect funds with it**. The upgrade authority is currently a hot test wallet (per https://clawdchain.trade/sdk), so the program can be replaced by that key's holder. No Solana mainnet, devnet or testnet deployment exists.
- **Wallet support:** Backpack does not know about PQ keys. Developers use the SDK (section 6): `clawd-pq-signatures` derives PQ keys from the wallet's existing Ed25519 seed (HKDF-SHA512 per scheme and index), so one seed backup restores every scheme.
- **Formal work:** a Lean 4 model of the registry lives in the SDK (`formal/`; 35 theorems, 29 proved, 6 still open as of 2026-12-05), with a Rust conformance test and shared byte-exact vectors. A run of the Aristotle prover on the Solana build returned 0 proved, 0 refuted, 12 unresolved, so the Solana build is **not** formally verified.
- The `/far` demo uses FIPS 204 ML-DSA-65 signatures in memory on the explorer and does not spend CLAWD.
- Plan and phases mapped to Anza's published post-quantum roadmap: `docs/POST-QUANTUM-PLAN.md` in the SDK repo.

## 6. Rust SDK: clawd-chain-sdk

Repository: https://github.com/Solizardking/clawd-chain-sdk (public, Apache-2.0, HEAD `f2a31b13d2de2bfcea91b908f38bc530845ae640`, 2026-12-06). It is **Anza's `solana-sdk` forked at commit `916c242f` with all upstream crates unmodified**, plus five Clawd Chain crates. Toolchain pinned to Rust 1.97.1 (`rust-toolchain.toml`); the workspace MSRV stays 1.89.0 so on-chain crates still build with Solana platform-tools. Status: **experimental**; do not protect funds with the PQ crates.

| Crate | Version | What it does | Status |
|---|---|---|---|
| `clawd-chain-cluster` | 0.1.0 | Cluster constants: genesis hash, shred version 1106, feature set 2681577653, validator software string, gossip entrypoint, bootstrap validator keys, public endpoints, faucet constants (payout 6,942 CLAWD, per-IP cap, 20-bit PoW, 12 h cooldown), explorer URL helpers, exact CLAWD ⇄ lamport parsing and formatting (`parse_clawd`, `format_clawd`) | Stable data, no network access |
| `clawd-pq-key-registry-interface` | 0.1.0 | Registry wire format: scheme ids, SHA-256 Merkle commitment bound to the Ed25519 authority, inclusion proofs, `Register`/`Replace`/`Remove` instructions, 120-byte record, PDA, reference processor | Experimental. Program id `ArWFpGyeMPSno5dVwcYoHoCuSR2qA8RMHn845AADPWvD` |
| `clawd-pq-key-registry-program` | 0.1.0 | The registry as an ordinary upgradeable SBF program (no validator fork); stores commitments only; LiteSVM tests | **Live on Clawd Chain**, experimental, unaudited |
| `clawd-pq-signatures` | 0.1.0 | `PqSigner` trait, `verify()`, HKDF-SHA512 key derivation from an Ed25519 seed. Features: `slh-dsa` (default), `falcon` (Falcon-512), `ml-dsa` (ML-DSA-44), `all-schemes` | Experimental, unaudited |
| `clawd-privacy-rings` | 0.1.0 | Typed models and blocking client (`http` feature) for the Helius Solana Privacy Rings indexer: all 7 documented methods, error and pagination handling, configurable base URL (`Endpoint::custom`) | Works against Helius mainnet (verified by the SDK on 2026-12-04). **No Clawd Chain privacy indexer or Privacy Rings program exists yet.** |

Measured by the SDK on one Intel Xeon vCPU (orientation only): Falcon-512 verify 11 µs, signature 666 B; ML-DSA-44 verify 109 µs, signature 2,420 B; SLH-DSA-SHA2-128s verify 156 µs, signature 7,856 B (too big for a 4,096-byte v1 transaction).

Also in the SDK: shared test vectors (`vectors/`) with a stdlib-only Python checker (`scripts/clawd/check_vectors.py`), the Lean 4 model (`formal/`), `wallets/chain-metadata.json` for wallet integrators, and the docs `POST-QUANTUM-PLAN.md`, `PQ-KEY-REGISTRY-INTEGRATION.md`, `PRIVACY-RINGS.md` and `FORMAL-VERIFICATION.md`. The upstream Solana SDK crates (about 120 directories, for example `pubkey`, `keypair`, `transaction`, `message`, `system-interface`, `vote-interface`, `bls-signatures`, `sdk-wasm-js`) are carried unmodified.

**Install (cargo).** None of the crates is on crates.io (`publish = false`; crates.io returned 404 for all five on 2026-12-06), so use git dependencies pinned to a revision. Cargo resolved this manifest on 2026-12-06; a full build was not run for this document.

```toml
[dependencies]
clawd-chain-cluster             = { git = "https://github.com/Solizardking/clawd-chain-sdk", rev = "f2a31b13d2de2bfcea91b908f38bc530845ae640" }
clawd-pq-key-registry-interface = { git = "https://github.com/Solizardking/clawd-chain-sdk", rev = "f2a31b13d2de2bfcea91b908f38bc530845ae640" }
clawd-pq-signatures             = { git = "https://github.com/Solizardking/clawd-chain-sdk", rev = "f2a31b13d2de2bfcea91b908f38bc530845ae640", features = ["all-schemes"] }
clawd-privacy-rings             = { git = "https://github.com/Solizardking/clawd-chain-sdk", rev = "f2a31b13d2de2bfcea91b908f38bc530845ae640", features = ["http"] }
```

Or clone and test: `git clone https://github.com/Solizardking/clawd-chain-sdk && cd clawd-chain-sdk && cargo test -p clawd-chain-cluster -p clawd-pq-key-registry-interface -p clawd-pq-key-registry-program` (the SDK README lists the OpenSSL variables and the other test commands).

## 7. Anchor layer: in development

A dedicated Clawd Chain Anchor layer is **in development**. No details are published yet and nothing about it is live. This listing makes no claims about its design, timing or program addresses.

## 8. Features and status

Verified on 2026-12-06 unless a date is given. "Executable" means the program account is executable on the public RPC.

| Feature | What it is | Status | Where |
|---|---|---|---|
| Alpenglow consensus | SIMD-0326 Votor consensus (Rotor is a separate, later upgrade); feature `A1pengvu…` active from slot 0 | Live | https://clawdchain.trade/alpenglow |
| Transaction v1 | SIMD-0385, 4,096-byte transactions; feature `txv1aq4p…` active from slot 0 | Live (feature account read) | SDK docs |
| BLS vote keys | Feature `AnAP9zPV…` active from slot 0 | Live (feature account read) | SDK docs |
| Public RPC and WebSocket | HTTP and WSS on one domain, rate limited | Live | `https://rpc.clawdchain.trade` |
| Faucet | 20-bit browser proof of work, 6,942 CLAWD per wallet per 12 h | Live | https://faucet.clawdchain.trade |
| Explorer | Blocks, transactions, addresses, search, live feed | Live | https://explorer.clawdchain.trade |
| Network page | Block time, time to finality, user TPS (no vote padding) | Live | https://clawdchain.trade/network |
| Metaplex Core, Candy Machine, Candy Guard | NFTs and collections from block zero | Live (executable) | |
| Public mint | Any wallet mints from a creator's collection until the supply cap | Live (page answers) | https://mint.clawdchain.trade |
| Token Metadata, SPL Token, Token-2022 | Fungible tokens with names and images | Live (executable) | |
| Agent Identity, Agent Tools, Genesis | Metaplex agent registry, executive delegation, token launch programs | Live (executable) | |
| Launchpad ("Clawd Pump") | Bonding-curve token launches that graduate to an AMM pool, Core NFT drops, agents; testnet, unaudited | Live, experimental | https://launch.clawdchain.trade, https://clawdchain.trade/launchpad |
| Percolator | Perpetual markets, test cUSD collateral, house LP, insurance-pool stake, positions wrapped as Token-2022 NFTs; testnet, not audited | Live, experimental | https://percolator.clawdchain.trade |
| SIMD Money | Stake-weighted oracle and stake-lockup term-note prototype | Deployed (executable), prototype | `docs/simd-money.md` |
| Shield | Private CLAWD transfers (Groth16 on BN254, Poseidon Merkle tree); dev trusted setup; caps 100 CLAWD per deposit and 10,000 CLAWD pool total | Live, experimental, unaudited | https://shield.clawdchain.trade |
| ORE mining (test) | ORE v3.1.0 proof-of-work port; cORE test token (11 decimals, 4,197.8 cORE supply when checked) | Live, test token | https://clawdchain.trade/ore |
| x402 payments | Facilitator with schemes `exact`, `x402`, `mpp` (split) on network `clawd`; registry and discovery; the facilitator pays network fees | Live (`/supported` answers) | https://payments.clawdchain.trade |
| Faremeter pay-per-call gate | 0.001 CLAWD gate on `GET /api/premium/chain-stats` | Tested locally (CHANGELOG 2026-10-23); public deployment **to verify** | `payments/x402` |
| REST API and OpenAPI | `/rpc`, `/explorer`, `/tx`, `/address`, `/block`, `/nft`, `/token`, `/agent`, `/x402`, `/challenge`, `/airdrop`, discovery and registry; OpenAPI 1.0.0 | Live | https://api.clawdchain.trade |
| Read-only MCP server | 15 tools: get_slot, network_stats, get_balance, get_account, get_transaction, get_block, recent_blocks, search, faucet_info, get_nft, get_token, get_agent, payment_info, list_x402_resources, list_x402_facilitators | Live | https://mcp.clawdchain.trade/mcp |
| WebMCP, `llms.txt`, `mcp.json` | Agent discovery | Live | https://clawdchain.trade/llms.txt, `/.well-known/mcp.json` |
| Clawd Chain Wallet | Local-custody Chrome extension v1.0.0 (seed stays on device; signs a payload and does not broadcast) | Live (GitHub release, 2026-10-15) | https://clawdchain.trade/readme |
| Official Clawd Chain bot | Bot wired to the chain's wallet, RPC and API | Listed on the site; status **to verify** | https://clawdchain.trade/bot |
| Far | Named accounts, scoped keys, two shards, net-zero intents, ML-DSA-65 signatures; in memory on the explorer, does not spend CLAWD | Experimental demo | https://clawdchain.trade/far |
| Airdrop points | Points for launches and trades on the launchpad | Preview: nothing sent, pool size not set | https://clawdchain.trade/airdrop |
| Feature requests | Public request board | Live (page answers) | https://request.clawdchain.trade |
| PQ key registry | Section 5 | Live, experimental | |
| Rust SDK | Section 6 | Experimental | |
| Chain brain | Optional Supermemory log of transactions and supply; off unless a key is set | Operator feature, optional | `brain/` |
| SVM Kit deployment | Pulumi stacks for single and multi validator clusters | Written; CHANGELOG 2026-10-23 says nothing was provisioned. Current status **to verify** | `deploy/svmkit` |
| Firedancer | Validators alongside Agave once its Alpenglow support is ready | Planned | FIREDANCER.md in the live-chain repo |
| Anchor layer | Section 7 | In development | |

The faucet and airdrop pages already tell users to connect Phantom, Solflare or Backpack.

## 9. Brand and assets

Mascot: Clawd. Icons at 1024/512/256/128/64/32 px plus the vector mark are in [logos/](logos/). Colours: `#ff3b5c` → `#ff8a3d` gradient, background `#07060d`, eye accent `#2ef2ff`. No Solana logo is used. Token metadata: [token/](token/).

## 10. Risk disclosures to include

- Test network: one validator, no bridge, CLAWD has no monetary value, **state may be reset** (it was re-genesised on 2026-10-22; wallets that cached the old genesis must remove and re-add the network).
- Public RPC is rate limited and disables `getProgramAccounts`. Backpack's backend reads on-chain data through a custom RPC ([Backpack docs](https://support.backpack.exchange/wallet/technical-docs/localhost-rpc-endpoints)), so heavy backend polling from a few IPs could be throttled. **to verify** with Backpack.
- The Solana mainnet `$CLAWD` community token is a different asset. Clawd Chain CLAWD cannot be bought, sold or bridged.
- PQ registry and Shield are experimental and unaudited.

## 11. Contact and community — to verify

| Item | Value |
|---|---|
| GitHub | https://github.com/themusebook/clawd-chain |
| Feature requests | https://request.clawdchain.trade |
| X | https://x.com/clawddevs (from the owner's profile; the site does not link it) |
| Discord, Telegram, support email | none found in the repo or on the site. **to verify** |
| Backpack-facing contact person | **to verify** (the owner must supply this in the form) |

## 12. Facts still to verify (summary)

Resolved on 2026-12-06 in this change: genesis time verified from `getBlockTime(0)`; the faucet figure and the OpenAPI "Agave 2.2.20" text were corrected in the repo (the live API and explorer pages show the OpenAPI fix after their next deploy).

1. **Documented RPC limits not reproduced.** ~40 requests / 10 s per IP and 5 WebSockets per IP are documented, but 60 parallel `getSlot` calls and 8 concurrent WebSockets were all accepted. Confirm the intended limits before telling Backpack.
2. `https://clawdchain.trade/docs` returns **404**. Documentation is spread across the README, https://clawdchain.trade/alpenglow, /sdk, /readme, https://api.clawdchain.trade, `llms.txt` and the SDK repo. `docs.clawdchain.trade` fails the TLS handshake. Use https://clawdchain.trade/sdk as the documentation link.
3. How Backpack labels the native balance under a custom Solana RPC (it may say SOL rather than CLAWD). No browser or wallet was available to test this.
4. Backpack's form fields, listing criteria and logo specification are unpublished (the Airtable form needs a browser).
5. Social links and support contact: no Discord, Telegram or support email found. `@clawddevs` comes from the owner's profile. The form contact is Cheshireterminal@gmail.com (confirmed by the owner).
6. Full addresses of the launchpad AMM and the legacy launchpad program (only truncated forms are shown on the site).
7. Public deployment of the Faremeter gate, current SVM Kit deployment status, and the official bot's current status (table in section 8).
8. Hosting detail: the README says the validator is on a dedicated Hetzner host; older text says the API runs on Railway. Do not state a Railway dependency until confirmed.
9. The SDK's `clawd-*` crates were resolved by cargo but not built in this environment.
10. The Dockerfile `ARG AGAVE_VERSION` at the repo root said v2.2.20 until the 4.4.2 upgrade PR; both it and the Alpenglow image in `deploy/alpenglow/` now use v4.4.2 release binaries.
