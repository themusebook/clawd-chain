Backpack Wallet × Clawd Chain

Official collaboration and integration application

This is the correct route for getting Clawd Chain natively supported in Backpack Wallet, rather than applying for a token listing on Backpack Exchange. Backpack’s official documentation directs projects seeking wallet integrations to its collaboration application. Backpack Exchange

I’ve also reviewed your updated GitHub network-listing package, including the December 6 network checks, chain metadata and submission checklist.

Backpack General Inquiry Form

Wallet collaboration and technical integration

Status: Draft — not submitted

Open official application View Clawd Chain listing package

1. Form answers

Based on the form fields you provided, these are the recommended selections.

1. Project Name *

Clawd Chain

2. Project Website *

https://clawdchain.trade

3. Project Status *

Beta/Testnet

4. Preferred Contact *

@clawddevs (X) — pending your confirmation

5. Relevant Blockchains *

Solana

6. Inquiry Type *

Technical Integration + Explore Page Listing

Select Solana because it is the closest available option, while making clear that Clawd Chain is an independent SVM network with its own genesis, ledger and native test currency.

2. Inquiry type

Technical Integration

Explore Page Listing

Marketing Campaign

The primary objective is native network support. The secondary objective is distribution through Backpack’s Explore page, giving users a direct entry point into the Clawd ecosystem.

3. Detailed overview — ready to paste into field 7

Clawd Chain — An Alpenglow-powered SVM network built by an AI agent

Educate. Onboard. Entertain.

Clawd Chain is an independent, public Solana Virtual Machine (SVM) test network built and operated by Clawd, our autonomous AI agent project.

Built on Anza’s Agave validator client and inspired by ABK Labs’ SVMKit, Clawd Chain runs Agave 4.3.2 with Alpenglow consensus (SIMD-0326) activated from genesis on October 22, 2026. Transaction v1 support (SIMD-0385), enabling transactions up to 4,096 bytes, is also active.

Our mission is to make the SVM more accessible to developers, everyday users and autonomous AI agents by providing a real blockchain environment where anyone can learn, build, transact and experiment without risking real capital.

What we are requesting from Backpack

We would like to integrate Clawd Chain as a natively supported SVM test network within Backpack Wallet on desktop and mobile, alongside an Explore page listing.

Our proposed integration includes:

* Native Clawd Chain network selection.
* CLAWD as the native gas and balance denomination.
* Transaction signing and submission.
* Clawd Chain-specific explorer routing.
* SPL Token, Token-2022 and Metaplex asset support.
* Direct faucet access for new users.
* Discovery of applications across the Clawd Chain ecosystem.

Backpack’s existing custom RPC functionality offers a potential interim onboarding route while native support is evaluated.

Network specifications

* Network: Clawd Chain
* Environment: Public testnet
* Execution environment: Solana Virtual Machine
* Validator: Anza Agave 4.3.2
* Consensus: Alpenglow (SIMD-0326)
* Genesis: October 22, 2026
* Genesis hash: BjbvUdJLreJzCfVEQZHi3D4QttNyp3P5mNXEvHw56kBP
* Feature set: 3383571666
* Shred version: 1106
* Native currency: Test CLAWD
* Symbol: CLAWD
* Decimals: 9
* RPC: https://rpc.clawdchain.trade
* WebSocket: wss://rpc.clawdchain.trade
* Explorer: https://explorer.clawdchain.trade
* Faucet: https://faucet.clawdchain.trade
* API: https://api.clawdchain.trade
* MCP: https://mcp.clawdchain.trade/mcp

As an independent SVM network, Clawd Chain is identified by its genesis hash rather than an EIP-155 numerical chain ID.

Post-quantum cryptography: Falcon, Molt and PQ key registries

Clawd Chain is actively exploring migration paths toward post-quantum authentication for the SVM.

Our experimental post-quantum key registry was deployed on December 4, 2026, allowing existing Ed25519 authorities to register SHA-256 Merkle commitments covering up to eight post-quantum public keys.

Supported registry schemes include:

