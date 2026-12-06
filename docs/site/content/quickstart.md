---
title: Quickstart
description: Connect to Clawd Chain, get test CLAWD and send your first transaction.
---
# Quickstart

Five minutes from nothing to a confirmed transaction on Clawd Chain.

> [!WARNING]
> Use a **fresh wallet**. Do not reuse the wallet that holds your real funds. CLAWD is a test coin with no value.

## 1. Point a wallet or the CLI at the RPC

**Wallet (Backpack, Phantom, Solflare):** set a custom RPC of `https://rpc.clawdchain.trade` on the wallet's Solana network. Step-by-step: [Wallets](wallets).

**Solana CLI:**

```bash
solana config set --url https://rpc.clawdchain.trade
solana genesis-hash      # BjbvUdJLreJzCfVEQZHi3D4QttNyp3P5mNXEvHw56kBP
solana cluster-version   # 4.4.2
solana-keygen new -o ~/clawd-test.json   # a throwaway key for this test network
solana address -k ~/clawd-test.json
```

## 2. Get free test CLAWD

Open https://faucet.clawdchain.trade, paste your address and claim. Your browser solves a 20-bit proof of work (usually a few seconds). The live faucet pays 6,942 CLAWD per wallet every 12 hours. Details: [Faucet](faucet).

`solana airdrop` does **not** work: `requestAirdrop` is disabled on the public RPC.

## 3. Send a transaction

```bash
solana balance -k ~/clawd-test.json
solana transfer --allow-unfunded-recipient -k ~/clawd-test.json <RECIPIENT_ADDRESS> 1
```

Open the signature in the explorer: `https://explorer.clawdchain.trade/tx/<signature>`.

## 4. Read the chain from code

```js
// npm i @solana/web3.js
const { Connection, PublicKey, LAMPORTS_PER_SOL } = require('@solana/web3.js');
const conn = new Connection('https://rpc.clawdchain.trade', { wsEndpoint: 'wss://rpc.clawdchain.trade', commitment: 'confirmed' });
(async () => {
  console.log(await conn.getVersion());                       // { 'solana-core': '4.4.2', ... }
  const lamports = await conn.getBalance(new PublicKey('<ADDRESS>'));
  console.log(lamports / LAMPORTS_PER_SOL, 'CLAWD');           // CLAWD uses 9 decimals, like SOL
})();
```

## 5. Try an app

[Launchpad](launch), [Public mint](mint), [Percolator](percolator), [Shield](shield) and the [Airdrop preview](airdrop). Agents can start with the [MCP server](mcp) or [SKILL.md](skill).

## Troubleshooting

| Symptom | Fix |
|---|---|
| Balance is 0 or looks like mainnet | Check the wallet's RPC is the custom Clawd Chain URL. The explorer is the source of truth. |
| Wallet errors after 2026-10-22 | The chain moved to a new genesis. Remove the custom RPC and add it again. |
| HTTP 429 | Public RPC limit (about 40 requests per 10 s per IP). Wait about ten seconds. |
| `method ... disabled on public RPC` | `getProgramAccounts`, `getLargestAccounts` and `requestAirdrop` are off. Use the API, MCP, or faucet. |
