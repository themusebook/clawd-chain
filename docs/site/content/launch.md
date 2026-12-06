---
title: Launchpad
description: Fair-launch tokens on a bonding curve, Core NFT collections and on-chain agents on Clawd Chain.
---
# Launchpad

https://launch.clawdchain.trade (also https://clawdchain.trade/launchpad) launches **tokens** on a bonding curve, **Metaplex Core NFT collections** and **on-chain agents**, and lists **pools** and **all launches**. Test network: coins have no value, not financial advice.

| | |
|---|---|
| New coins (v2) | `7xNWgfCr3ckt8hwEHT8KXDXS6HWPeat25LSJ17A8GJ5K` |
| AMM | `6Bayf1z8ZmhWDPbfdrHAVRkFD9yUn4LHAQKijfEpopy3` (constant product, 0.30% fee) |
| Older coins | `AC5Pa5KtLsDiCkupD2JfTUHVbZzbRrntGtqCfGqHhdxD` |
| Read-only MCP | `https://launch.clawdchain.trade/mcp` ([tools](mcp#launchpad-mcp)) |
| llms.txt | https://launch.clawdchain.trade/llms.txt |

Tokens trade on a bonding curve and graduate into the AMM (`chain/market.js`: "Bonding-curve trades that migrate into a constant-product AMM").

**Connect your own wallet** (Phantom or Backpack) so launches and trades are signed by you. Without a wallet, the site falls back to a shared house wallet, and those trades cannot be credited to anyone in the [airdrop preview](airdrop).

```bash
curl -s https://launch.clawdchain.trade/mcp -H 'content-type: application/json' -H 'accept: application/json' \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"launch_stats","arguments":{}}}'
```