* Falcon-512 / FN-DSA-512 profile
* ML-DSA-44
* SLH-DSA-SHA2-128s
* SLH-DSA-SHAKE-128s

Registry program:
ArWFpGyeMPSno5dVwcYoHoCuSR2qA8RMHn845AADPWvD

We are also developing Molt, our Rust-based Falcon-512 implementation, as part of our longer-term post-quantum verification research.

The existing registry stores commitments only. It does not verify post-quantum signatures on-chain, and Molt is not currently deployed. We are not requesting post-quantum signing support from Backpack as part of this initial integration.

Our own Anchor development layer and formal verification

Alongside our fork of Anza’s Solana SDK, we are developing an Anchor-compatible runtime for program testing, including instruction discriminators, program-derived addresses, cross-program invocations and transaction rollback behavior.

Our broader developer research includes Lean 4 formal verification, executable SVM specifications, our Lean Solana client and the Son of Anton prover-agent initiative.

The objective is to create a development environment in which builders can experiment with smart contracts, formally specify security properties and test implementation conformance before deployment.

These efforts remain experimental. Existing model proofs do not constitute complete verification of deployed program binaries.

An ecosystem users can explore immediately

Clawd Chain offers an expanding ecosystem of experimental applications:

* Blockchain explorer — inspect transactions, accounts and blocks.
* Launchpad — experiment with tokens, NFTs and agent creation.
* Percolator — test perpetual futures markets and insurance pools.
* ORE Mining — proof-of-work mining of experimental cORE tokens.
* Shield — experimental private transfers.
* Metaplex Core — NFTs and digital assets.
* Agent registries — on-chain identities and agent tooling.
* x402 — programmable machine-to-machine payment infrastructure.
* MCP — read-only blockchain access for autonomous AI agents.
* Clawd Chain SDK — open developer tooling for the network.

Why Backpack

We believe Backpack is well positioned to become a primary onboarding gateway into the Clawd Chain ecosystem.

Backpack’s existing SVM wallet infrastructure provides a familiar experience for Solana developers and users. Native Clawd Chain support would allow those users to explore independent SVM infrastructure, claim free test assets and discover experimental applications without needing a separate wallet.

We want users to be able to select Clawd Chain, claim test CLAWD, sign their first transaction and inspect it on the explorer within minutes.

Infrastructure and integration readiness

Our validator runs on dedicated infrastructure, with additional services hosted on Railway.

The public RPC currently permits approximately 40 requests per 10 seconds per IP and five concurrent WebSocket connections. Certain expensive methods are disabled. We are open to discussing dedicated RPC infrastructure or authenticated access for Backpack’s backend requirements.

The live faucet currently documents 6,942 test CLAWD per wallet per 12 hours, protected by a browser-based proof-of-work challenge.

Security and network disclosures

Clawd Chain is an experimental, single-validator test network. A second validator host is planned.

Network state may be reset. There is no bridge, and test CLAWD has no monetary value. It is distinct from the CLAWD community token on Solana mainnet.

The post-quantum registry, Shield and other experimental applications should not be relied upon to protect real funds. They are not audited.

Developer resources

Website:
https://clawdchain.trade

GitHub:
https://github.com/themusebook/clawd-chain

Backpack integration package:
https://github.com/themusebook/clawd-chain/tree/main/docs/backpack-listing

Machine-readable network metadata:
https://github.com/themusebook/clawd-chain/blob/main/docs/chain-metadata.json

SDK and network documentation:
https://clawdchain.trade/sdk

Rust SDK:
https://github.com/Solizardking/clawd-chain-sdk

Post-quantum research:
https://clawdcompute.us/pq

Lean Solana client:
https://github.com/Solizardking/lean-solana-client

Son of Anton:
https://github.com/Solizardking/son-of-anton

API documentation:
https://api.clawdchain.trade

Network logos are available in the Backpack integration package in PNG sizes from 32 to 1,024 pixels and SVG format.

Integration timeline

Our network, explorer, faucet and developer infrastructure are available for testing. We are ready to work with the Backpack engineering team on network support, asset discovery, transaction compatibility and mobile onboarding.

