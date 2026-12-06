---
title: Wallets
description: Use Clawd Chain from Backpack, Phantom or Solflare with a custom RPC, or with the Clawd Chain Wallet extension.
---
# Wallets

Clawd Chain speaks the Solana JSON-RPC protocol and uses the same Ed25519 address format, so any Solana wallet that accepts a custom RPC URL can use it. Your address is the same address you use on Solana; only the balances change while the custom RPC is set.

> [!WARNING]
> While a wallet points at Clawd Chain, you are **not** looking at Solana mainnet balances. Switch the RPC back when you are done, check the network before you sign anything, and never paste a recovery phrase into any website.

## Network settings

| | |
|---|---|
| RPC URL | `https://rpc.clawdchain.trade` |
| WebSocket | `wss://rpc.clawdchain.trade` |
| Genesis hash | `BjbvUdJLreJzCfVEQZHi3D4QttNyp3P5mNXEvHw56kBP` |
| Coin | CLAWD, 9 decimals |
| Explorer | https://explorer.clawdchain.trade |
| Faucet | https://faucet.clawdchain.trade |

## Backpack (custom RPC)

Backpack has no built-in Clawd Chain entry yet, so use its custom RPC setting on the Solana network, as described in [Backpack's Custom RPC page](https://support.backpack.exchange/wallet/actions/custom-rpc-address):

1. Create a fresh wallet or account and back up its recovery phrase offline.
2. Click your account icon (top left) → **Settings**.
3. Choose **Solana** (not "Solana Devnet").
4. Open **RPC Connection** → **Custom**.
5. Paste `https://rpc.clawdchain.trade` and press **Update**.
6. Copy your Solana address and claim CLAWD at the [faucet](faucet).

Notes:

- Backpack may label the balance "SOL" because it treats this as its Solana network. The amount is your CLAWD balance. This label has not been confirmed in a real install: to verify.
- The RPC must be publicly reachable. Backpack does not accept `localhost` URLs ([why](https://support.backpack.exchange/wallet/technical-docs/localhost-rpc-endpoints)).
- A native Backpack network listing has been prepared but **not submitted**. The listing package is in [`docs/backpack-listing`](https://github.com/themusebook/clawd-chain/tree/main/docs/backpack-listing). Backpack's only documented intake is its [Collaboration and Integration Application Form](https://support.backpack.exchange/wallet/actions/collaboration-application-form).

## Phantom and Solflare

The faucet page tells users to open **Settings → Network** (or Developer settings) and switch to a custom RPC with `https://rpc.clawdchain.trade`. Menu names differ between wallet versions: to verify for each wallet.

## Clawd Chain Wallet (Chrome extension)

A local-custody Chrome wallet built for this chain. The seed stays in the browser's extension storage.

- Source: https://github.com/Solizardking/clawd-chain-wallet
- Release: https://github.com/Solizardking/clawd-chain-wallet/releases/tag/v1.0.0
- Animated README with the wallet mounted in the page: https://clawdchain.trade/readme (same page as `/wallet`)

Install:

1. Download the `v1.0.0` release and unzip it, or clone the repository.
2. Open `chrome://extensions` and turn on **Developer mode**.
3. Choose **Load unpacked** and select the folder that contains `manifest.json` (manifest v3).

What it does:

- Reads balances from `https://rpc.clawdchain.trade`.
- **Get CLAWD** asks the faucet for a proof-of-work challenge, solves it in the browser and posts the solution.
- **Sign** writes an Ed25519 signature over `{sender, recipient, amount, network:"clawd"}`. It does **not** broadcast a transaction.

The extension source also lives in this repository under `extension/`. The wallet README notes that the Shield pool was reset and 1.99 test CLAWD in the old pool stays stuck.

## Token names and logos in wallets

Wallets read Metaplex fungible metadata. If a token you created shows no name or logo, add metadata with the Token Metadata program `metaqbxxUerdq28cj1RbAWkYQm3ybzjb6a8bt518x1s`, which is on chain. Token-2022 mints can also carry on-mint name and symbol.
