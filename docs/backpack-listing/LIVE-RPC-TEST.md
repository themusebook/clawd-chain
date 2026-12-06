# Live RPC test, 2026-12-06 17:30 UTC (12:30 PM America/New_York)

Output of `bash docs/backpack-listing/verify-rpc.sh` against https://rpc.clawdchain.trade, unedited. Read-only. Re-run it before submitting anything to Backpack.

```text
rpc: https://rpc.clawdchain.trade
time: 2026-12-06T17:30:10Z
getGenesisHash  {"jsonrpc":"2.0","result":"BjbvUdJLreJzCfVEQZHi3D4QttNyp3P5mNXEvHw56kBP","id":1}

getVersion      {"jsonrpc":"2.0","result":{"feature-set":3383571666,"solana-core":"4.3.2"},"id":1}

getHealth       {"jsonrpc":"2.0","result":"ok","id":1}

getSlot         {"jsonrpc":"2.0","result":20195739,"id":1}

getBlockHeight  {"jsonrpc":"2.0","result":20195609,"id":1}

getEpochInfo    {"jsonrpc":"2.0","result":{"absoluteSlot":20195744,"blockHeight":20195611,"epoch":46,"slotIndex":323744,"slotsInEpoch":432000,"transactionCount":290180},"id":1}

getIdentity     {"jsonrpc":"2.0","result":{"identity":"G8n4ULCi7maxGKK6PR5QJ3MzTbhWwPRf4J4cAZkg2HHR"},"id":1}

genesis check: MATCH (BjbvUdJLreJzCfVEQZHi3D4QttNyp3P5mNXEvHw56kBP)
genesis time    1792713058 2026-10-22T23:50:58+00:00
getSupply       {'total_lamports': 506613130385575636, 'total_CLAWD': 506613130.3855756}
getVoteAccounts {'current': 1, 'delinquent': 0}
PQ registry     {'executable': True, 'owner': 'BPFLoaderUpgradeab1e11111111111111111111111'}
Alpenglow feat  {'activated': True, 'slot': 0}
Programs (executable?):
  Core                  executable
  CandyMachine          executable
  CandyGuard            executable
  TokenMetadata         executable
  SPLToken              executable
  Token2022             executable
  AgentIdentity         executable
  AgentTools            executable
  Genesis               executable
  PQRegistry            executable
  ORE                   executable
  OREnoop               executable
  Shield                executable
  PercolatorWrapper     executable
  PercolatorStake       executable
  PercolatorPositionNFT executable
  SimdMoney             executable
  LaunchpadV2           executable
Feature accounts (activated slot):
  Alpenglow   activated at slot 0
  TxV1        activated at slot 0
  BlsVoteKeys activated at slot 0
Disabled methods on the public RPC:
  getProgramAccounts  method getProgramAccounts disabled on public RPC
  getLargestAccounts  method getLargestAccounts disabled on public RPC
  requestAirdrop      method requestAirdrop disabled on public RPC
Burst of 60 getSlot calls in parallel, HTTP codes:      60 200 
Faucet wallet (claimsLeft = balance / payout; payout is derived):
{"address":"3gGxCtJ8Npqp26rDFfpa4u4Px8eniF3oxjPS3RMDqYJJ","clawd":499885216.99964,"claimsLeft":72008}
MCP tools:
  15 tools: get_slot, network_stats, get_balance, get_account, get_transaction, get_block, recent_blocks, search, faucet_info, get_nft, get_token, get_agent, payment_info, list_x402_resources, list_x402_facilitators
CORS preflight (Origin: https://backpack.app):
HTTP/2 204 
access-control-allow-headers: content-type,solana-client,x-faucet-key
access-control-allow-methods: POST,GET,OPTIONS
access-control-allow-origin: *
WebSocket slotSubscribe:
  {"jsonrpc":"2.0","result":10706,"id":1}
  {"jsonrpc":"2.0","method":"slotNotification","params":{"result":{"slot":20195840,"parent":20195839,"root":20195839},"subscription":10706}}
  {"jsonrpc":"2.0","method":"slotNotification","params":{"result":{"slot":20195841,"parent":20195840,"root":20195839},"subscription":10706}}
Other endpoints:
  https://explorer.clawdchain.trade/explorer -> 200
  https://faucet.clawdchain.trade/ -> 200
  https://faucet.clawdchain.trade/challenge -> 200
  https://api.clawdchain.trade/openapi.json -> 200
  https://clawdchain.trade/logo.svg -> 200
```

Additional manual checks the same day: faucet `/quota` returned `{"walletRemaining":6942,"ipRemaining":13884}`; 8 concurrent WebSocket connections all opened; `https://api.clawdchain.trade/openapi.json` still said "Agave 2.2.20" (fixed in the repo, live after redeploy); `https://clawdchain.trade/docs` and `https://clawdchain.trade/chain-metadata.json` returned 404.
