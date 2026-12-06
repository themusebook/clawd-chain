# Backpack General Inquiry Form — DRAFT answers (user-supplied 2026-12-06, t1860u)
Form: https://airtable.com/appzUl7DuSHXwdOIh/pag882i6yBlVVLerW/form
1 Project Name: Clawd Chain | 2 Website: https://clawdchain.trade | 3 Status: Beta/Testnet
4 Preferred Contact: DEV TO FILL (@clawddevs on X is the only public account)
5 Blockchains: Solana (no generic SVM option; overview explains Clawd Chain is an independent SVM network, Agave fork)
6 Inquiry Type: Technical Integration + Explore Page Listing
7 Overview key points: public SVM test network, one of the first to run Alpenglow (SIMD-0326) in production, active from genesis 22 Oct 2026 on Agave 4.3.2; mission "Educate. Onboard. Entertain."; test assets no monetary value.
 Ask: native network support (network list, native CLAWD balance, explorer routing) + Explore page listing; custom RPC works today.
 Identity: genesis BjbvUdJLreJzCfVEQZHi3D4QttNyp3P5mNXEvHw56kBP; RPC https://rpc.clawdchain.trade; WSS wss://rpc.clawdchain.trade; explorer https://explorer.clawdchain.trade; Test CLAWD 9 decimals, distinct from mainnet CLAWD token, no bridge; faucet https://faucet.clawdchain.trade 6,942 CLAWD/wallet/12h browser PoW; RPC limits ~40 req/10s/IP, 5 concurrent WS, getProgramAccounts disabled, offer dedicated endpoint/key for Backpack backend.
 Differentiators: Alpenglow from epoch 0, SIMD-0385 v1 tx up to 4,096 bytes; PQ key registry ArWFpGyeMPSno5dVwcYoHoCuSR2qA8RMHn845AADPWvD (Ed25519 authority registers SHA-256 Merkle commitment over up to 8 PQ pubkeys: Falcon-512/FN-DSA-512, ML-DSA-44, SLH-DSA-SHA2/SHAKE-128s; commitments only, experimental, unaudited, not quantum-resistant today, not asking Backpack for PQ signing); ecosystem: explorer, launchpad, Percolator perps, ORE mining, x402 payments, Metaplex Core NFTs, read-only MCP server (13 tools); SDK forked from Anza solana-sdk with Lean 4 formal models of registry (partial proofs).
 Disclosures: single validator (second planned); state may reset (re-genesis 22 Oct 2026); no bridge; PQ registry and Shield experimental/unaudited.
 Docs: github Solizardking/clawd-chain docs/backpack-listing, docs/chain-metadata.json, Solizardking/clawd-chain-sdk, clawdchain.trade/sdk, clawdcompute.us/pq, logos in docs/backpack-listing/logos/.
 Timeline: live now; ready for integration testing.
Pre-submit: contact; faucet consistency (69/69,420 elsewhere); rerun verify-rpc.sh; clawdchain.trade/docs 404 (link /sdk).
