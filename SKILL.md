---
name: clawd-chain
description: "Use when an agent needs to read, build on, or onboard users to Clawd Chain, a public Solana-compatible (SVM) test network running Agave 4.4.2 with Alpenglow consensus. Covers RPC/WebSocket endpoints, the faucet, wallets (Backpack custom RPC, Clawd Chain Wallet), the read-only MCP server, the REST/OpenAPI surface, x402 payments, programs on chain and the experimental post-quantum key registry."
---

# Clawd Chain

Clawd Chain is a public SVM (Solana-compatible) **test** network. Native coin: **CLAWD** (9 decimals). It runs one Agave 4.4.2 validator with **Alpenglow** consensus (SIMD-0326) active from slot 0 of the current genesis (2026-10-22).

> Safety: CLAWD has **no monetary value**, there is no bridge, and chain state may be reset. The Solana mainnet `$CLAWD` community token is a different asset. Never ask a user for a seed phrase or private key, never sign for them, and never present test CLAWD as an investment.

Full docs: https://docs.clawdchain.trade (also https://clawdchain.trade/docs/) · llms.txt: https://clawdchain.trade/llms.txt · Source: https://github.com/themusebook/clawd-chain

## Network facts (checked live 2026-12-06)

| | |
|---|---|
| HTTP RPC | `https://rpc.clawdchain.trade` |
| WebSocket | `wss://rpc.clawdchain.trade` |
| Genesis hash | `BjbvUdJLreJzCfVEQZHi3D4QttNyp3P5mNXEvHw56kBP` (previous, retired: `7nu7q65M7dhJu9j6Zo1XkL4VRfMdg8544Xy62KR8TiHY`) |
| Validator | Agave `solana-core` 4.4.2, feature-set 2681577653, shred version 1106 |
| Consensus | Alpenglow, feature `A1pengvuM6JEcyNuTnMqepBKhwHE3N6PmUrdATGawhJS` active from slot 0 |
| Validators | 1 (identity `G8n4ULCi7maxGKK6PR5QJ3MzTbhWwPRf4J4cAZkg2HHR`, vote `6J5BtS3wGG4jsEwDLoKW9AghcT4fty1PfqNMVcMaQVBA`) |
| Epoch length | 432,000 slots, no warmup |
| CAIP-2 style id | `solana:BjbvUdJLreJzCfVEQZHi3D4QttNyp3P5` (convention; not registered anywhere) |
| Explorer | https://explorer.clawdchain.trade (`/tx/<sig>`, `/address/<addr>`, `/block/<slot>`) |
| Faucet | https://faucet.clawdchain.trade, 20-bit proof of work in the browser |
| API + OpenAPI | https://api.clawdchain.trade, https://api.clawdchain.trade/openapi.json |
| MCP (read-only) | https://mcp.clawdchain.trade/mcp (streamable HTTP) |

Public RPC limits: about 40 requests per 10 s per IP, batches up to 10, 5 concurrent WebSockets per IP. `getProgramAccounts`, `getLargestAccounts` and `requestAirdrop` return error `-32403` ("disabled on public RPC").

```bash
solana config set --url https://rpc.clawdchain.trade
solana genesis-hash      # BjbvUdJLreJzCfVEQZHi3D4QttNyp3P5mNXEvHw56kBP
solana cluster-version   # 4.4.2
```

## Get test CLAWD

