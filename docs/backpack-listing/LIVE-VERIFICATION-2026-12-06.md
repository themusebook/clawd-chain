# Live verification, 2026-12-06 (about 2:00 PM America/New_York)

Re-run on 2026-12-06 against https://rpc.clawdchain.trade, https://faucet.clawdchain.trade, https://explorer.clawdchain.trade, https://api.clawdchain.trade and https://mcp.clawdchain.trade after the api and explorer containers were redeployed. Everything passed.

Reproduce with:

```bash
python3 docs/backpack-listing/verify-live.py        # RPC, faucet claim path, transfer simulation, explorer, API, MCP (needs pynacl)
bash docs/backpack-listing/verify-rpc.sh            # RPC details, programs, features, WebSocket, CORS, burst test
```

`verify-live.py` makes **one real faucet claim** (6,942 test CLAWD) to a throwaway keypair it generates and never saves, then proves the 12 h wallet limit by trying a second claim. Pass `--no-claim` to skip the claim. The transfer simulation signs a 1,000-lamport transfer from that keypair and runs `simulateTransaction` with signature verification; it is never sent.

## Results (verify-live.py)

| Check | Result | Detail |
|---|---|---|
| getVersion | PASS | `{'feature-set': 3383571666, 'solana-core': '4.3.2'}` |
| getGenesisHash | PASS | `BjbvUdJLreJzCfVEQZHi3D4QttNyp3P5mNXEvHw56kBP` |
| getHealth | PASS | `ok` |
| getSlot advancing | PASS | `20228255 -> 20228274 in 3 s` |
| getLatestBlockhash | PASS | `{'blockhash': '2zxUNjpXf9ZQ851p2irSZdT9RXN2KbchxvWeiipv7uSP', 'lastValidBlockHeight': 20228294}` |
| disabled getProgramAccounts | PASS | `method getProgramAccounts disabled on public RPC` |
| disabled getLargestAccounts | PASS | `method getLargestAccounts disabled on public RPC` |
| disabled requestAirdrop | PASS | `method requestAirdrop disabled on public RPC` |
| faucet /quota | PASS | `{'walletRemaining': 6942, 'ipRemaining': 13884}` |
| faucet /challenge | PASS | `{'bits': 20}` |
| faucet /recent amount | PASS | `6942` |
| faucet /balance | PASS | `{'clawd': 499885216.99964, 'claimsLeft': 72008}` |
| error: invalid address | PASS | `400 {"error":"invalid address"}` |
| error: bad challenge | PASS | `400 {"error":"invalid or expired challenge"}` |
| error: proof of work failed | PASS | `400 {"error":"proof of work failed"}` |
| faucet claim | PASS | `{'status': 200, 'amount': 6942, 'signature': '5mT1uSSHbtdQRLuuGaWwaD87LEUDNoyTNJZJjoZ5cHhTUEw1SqDRJjzfWvuYdJcvG2ne7C7dSa` |
| claimed balance (lamports) | PASS | `6942000000000` |
| quota after claim | PASS | `{'walletRemaining': 0, 'ipRemaining': 13884}` |
| second claim rejected (12 h wallet limit) | PASS | `429 {"error":"wallet limit: 1 claim(s) of 6942 CLAWD per 12h"}` |
| transfer simulation (sigVerify) | PASS | `{'err': None, 'unitsConsumed': 150}` |
| GET https://explorer.clawdchain.trade/explorer | PASS | `200` |
| GET https://clawdchain.trade/ | PASS | `200` |
| GET https://api.clawdchain.trade/openapi.json | PASS | `200` |
| OpenAPI says Agave 4.3.2 | PASS | `**Clawd Chain** is a Solana-compatible (SVM) test chain running **Agave 4.3.2** with **Alp` |
| MCP faucet_info | PASS | `True` |

Faucet error bodies observed live: `400 {"error":"invalid address"}`, `400 {"error":"invalid or expired challenge"}`, `400 {"error":"proof of work failed"}`, `429 {"error":"wallet limit: 1 claim(s) of 6942 CLAWD per 12h"}`.

## Output of verify-rpc.sh (unedited)

```text
rpc: https://rpc.clawdchain.trade
time: 2026-12-06T19:12:32Z
getGenesisHash  {"jsonrpc":"2.0","result":"BjbvUdJLreJzCfVEQZHi3D4QttNyp3P5mNXEvHw56kBP","id":1}

getVersion      {"jsonrpc":"2.0","result":{"feature-set":3383571666,"solana-core":"4.3.2"},"id":1}

getHealth       {"jsonrpc":"2.0","result":"ok","id":1}

getSlot         {"jsonrpc":"2.0","result":20228566,"id":1}

getBlockHeight  {"jsonrpc":"2.0","result":20228435,"id":1}

getEpochInfo    {"jsonrpc":"2.0","result":{"absoluteSlot":20228570,"blockHeight":20228437,"epoch":46,"slotIndex":356570,"slotsInEpoch":432000,"transactionCount":290194},"id":1}

getIdentity     {"jsonrpc":"2.0","result":{"identity":"G8n4ULCi7maxGKK6PR5QJ3MzTbhWwPRf4J4cAZkg2HHR"},"id":1}

genesis check: MATCH (BjbvUdJLreJzCfVEQZHi3D4QttNyp3P5mNXEvHw56kBP)
genesis time    1792713058 2026-10-22T23:50:58+00:00
getSupply       {'total_lamports': 506613130385540636, 'total_CLAWD': 506613130.3855406}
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
{"address":"3gGxCtJ8Npqp26rDFfpa4u4Px8eniF3oxjPS3RMDqYJJ","clawd":499878274.999635,"claimsLeft":72007}
MCP tools:
  15 tools: get_slot, network_stats, get_balance, get_account, get_transaction, get_block, recent_blocks, search, faucet_info, get_nft, get_token, get_agent, payment_info, list_x402_resources, list_x402_facilitators
CORS preflight (Origin: https://backpack.app):
HTTP/2 204 
access-control-allow-headers: content-type,solana-client,x-faucet-key
access-control-allow-methods: POST,GET,OPTIONS
access-control-allow-origin: *
WebSocket slotSubscribe:
  {"jsonrpc":"2.0","result":10749,"id":1}
  {"jsonrpc":"2.0","method":"slotNotification","params":{"result":{"slot":20228667,"parent":20228666,"root":20228665},"subscription":10749}}
  {"jsonrpc":"2.0","method":"slotNotification","params":{"result":{"slot":20228668,"parent":20228667,"root":20228667},"subscription":10749}}
Other endpoints:
  https://explorer.clawdchain.trade/explorer -> 200
  https://faucet.clawdchain.trade/ -> 200
  https://faucet.clawdchain.trade/challenge -> 200
  https://api.clawdchain.trade/openapi.json -> 200
  https://clawdchain.trade/logo.svg -> 200
```

Notes: the validator is still Agave 4.3.2 (the 4.4.2 upgrade is not live). The documented limits (about 40 requests per 10 s, 5 WebSockets per IP) were not reproduced by the burst test.
