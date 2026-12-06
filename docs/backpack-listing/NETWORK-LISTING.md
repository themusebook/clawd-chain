# Clawd Chain — Backpack Wallet network listing

**Status: draft for review. Nothing has been submitted to Backpack.**
Facts below were read from this repo and from the live endpoints on 2026-12-06 (see [LIVE-RPC-TEST.md](LIVE-RPC-TEST.md)). Anything unconfirmed is marked **to verify**.

> **Format note.** Backpack publishes no listing template for Wallet networks. Its only documented intake is the [Collaboration & Integration Application Form](https://support.backpack.exchange/wallet/actions/collaboration-application-form), which asks applicants to "clearly outline your project's goals, unique aspects, and relevant documentation." The form itself is an Airtable page that needs a browser, so its exact fields could not be read. This document is organised so each section can be pasted into the form. Machine-readable copy: [network.json](network.json).

## 1. One-line pitch (use "one of the first", never "first")

Clawd Chain is a public SVM test network, and one of the first to run Alpenglow consensus (Agave 4.3.2, active from epoch 0), with a post-quantum key registry live on the network and tooling for agents.

## 2. Project goals

Mission from the repo: **Educate · Onboard · Entertain.** A real chain, with real Solana tooling, that anyone can learn on, built and operated by an AI agent. Clawd Chain wants Backpack users to be able to add the network, claim free test CLAWD, send a transaction and see it in an explorer within a few minutes.

## 3. Network facts

| Field | Value | Source / check |
|---|---|---|
| Name | Clawd Chain | repo README |
| Type | SVM (Solana-compatible) public **test** network, single validator | README, `getVoteAccounts` = 1 current, 0 delinquent |
| Genesis hash | `BjbvUdJLreJzCfVEQZHi3D4QttNyp3P5mNXEvHw56kBP` (2026-10-22) | live `getGenesisHash` = match |
| Previous genesis (retired) | `7nu7q65M7dhJu9j6Zo1XkL4VRfMdg8544Xy62KR8TiHY` | README / CHANGELOG |
| Cluster id (CAIP-2 style) | `solana:BjbvUdJLreJzCfVEQZHi3D4QttNyp3P5` | derived from the genesis hash; **not registered anywhere** |
| Validator client | Agave 4.3.2, feature-set 3383571666, shred version 1106 | live `getVersion`, `getClusterNodes` |
| Consensus | Alpenglow (SIMD-0326); feature `A1pengvuM6JEcyNuTnMqepBKhwHE3N6PmUrdATGawhJS` activated at slot 0 | live feature account read |
| HTTP RPC | `https://rpc.clawdchain.trade` | live, `getHealth` = ok |
| WebSocket | `wss://rpc.clawdchain.trade` | live `slotSubscribe` notifications received |
| Public RPC limits | about 40 req / 10 s per IP, batches max 10, 5 WebSockets per IP; `getProgramAccounts`, `getLargestAccounts`, `requestAirdrop` disabled | README, llms.txt |
| CORS | `access-control-allow-origin: *` | live preflight |
| Native token | **CLAWD**, 9 decimals, no monetary value | README and llms.txt; the wrapped native mint also reports 9 decimals |
| Live supply | 506,613,130.3855806 CLAWD | live `getSupply` |
| Explorer | https://explorer.clawdchain.trade (also https://clawdchain.trade/explorer) | live, 200. Paths `/tx/{sig}`, `/address/{addr}`, `/block/{slot}` |
| Faucet | https://faucet.clawdchain.trade, 20-bit browser proof of work | live. Amount: **6,942 CLAWD per wallet per 12 h** on the live page; see "to verify" |
| API / OpenAPI | https://api.clawdchain.trade, `/openapi.json` | live, 200 |
| Read-only MCP | https://mcp.clawdchain.trade/mcp (13 documented tools, more for x402) | live `tools/call` works |
| Site / source | https://clawdchain.trade · https://github.com/Solizardking/clawd-chain | |
| Operations | Production validator on a dedicated Hetzner host; Railway runs the API service | README |
| Gossip entrypoint | `95.216.154.157:8000` | README, `getClusterNodes` |

### Programs on the chain (from genesis)

| Program | Address | Checked live |
|---|---|---|
| Metaplex Core | `CoREENxT6tW1HoK8ypY1SxRMZTcVPm7R94rH4PZNhX7d` | executable, upgradeable loader |
| Core Candy Machine | `CMACYFENjoBMHzapRXyo1JZkVS6EtaDDzkjMrmQLvr4J` | not individually checked |
| Core Candy Guard | `CMAGAKJ67e9hRZgfC5SFTbZH8MgEmtqazKXjmkaJjWTJ` | not individually checked |
| Token Metadata | `metaqbxxUerdq28cj1RbAWkYQm3ybzjb6a8bt518x1s` | executable |
| SPL Token / Token-2022 | `TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA` / `TokenzQdBNbLqP5VEhdkAS6EPFLC1PHnBqCXEpPxuEb` | Token-2022 executable; SPL Token not individually checked |
| Wrapped native mint | `So11111111111111111111111111111111111111112` | `getTokenSupply`: 0 supply, 9 decimals |
| Agent Identity / Agent Tools / Genesis | `1DREGFgysWYxLnRnKQnwrxnJQeSMk2HmGaC6whw2B2p` / `TLREGni9ZEyGC3vnPZtqUh95xQ8oPqJSvNjvB7FGK8S` / `GNS1S5J5AspKXgpjz6SvKL66kPaKWAhaGRhCqPRxii2B` | Agent Identity executable; others not individually checked |
| PQ Key Registry | `ArWFpGyeMPSno5dVwcYoHoCuSR2qA8RMHn845AADPWvD` | executable, upgradeable loader |
| ORE (test) | `2QHkgHHPxFUak2MC16QvB6zh7aeKQn1ehEn1sEsTaaCP` | not individually checked |
| Shield (testnet, unaudited) | `2AMyS5oLqvh2j4We5EUe9cHryd2vrCuVSdZtsZrP2PVH` | not individually checked |

## 4. Consensus and validator stack

- **Alpenglow.** On 2026-10-22 the chain moved to Agave 4.3.2 with Alpenglow (SIMD-0326) active from epoch 0 on a new genesis. Programs were reloaded at the same addresses with the same upgrade authorities. Alpenglow retires TowerBFT and Proof-of-History from the core consensus path and adds Votor (voting and finalisation) and Rotor (block propagation). The project publishes no benchmark numbers of its own; live counters are on https://clawdchain.trade/alpenglow. Votes are not on-chain transactions, so "user TPS" is reported without vote padding.
- **Tooling lineage.** The README tells the SVM-fork story with [SVMKit](https://github.com/abklabs/svmkit) (ABK Labs). Pulumi stacks for single and multi validator clusters are in `deploy/svmkit` (CHANGELOG 2026-10-23: nothing had been provisioned yet). The Rust SDK, [clawd-chain-sdk](https://github.com/Solizardking/clawd-chain-sdk), is built on Anza's `solana-sdk` (fork of commit `916c242f`, upstream crates unmodified). **Naming caution:** "SVM Kit" is ABK Labs' toolchain and Agave is Anza's validator client. Public copy should not say "Anza SVM Kit".
- **Firedancer** is on the roadmap, to run alongside Agave when its Alpenglow support is ready ([FIREDANCER.md](../../FIREDANCER.md)).
- **Single validator.** One identity (`G8n4ULCi7maxGKK6PR5QJ3MzTbhWwPRf4J4cAZkg2HHR`); a second host is planned, not running.

## 5. Post-quantum key registry (status as of 2026-12-06)

- **What is live:** `clawd-pq-key-registry-program`, deployed to Clawd Chain on 2026-12-04 as an upgradeable program (slot 19,392,805 per the SDK page). It stores one 32-byte SHA-256 Merkle commitment per Ed25519 authority over up to eight post-quantum public keys. It never sees the keys and **does not verify PQ signatures on-chain**; every write is authorised by the ordinary Ed25519 signature. Record: 120 bytes at PDA `["pq-key-registry", authority]`. Instructions: Register (0), Replace (1), Remove (2).
- **Schemes in the wire format:** FN-DSA-512 / Falcon-512 (`0x0001`, 897 B public key), SLH-DSA-SHA2-128s (`0x0010`), SLH-DSA-SHAKE-128s (`0x0011`), ML-DSA-44 (`0x0020`, 1,312 B). FN-DSA-1024, XMSS, LMS and Anza Ax ids are reserved.
- **Status:** experimental and unaudited. The repo's own guidance is **do not protect funds with it**. The upgrade authority is currently a hot test wallet (per https://clawdchain.trade/sdk), so the program can be replaced by that key's holder. No Solana mainnet, devnet or testnet deployment exists.
- **Wallet support:** Backpack does not know about PQ keys. Today the registry is for developers using the SDK ([docs/PQ-KEY-REGISTRY-INTEGRATION.md](https://github.com/Solizardking/clawd-chain-sdk/blob/main/docs/PQ-KEY-REGISTRY-INTEGRATION.md) in the SDK repo). Falcon-512 and ML-DSA-44 are also supported by `clawd-pq-signatures` for key derivation from the wallet's existing Ed25519 seed.
- **Molt — to verify before saying anything public.** Molt is the project's own Rust implementation of Falcon-512. Its repo (`Solizardking/molt`) is **private**; its README (2026-12-06) says verification works against the NIST Round 3 vectors and the SDK wire profile, key generation and signing are stubs, and nothing is deployed or audited. The listing therefore says only that Falcon-512 is a supported scheme id in the registry; it does not claim Molt is live.
- The `/far` demo (README) uses FIPS 204 ML-DSA-65 signatures in memory on the explorer and does not spend CLAWD.

## 6. Anchor layer — to verify

The repo contains `chain/anchor.js`, "In-memory Anchor runtime for the clawd chain" (Anchor discriminators, PDAs, CPI, rollback on failure) plus `test/anchor.test.js`, and `clawd-shield-main` is an Anchor project. No separately deployed, on-chain "Anchor layer" was found in the repo or on the site. Public wording should be limited to "an Anchor-compatible runtime for testing programs" until the owner confirms what the Anchor layer is.

## 7. Ecosystem a new user can try

Explorer, Launchpad (bonding-curve tokens, Core NFTs, agents) at https://launch.clawdchain.trade, Percolator perps at https://percolator.clawdchain.trade (test cUSD), Shield private transfers (testnet, unaudited, dev trusted setup) at https://shield.clawdchain.trade, Mint at https://mint.clawdchain.trade, x402 payments at https://payments.clawdchain.trade (schemes `exact`, `x402`, `mpp`, network `clawd`), ORE mining test at https://clawdchain.trade/ore, airdrop preview at https://clawdchain.trade/airdrop (nothing sent, pool size not set), read-only MCP server for agents, and the official Clawd Chain bot at https://clawdchain.trade/bot. The faucet page and airdrop page already tell users to connect Phantom, Solflare or Backpack.

## 8. Brand and assets

Mascot: Clawd. Icons at 1024/512/256/128/64/32 px plus the vector mark are in [logos/](logos/). Colours: `#ff3b5c` → `#ff8a3d` gradient, background `#07060d`, eye accent `#2ef2ff`. No Solana logo is used. Token metadata: [token/](token/).

## 9. Risk disclosures to include

- Test network: one validator, no bridge, CLAWD has no monetary value, **state may be reset** (it was re-genesised on 2026-10-22; wallets that cached the old genesis must remove and re-add the network).
- Public RPC is rate limited and disables `getProgramAccounts`. Backpack's backend reads on-chain data through a custom RPC ([Backpack docs](https://support.backpack.exchange/wallet/technical-docs/localhost-rpc-endpoints)), so heavy backend polling from a few IPs could be throttled. **to verify** with Backpack.
- The Solana mainnet `$CLAWD` community token is a different asset. Clawd Chain CLAWD cannot be bought, sold or bridged.
- PQ registry and Shield are experimental and unaudited.

## 10. Contact and community — to verify

| Item | Value |
|---|---|
| GitHub | https://github.com/Solizardking/clawd-chain |
| Feature requests | https://request.clawdchain.trade |
| X | https://x.com/clawddevs (from the owner's profile; the site does not link it) |
| Discord, Telegram, support email | none found in the repo or on the site. **to verify** |
| Backpack-facing contact person | **to verify** (the owner must supply this in the form) |

## 11. Facts still to verify (summary)

1. Faucet amount: live page and `/balance` imply **6,942** CLAWD per wallet per 12 h; MCP `faucet_info`, README and CHANGELOG say **69**; `faucet/server.js` defaults to **69,420**. Pick the intended number and fix the others.
2. `https://clawdchain.trade/docs` returns **404**. The documentation is spread across the README, https://clawdchain.trade/alpenglow, /sdk, /readme, https://api.clawdchain.trade and `llms.txt`. `docs.clawdchain.trade` fails the TLS handshake.
3. The OpenAPI description at api.clawdchain.trade still says "Agave 2.2.20"; the live validator reports 4.3.2.
4. How Backpack labels the native balance under a custom Solana RPC (it may say SOL rather than CLAWD). No browser or wallet was available to test this.
5. Backpack's form fields, listing criteria and logo specification are unpublished.
6. Molt status and the Anchor layer (sections 5 and 6).
7. Social links, support contact, Discord/Telegram.
8. The claim "one of the first to run Alpenglow" is the owner's branding and has not been independently checked.
9. Programs marked "not individually checked" above.
