# Get started on Clawd Chain with Backpack Wallet

Clawd Chain is a public SVM **test** network running Alpenglow. CLAWD has no monetary value and the chain can be reset. Use a **fresh wallet** for this; do not reuse the wallet that holds your real funds.

Time needed: about five minutes. You need the Backpack browser extension or mobile app ([download](https://support.backpack.exchange/start-here/downloads)).

## Network settings

| | |
|---|---|
| RPC URL | `https://rpc.clawdchain.trade` |
| WebSocket | `wss://rpc.clawdchain.trade` |
| Genesis hash | `BjbvUdJLreJzCfVEQZHi3D4QttNyp3P5mNXEvHw56kBP` |
| Coin | CLAWD (9 decimals) |
| Explorer | https://explorer.clawdchain.trade |
| Faucet | https://faucet.clawdchain.trade |

## Step 1 — Create a fresh wallet

Open Backpack, create a new wallet (or add a new account) and back up the recovery phrase offline. Never paste your recovery phrase or private key into any website, including ours.

## Step 2 — Point Backpack at Clawd Chain (custom RPC)

Backpack has no built-in "Clawd Chain" entry yet. Clawd Chain speaks the Solana RPC protocol, so you use Backpack's custom RPC setting on the Solana network, as documented in [Backpack's Custom RPC page](https://support.backpack.exchange/wallet/actions/custom-rpc-address):

1. Click your account icon (top left) → **Settings**.
2. Choose **Solana** (not "Solana Devnet").
3. Open **RPC Connection** → **Custom**.
4. Paste `https://rpc.clawdchain.trade` and press **Update**.

Backpack now shows "Custom RPC" with that URL. Your address is the same address you use on Solana, but balances now come from Clawd Chain. While this is set, **you are not looking at Solana mainnet balances.** Switch RPC Connection back to the default when you are done.

Notes:
- The RPC must be publicly reachable. `localhost` URLs do not work in Backpack ([why](https://support.backpack.exchange/wallet/technical-docs/localhost-rpc-endpoints)).
- If Backpack later adds Clawd Chain natively, it will appear under **Add Network** (Developer Mode may be needed for test networks, see [Add Developer Testnets](https://support.backpack.exchange/wallet/actions/add-developer-testnets)). This guide will be updated then.

## Step 3 — Get free test CLAWD

1. Copy your Backpack Solana address.
2. Open https://faucet.clawdchain.trade, paste the address (no wallet connection needed) and press the claim button.
3. Your browser solves a short proof of work (20 bits, usually a few seconds), then the coins land. Limits: one claim per wallet and a per-IP cap every 12 hours. The live page currently says **6,942 CLAWD** per claim.
4. Open your address in the explorer to confirm: `https://explorer.clawdchain.trade/address/<your-address>`.

Backpack may label the balance "SOL" rather than "CLAWD" because it treats this as its Solana network (not yet confirmed in a real install). The amount is your CLAWD balance. The explorer is the source of truth if the wallet looks stale.

## Step 4 — Send your first transaction

1. Create a second account in Backpack (or use a friend's address).
2. Send a small amount, for example 1 CLAWD, to it.
3. Copy the transaction signature and open `https://explorer.clawdchain.trade/tx/<signature>`.
4. Fees are tiny; the public RPC is rate limited to about 40 requests per 10 seconds per IP, so avoid refresh-spamming.

## Step 5 — Try an app

- **Launchpad** (tokens on a bonding curve, Core NFTs, agents): https://launch.clawdchain.trade
- **Public NFT mint**: https://mint.clawdchain.trade
- **Percolator test perps**: https://percolator.clawdchain.trade
- **Airdrop points preview**: https://clawdchain.trade/airdrop (nothing has been sent; pool size not set)

Each app asks you to connect a wallet. Backpack, Phantom and Solflare are named on the faucet and airdrop pages. Check the network shown in the popup before you sign.

## Developers: check the RPC from a terminal

```bash
solana config set --url https://rpc.clawdchain.trade
solana genesis-hash        # BjbvUdJLreJzCfVEQZHi3D4QttNyp3P5mNXEvHw56kBP
solana cluster-version     # 4.3.2
# or run the bundled live check
bash docs/backpack-listing/verify-rpc.sh
```

## About Alpenglow, post-quantum keys and Anchor on Clawd Chain

- **Alpenglow** consensus has been active since the chain's current genesis (2026-10-22). Live finality counters: https://clawdchain.trade/alpenglow.
- **Post-quantum key registry** (experimental, unaudited): program `ArWFpGyeMPSno5dVwcYoHoCuSR2qA8RMHn845AADPWvD` stores a commitment to an authority's Falcon-512, SLH-DSA or ML-DSA-44 public keys. Backpack does not create or use these keys; this is for developers using [clawd-chain-sdk](https://github.com/Solizardking/clawd-chain-sdk). Do not protect funds with it. Details: https://clawdchain.trade/sdk.
- **Anchor:** an Anchor-compatible in-memory runtime ships in this repo (`chain/anchor.js`) for testing programs.

## Troubleshooting

| Symptom | Fix |
|---|---|
| Balance is 0 or looks like mainnet | Make sure RPC Connection is on **Custom** with the URL above, then lock and unlock Backpack. Check the explorer. |
| Wallet shows an old network or errors after the 2026-10-22 reset | Remove the custom RPC and add it again so the wallet picks up the new genesis. |
| Faucet says wait / limit reached | One claim per wallet and an IP cap per 12 hours. |
| Requests fail with 429 | You hit the public rate limit; wait about ten seconds. |
| Token you created shows no name or logo | Add Metaplex Token Metadata to the mint (Token Metadata program `metaqbxxUerdq28cj1RbAWkYQm3ybzjb6a8bt518x1s` is on the chain). Backpack reads Metaplex fungible metadata. |
| Transaction preview looks wrong | Wallets can simulate against the wrong network. Confirm the RPC, and never sign something you do not understand. |

Safety: CLAWD on this chain is a test coin. The Solana mainnet `$CLAWD` community token is a different asset and cannot be moved here. Nobody from the project will ask for your recovery phrase.

Support: open an issue at https://github.com/Solizardking/clawd-chain/issues or a request at https://request.clawdchain.trade.
