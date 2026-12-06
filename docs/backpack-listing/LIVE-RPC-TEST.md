# Live RPC test results

Captured with `bash docs/backpack-listing/verify-rpc.sh` on **2026-12-06 12:12 PM ET (17:12 UTC)**. Read-only calls against the public endpoint.

| Check | Result |
|---|---|
| getGenesisHash | `BjbvUdJLreJzCfVEQZHi3D4QttNyp3P5mNXEvHw56kBP` (matches the documented genesis) |
| getVersion | `solana-core 4.3.2`, feature-set `3383571666` |
| getHealth | `ok` |
| getSlot | 20,190,052 |
| WebSocket `slotSubscribe` | subscription opened, slot notifications received (20,190,079, 20,190,080) |
| Alpenglow feature account | present, activated at slot 0 |
| PQ key registry program | executable, owned by the upgradeable loader |
| Validators | 1 current, 0 delinquent |
| CORS preflight from `https://backpack.app` | 204, `access-control-allow-origin: *` |

Observation: `transactionCount` stayed at 290,178 between 12:08 and 12:12 PM ET, so the chain is producing blocks but had no user transactions in that window.

Raw output:

```
rpc: https://rpc.clawdchain.trade
time: 2026-12-06T17:12:25Z
getGenesisHash  {"jsonrpc":"2.0","result":"BjbvUdJLreJzCfVEQZHi3D4QttNyp3P5mNXEvHw56kBP","id":1}
getVersion      {"jsonrpc":"2.0","result":{"feature-set":3383571666,"solana-core":"4.3.2"},"id":1}
getHealth       {"jsonrpc":"2.0","result":"ok","id":1}
getSlot         {"jsonrpc":"2.0","result":20190052,"id":1}
getBlockHeight  {"jsonrpc":"2.0","result":20189921,"id":1}
getEpochInfo    {"jsonrpc":"2.0","result":{"absoluteSlot":20190057,"blockHeight":20189924,"epoch":46,"slotIndex":318057,"slotsInEpoch":432000,"transactionCount":290178},"id":1}
getIdentity     {"jsonrpc":"2.0","result":{"identity":"G8n4ULCi7maxGKK6PR5QJ3MzTbhWwPRf4J4cAZkg2HHR"},"id":1}
genesis check: MATCH (BjbvUdJLreJzCfVEQZHi3D4QttNyp3P5mNXEvHw56kBP)
getSupply       {'total_lamports': 506613130385580636, 'total_CLAWD': 506613130.3855806}
getVoteAccounts {'current': 1, 'delinquent': 0}
PQ registry     {'executable': True, 'owner': 'BPFLoaderUpgradeab1e11111111111111111111111'}
Alpenglow feat  {'activated': True, 'slot': 0}
CORS preflight (Origin: https://backpack.app):
HTTP/2 204 
access-control-allow-headers: content-type,solana-client,x-faucet-key
access-control-allow-methods: POST,GET,OPTIONS
access-control-allow-origin: *
WebSocket slotSubscribe:
  {"jsonrpc":"2.0","result":10703,"id":1}
  {"jsonrpc":"2.0","method":"slotNotification","params":{"result":{"slot":20190079,"parent":20190078,"root":20190077},"subscription":10703}}
  {"jsonrpc":"2.0","method":"slotNotification","params":{"result":{"slot":20190080,"parent":20190079,"root":20190078},"subscription":10703}}
Other endpoints:
  https://explorer.clawdchain.trade/explorer -> 200
  https://faucet.clawdchain.trade/ -> 200
  https://faucet.clawdchain.trade/challenge -> 200
  https://api.clawdchain.trade/openapi.json -> 200
  https://clawdchain.trade/logo.svg -> 200
```