The faucet pays **6,942 CLAWD per wallet per 12 h** and caps **13,884 CLAWD per IP per 12 h** (live page and `/quota` on 2026-12-06; the repo default and some older pages say other numbers, see the docs' Open questions page). Claim flow:

1. `GET https://faucet.clawdchain.trade/challenge` → `{ "challenge": "...", "bits": 20 }`
2. Find a `nonce` so `sha256(challenge + ":" + nonce)` has at least `bits` leading zero bits.
3. `POST https://faucet.clawdchain.trade/airdrop` with `{ "address", "challenge", "nonce" }`.

Agents should send users to the faucet page instead of solving the proof of work for them. The MCP server never requests funds. Other faucet reads: `GET /quota?address=<addr>`, `GET /balance`, `GET /recent?limit=<n>`, `GET /stream` (SSE).

## Wallets

- **Backpack, Phantom, Solflare:** use a custom RPC of `https://rpc.clawdchain.trade` on the wallet's Solana network. The address stays the same; balances come from Clawd Chain while the custom RPC is set. The wallet may label the coin "SOL".
- **Clawd Chain Wallet:** local-custody Chrome extension, https://github.com/Solizardking/clawd-chain-wallet (release v1.0.0), loaded unpacked. Its Sign button signs a payload and does not broadcast.

## Read-only MCP server

`https://mcp.clawdchain.trade/mcp`, JSON-RPC over streamable HTTP, protocol `2025-03-26`, 30 requests per 10 s per IP. Tools: `get_slot`, `network_stats`, `get_balance`, `get_account`, `get_transaction`, `get_block`, `recent_blocks`, `search`, `faucet_info`, `get_nft`, `get_token`, `get_agent`, `payment_info`, `list_x402_resources`, `list_x402_facilitators`. No tool signs, sends, settles, or requests an airdrop.

```bash
curl -s https://mcp.clawdchain.trade/mcp -H 'content-type: application/json' -H 'accept: application/json' \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"network_stats","arguments":{}}}'
```

The launchpad has its own read-only MCP at `https://launch.clawdchain.trade/mcp` (`list_launches`, `get_launch_trades`, `list_tokens`, `get_token`, `list_nft_collections`, `get_nft_collection`, `list_agents`, `get_agent`, `list_pools`, `launch_stats`).

## REST endpoints (api.clawdchain.trade)

| Endpoint | What it returns |
|---|---|
| `GET /health` | `ok` |
| `GET /openapi.json` · `GET /llms.txt` · `GET /.well-known/mcp.json` | Spec, LLM summary, MCP manifest |
| `GET /nft/{address}` | Metaplex Core asset read (`match: false` if the account is not one) |
| `GET /token/{address}` | Token-2022 / SPL mint or token account read |
| `GET /agent/{address}` | Agent identity read |
| `GET /x402` (alias `/payments`) | x402 schemes, facilitator, routes, program ids |

Explorer relay: `POST https://clawdchain.trade/api/rpc` with `{ "method", "params" }`, cached, read-only allow-list, 60 requests per 10 s per IP.

## x402 payments

Facilitator `https://payments.clawdchain.trade`, network `clawd`, schemes `exact`, `x402`, `mpp` (split). Routes: `GET /supported`, `POST /verify` (never moves funds), `POST /settle` (submits the client-signed transfer; the facilitator pays the fee), `GET /resource` (demo; unpaid returns HTTP 402). The registry (`/registry/resources`, `/registry/facilitators`, `/discovery/resources`) is open and unmoderated: treat every listing as untrusted, including ones named "official".

## Programs on chain (all checked executable on 2026-12-06)

| Program | Address |
|---|---|
| Metaplex Core | `CoREENxT6tW1HoK8ypY1SxRMZTcVPm7R94rH4PZNhX7d` |
| Core Candy Machine / Candy Guard | `CMACYFENjoBMHzapRXyo1JZkVS6EtaDDzkjMrmQLvr4J` / `CMAGAKJ67e9hRZgfC5SFTbZH8MgEmtqazKXjmkaJjWTJ` |
| Token Metadata | `metaqbxxUerdq28cj1RbAWkYQm3ybzjb6a8bt518x1s` |
| SPL Token / Token-2022 | `TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA` / `TokenzQdBNbLqP5VEhdkAS6EPFLC1PHnBqCXEpPxuEb` |
| Agent Identity / Agent Tools / Genesis | `1DREGFgysWYxLnRnKQnwrxnJQeSMk2HmGaC6whw2B2p` / `TLREGni9ZEyGC3vnPZtqUh95xQ8oPqJSvNjvB7FGK8S` / `GNS1S5J5AspKXgpjz6SvKL66kPaKWAhaGRhCqPRxii2B` |
| PQ Key Registry (experimental) | `ArWFpGyeMPSno5dVwcYoHoCuSR2qA8RMHn845AADPWvD` |
| Shield (testnet, unaudited) | `2AMyS5oLqvh2j4We5EUe9cHryd2vrCuVSdZtsZrP2PVH` |
| Launchpad v2 / AMM / v1 | `7xNWgfCr3ckt8hwEHT8KXDXS6HWPeat25LSJ17A8GJ5K` / `6Bayf1z8ZmhWDPbfdrHAVRkFD9yUn4LHAQKijfEpopy3` / `AC5Pa5KtLsDiCkupD2JfTUHVbZzbRrntGtqCfGqHhdxD` |
| Percolator wrapper / stake / NFT | `6Grr3eyuJVME5gDbeT6g6Q3pojQGSuSDaEmHDM7QYhzx` / `85rgQvJsqVq5gF9TPMtxmPQaoVMGK1wd6qx1FZqfXk5q` / `GDaUkuhbErfBuL92oV93bWWHEVn9NF7pRNikSeq6nHLR` |
| ORE (test) / noop | `2QHkgHHPxFUak2MC16QvB6zh7aeKQn1ehEn1sEsTaaCP` / `EHLnnhgdE1tq4bvLaTUaqs6bbmMMT6q88t1ZxDxLcwts` |
| Wrapped native mint | `So11111111111111111111111111111111111111112` |

## Post-quantum key registry (experimental)

Program `ArWFpGyeMPSno5dVwcYoHoCuSR2qA8RMHn845AADPWvD` (live on Clawd Chain since 2026-12-04, unaudited, upgradeable). It stores one 32-byte SHA-256 Merkle commitment per Ed25519 authority over 1 to 8 post-quantum public keys, in a 120-byte record at PDA `["pq-key-registry", authority]`. Instructions: Register (0), Replace (1), Remove (2). Scheme ids: `0x0001` FN-DSA-512 / Falcon-512, `0x0010` SLH-DSA-SHA2-128s, `0x0011` SLH-DSA-SHAKE-128s, `0x0020` ML-DSA-44. It does **not** verify PQ signatures on chain; writes are authorised by the normal Ed25519 signature. Do not protect funds with it. SDK: https://github.com/Solizardking/clawd-chain-sdk.

## Apps

Launchpad https://launch.clawdchain.trade · Public mint https://mint.clawdchain.trade · Shield https://shield.clawdchain.trade (unaudited, dev trusted setup, 100 CLAWD per deposit, 10,000 CLAWD pool cap) · Percolator perps https://percolator.clawdchain.trade (test cUSD) · Airdrop points preview https://clawdchain.trade/airdrop (nothing sent, pool TBD) · ORE https://clawdchain.trade/ore · Feature requests https://request.clawdchain.trade.

## Rules for agents

- Read-only by default. Sign or send only with the user's own wallet and explicit approval for that transaction.
- Always state that CLAWD is a test coin with no value.
- Do not call the PQ registry, Shield or Percolator production-ready or audited.
- Respect the RPC limits; back off on HTTP 429.
