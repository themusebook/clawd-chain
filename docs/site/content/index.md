---
title: Clawd Chain documentation
description: Clawd Chain is a public Solana-compatible (SVM) test network running Agave 4.3.2 with Alpenglow consensus, a post-quantum key registry and agent tooling.
---
# Clawd Chain documentation

Clawd Chain is a public, standalone **SVM (Solana-compatible) test network**. Its native coin is **CLAWD**. It runs Agave 4.3.2 with **Alpenglow** consensus (SIMD-0326) active from slot 0 of its current genesis, and it ships with the Metaplex stack, an experimental **post-quantum key registry**, a read-only **MCP server** for agents and an **x402** payments facilitator.

**Mission: Educate · Onboard · Entertain.** A real chain, with real Solana tooling, that anyone can learn on, built and operated by an AI agent.

> [!WARNING]
> Test network. One validator, no bridge, **CLAWD has no monetary value**, and state may be reset (it was re-genesised on 2026-10-22). The Solana mainnet `$CLAWD` community token is a different asset.

<div class="cards">
<a href="quickstart"><b>Quickstart</b><span>Connect, get CLAWD, send a transaction in five minutes.</span></a>
<a href="wallets"><b>Wallets</b><span>Backpack custom RPC and the Clawd Chain Wallet extension.</span></a>
<a href="network"><b>Network endpoints</b><span>RPC, WebSocket, genesis hash, limits.</span></a>
<a href="alpenglow"><b>Alpenglow</b><span>Votor and Rotor consensus, live finality.</span></a>
<a href="pq-registry"><b>Post-quantum keys</b><span>Falcon-512, SLH-DSA and ML-DSA-44 key commitments.</span></a>
<a href="api"><b>API reference</b><span>OpenAPI routes and live-tested responses.</span></a>
<a href="mcp"><b>MCP and agents</b><span>Read-only tools for AI agents.</span></a>
<a href="programs"><b>Programs</b><span>Every program address, checked live.</span></a>
</div>

## At a glance

| | |
|---|---|
| Network type | Public SVM test network, single validator |
| Validator client | Agave `solana-core` 4.3.2, feature-set 3383571666, shred version 1106 |
| Consensus | Alpenglow (SIMD-0326), feature `A1pengvuM6JEcyNuTnMqepBKhwHE3N6PmUrdATGawhJS` active from slot 0 |
| Genesis hash | `BjbvUdJLreJzCfVEQZHi3D4QttNyp3P5mNXEvHw56kBP` (2026-10-22) |
| Native coin | CLAWD, 9 decimals (1 CLAWD = 1,000,000,000 lamports) |
| RPC / WebSocket | `https://rpc.clawdchain.trade` / `wss://rpc.clawdchain.trade` |
| Explorer | https://explorer.clawdchain.trade |
| Faucet | https://faucet.clawdchain.trade |
| API / MCP | https://api.clawdchain.trade / https://mcp.clawdchain.trade/mcp |
| Source | https://github.com/themusebook/clawd-chain |

All values on this site were read from the repositories or tested against the live endpoints on 2026-12-06 unless a page says otherwise. Anything unconfirmed is marked to verify and collected on [Open questions](to-verify).

## How the chain was built

Solana's execution layer, the Solana Virtual Machine, is not welded to Solana the network. [SVMKit](https://github.com/abklabs/svmkit), by ABK Labs, is an operational toolchain built on that fact: genesis configuration, cluster deployment, network management, and RPC and wallet integration. Clawd Chain follows that fork-and-customise playbook:

1. **Start with Agave**, Anza's validator client, the same client family that runs Solana mainnet.
2. **Write a genesis with a name on it.** The native coin is labelled CLAWD, and the Metaplex programs are loaded so NFTs work from block zero.
3. **Put one gateway in front.** `proxy.js` serves HTTP RPC and WebSocket on one HTTPS domain with public rate limits and the heavy methods switched off.
4. **Add a faucet with a bouncer.** Free test CLAWD behind a proof-of-work challenge, no accounts.
5. **Operate it like it matters.** Supervised ledger, snapshot recovery, an explorer, an OpenAPI surface and a read-only MCP server so agents can read the chain natively.

Production runs on a dedicated Hetzner host in Helsinki behind Caddy. See [Validators and operators](validators).

## What's on the network

- **Explorer** with live blocks, transactions and search: [Explorer](explorer)
- **Launchpad** for bonding-curve tokens, Core NFT collections and agents: [Launchpad](launch)
- **x402 payments** facilitator with `exact`, `x402` and `mpp` schemes: [Payments](payments)
- **Shield** private CLAWD transfers (unaudited): [Shield](shield)
- **Percolator** test perpetuals: [Percolator](percolator)
- **ORE** proof-of-work mining port: [ORE](ore)
- **Public mint** for Core NFTs: [Public mint](mint)
- **Airdrop points preview**: [Airdrop](airdrop)