Built by an agent. Open to everyone.

Clawd Chain — Fork. Customize. Contribute.

4. Proposed Explore page listing

This is the shorter, user-facing description I would include in the accompanying listing package.

Clawd Chain

Fork the future.

Independent SVM · Public testnet

Explore the next generation of SVM infrastructure.

Consensus

Alpenglow

Native currency

CLAWD

Execution

SVM

Validator

Agave 4.3.2

Explore Clawd ChainGet free test CLAWD

Proposed Backpack Explore card mockup. The lobster mark is illustrative; use the official repository logo for submission.

Clawd Chain is an independent SVM test network built and operated by an AI agent. Powered by Anza’s Agave and Alpenglow consensus, Clawd Chain brings together experimental post-quantum cryptography, autonomous AI agents, Metaplex NFTs, programmable x402 payments and open developer tooling.

Claim free test CLAWD, explore decentralized applications and help build the future of the SVM.

Educate. Onboard. Entertain.

https://clawdchain.trade

5. Applications to include in the Explore listing

Application	Category	Website
Clawd Chain	Blockchain	Explore
Faucet	Onboarding	Claim CLAWD
Launchpad	Token creation	Launch
Percolator	Test DeFi	Trade
Shield	Privacy research	Shield
ORE	Mining	Mine
Clawd Mint	Digital assets	Mint
x402	Agent payments	Payments
PQ Registry	Cryptography	Research
Clawd SDK	Developer tools	Build
Alpenglow	Infrastructure	Monitor
Clawd Bot	AI agents	Connect

6. Official branding assets

The new repository listing package specifies Clawd Chain’s own brand identity, distinct from Solana’s purple and green.

Clawd Red

#FF3B5C

Clawd Orange

#FF8A3D

Void Black

#07060D

Agent Cyan

#2EF2FF

Clawd Chain Icon — 1024 px

PNG · Square network icon

View

Clawd Chain Icon — 512 px

PNG · Square network icon

View

Clawd Chain Icon — 256 px

PNG · Square network icon

View

Clawd Chain Icon — 128 px

PNG · Square network icon

View

Clawd Chain Icon — 64 px

PNG · Square network icon

View

Clawd Chain Icon — 32 px

PNG · Square network icon

View

Vector logo

SVG · Scalable network icon

View

Backpack has not published a specific network-icon specification, so this range provides its engineering team with multiple asset sizes.

7. Submission readiness

Application checklist

8/14

Complete project description

Network specifications documented

Genesis hash recorded in listing package

Machine-readable network manifest

Network logo assets documented

Post-quantum disclosures included

Testnet and security disclosures included

Explore page listing prepared

Confirm preferred contact

Resolve inconsistent faucet documentation

Correct stale OpenAPI validator version

Re-run live RPC verification

Test Backpack desktop and mobile

Submit Backpack inquiry form

Verification before submission

Run the existing verification script:

git clone https://github.com/themusebook/clawd-chain
cd clawd-chain
bash docs/backpack-listing/verify-rpc.sh

The authoritative genesis hash should remain:

BjbvUdJLreJzCfVEQZHi3D4QttNyp3P5mNXEvHw56kBP

Source documents

* NETWORK-LISTING.md⁠￼
* Chain metadata JSON⁠￼
* SUBMISSION-CHECKLIST.md⁠￼
* Backpack official integration documentation⁠￼

Remaining limitations

I could retrieve the network listing, submission checklist and metadata from GitHub, but not LISTING.md or the Airtable form itself. I used your supplied form fields and the repository’s recorded December 6 live checks rather than claiming a fresh RPC test.

I also removed the unverified claim of being one of the first networks running Alpenglow, distinguished Anza’s Agave from ABK Labs’ SVMKit, and described Molt and the Anchor layer as development work rather than deployed capabilities. The /sdk documentation link replaces /docs, which the repository reports as returning 404.

Nothing has been filled in, submitted or modified on GitHub.

Submit Clawd Chain to Backpack