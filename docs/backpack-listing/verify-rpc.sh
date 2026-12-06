#!/usr/bin/env bash
# Live checks of the public Clawd Chain RPC. Read-only. Needs curl + python3 (+ node >= 22 for the WebSocket check).
# Usage: bash docs/backpack-listing/verify-rpc.sh [rpc-url]
RPC="${1:-https://rpc.clawdchain.trade}"
EXPECTED_GENESIS="BjbvUdJLreJzCfVEQZHi3D4QttNyp3P5mNXEvHw56kBP"
call() { curl -sS -m 20 -X POST "$RPC" -H 'content-type: application/json' -d "{\"jsonrpc\":\"2.0\",\"id\":1,\"method\":\"$1\"${2:+,\"params\":$2}}"; }
echo "rpc: $RPC"; echo "time: $(date -u +%FT%TZ)"
for m in getGenesisHash getVersion getHealth getSlot getBlockHeight getEpochInfo getIdentity; do printf '%-16s' "$m"; call $m; echo; done
G=$(call getGenesisHash | python3 -c 'import sys,json;print(json.load(sys.stdin)["result"])')
[ "$G" = "$EXPECTED_GENESIS" ] && echo "genesis check: MATCH ($EXPECTED_GENESIS)" || echo "genesis check: MISMATCH (got $G) -- wallets must remove and re-add the network"
printf '%-16s' 'genesis time'; call getBlockTime '[0]' | python3 -c 'import sys,json,datetime;t=json.load(sys.stdin)["result"];print(t, datetime.datetime.fromtimestamp(t,datetime.timezone.utc).isoformat() if t else "")'
printf '%-16s' getSupply; call getSupply | python3 -c 'import sys,json;v=json.load(sys.stdin)["result"]["value"];print({"total_lamports":v["total"],"total_CLAWD":v["total"]/1e9})'
printf '%-16s' getVoteAccounts; call getVoteAccounts | python3 -c 'import sys,json;r=json.load(sys.stdin)["result"];print({"current":len(r["current"]),"delinquent":len(r["delinquent"])})'
printf '%-16s' 'PQ registry'; call getAccountInfo '["ArWFpGyeMPSno5dVwcYoHoCuSR2qA8RMHn845AADPWvD",{"encoding":"base64","dataSlice":{"offset":0,"length":0}}]' | python3 -c 'import sys,json;v=json.load(sys.stdin)["result"]["value"];print(v and {"executable":v["executable"],"owner":v["owner"]})'
printf '%-16s' 'Alpenglow feat'; call getAccountInfo '["A1pengvuM6JEcyNuTnMqepBKhwHE3N6PmUrdATGawhJS",{"encoding":"base64"}]' | python3 -c '
import sys,json,base64,struct
v=json.load(sys.stdin)["result"]["value"]
if not v: print("feature account missing"); raise SystemExit
b=base64.b64decode(v["data"][0]); print({"activated": b[0]==1, "slot": struct.unpack("<Q",b[1:9])[0] if b[0]==1 else None})'
echo "Programs (executable?):"
for pair in Core=CoREENxT6tW1HoK8ypY1SxRMZTcVPm7R94rH4PZNhX7d CandyMachine=CMACYFENjoBMHzapRXyo1JZkVS6EtaDDzkjMrmQLvr4J CandyGuard=CMAGAKJ67e9hRZgfC5SFTbZH8MgEmtqazKXjmkaJjWTJ TokenMetadata=metaqbxxUerdq28cj1RbAWkYQm3ybzjb6a8bt518x1s SPLToken=TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA Token2022=TokenzQdBNbLqP5VEhdkAS6EPFLC1PHnBqCXEpPxuEb AgentIdentity=1DREGFgysWYxLnRnKQnwrxnJQeSMk2HmGaC6whw2B2p AgentTools=TLREGni9ZEyGC3vnPZtqUh95xQ8oPqJSvNjvB7FGK8S Genesis=GNS1S5J5AspKXgpjz6SvKL66kPaKWAhaGRhCqPRxii2B PQRegistry=ArWFpGyeMPSno5dVwcYoHoCuSR2qA8RMHn845AADPWvD ORE=2QHkgHHPxFUak2MC16QvB6zh7aeKQn1ehEn1sEsTaaCP OREnoop=EHLnnhgdE1tq4bvLaTUaqs6bbmMMT6q88t1ZxDxLcwts Shield=2AMyS5oLqvh2j4We5EUe9cHryd2vrCuVSdZtsZrP2PVH PercolatorWrapper=6Grr3eyuJVME5gDbeT6g6Q3pojQGSuSDaEmHDM7QYhzx PercolatorStake=85rgQvJsqVq5gF9TPMtxmPQaoVMGK1wd6qx1FZqfXk5q PercolatorPositionNFT=GDaUkuhbErfBuL92oV93bWWHEVn9NF7pRNikSeq6nHLR SimdMoney=G5jpaNX33M5d93BNorL5MxMWbazYBoLK1YCBK4koyHE7 LaunchpadV2=7xNWgfCr3ckt8hwEHT8KXDXS6HWPeat25LSJ17A8GJ5K; do
  n=${pair%%=*}; a=${pair#*=}; printf '  %-22s' "$n"
  call getAccountInfo "[\"$a\",{\"encoding\":\"base64\",\"dataSlice\":{\"offset\":0,\"length\":0}}]" | python3 -c 'import sys,json;v=json.load(sys.stdin)["result"]["value"];print("MISSING" if not v else ("executable" if v["executable"] else "not executable"))'
done
echo "Feature accounts (activated slot):"
for pair in Alpenglow=A1pengvuM6JEcyNuTnMqepBKhwHE3N6PmUrdATGawhJS TxV1=txv1aq4pp281K9um3tnPgkfX8UqtFT6wcVW3hNezGLL BlsVoteKeys=AnAP9zPV4KL7czAPQbFhpDKV2tx7g4UGNbK9wvXwjaRo; do
  n=${pair%%=*}; a=${pair#*=}; printf '  %-12s' "$n"
  call getAccountInfo "[\"$a\",{\"encoding\":\"base64\"}]" | python3 -c '
import sys,json,base64,struct
v=json.load(sys.stdin)["result"]["value"]
if not v: print("missing"); raise SystemExit
b=base64.b64decode(v["data"][0]); print("activated at slot", struct.unpack("<Q",b[1:9])[0] if b[0]==1 else "-") if b[0]==1 else print("not active")'
done
echo "Disabled methods on the public RPC:"
for m in getProgramAccounts getLargestAccounts requestAirdrop; do printf '  %-20s' "$m"; call $m '["TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA"]' | python3 -c 'import sys,json;d=json.load(sys.stdin);print(d.get("error",{}).get("message","NOT DISABLED"))'; done
printf 'Burst of 60 getSlot calls in parallel, HTTP codes: '; for i in $(seq 1 60); do curl -sS -m 10 -o /dev/null -w '%{http_code}\n' -X POST "$RPC" -H 'content-type: application/json' -d '{"jsonrpc":"2.0","id":1,"method":"getSlot"}' & done | sort | uniq -c | tr '\n' ' '; wait; echo
echo "Faucet wallet (claimsLeft = balance / payout; payout is derived):"; curl -sS -m 10 https://faucet.clawdchain.trade/balance; echo
echo "MCP tools:"; curl -sS -m 15 -X POST https://mcp.clawdchain.trade/mcp -H 'content-type: application/json' -H 'accept: application/json, text/event-stream' -d '{"jsonrpc":"2.0","id":1,"method":"tools/list"}' | python3 -c 'import sys,json;t=sys.stdin.read();d=json.loads(t[t.find("{"):]);n=[x["name"] for x in d["result"]["tools"]];print(" ",len(n),"tools:",", ".join(n))'
echo "CORS preflight (Origin: https://backpack.app):"; curl -sS -m 10 -i -X OPTIONS "$RPC" -H 'Origin: https://backpack.app' -H 'Access-Control-Request-Method: POST' | grep -i -E '^(HTTP|access-control)' 
echo "WebSocket slotSubscribe:"
WSS="wss://${RPC#https://}" node -e '
const ws=new WebSocket(process.env.WSS);const t=setTimeout(()=>{console.log("  timeout");process.exit(1)},15000);let n=0;
ws.onopen=()=>ws.send(JSON.stringify({jsonrpc:"2.0",id:1,method:"slotSubscribe"}));
ws.onmessage=e=>{console.log("  "+String(e.data).slice(0,140));if(++n>=3){clearTimeout(t);ws.close();process.exit(0)}};
ws.onerror=e=>{console.log("  error",e.message);process.exit(1)}' || echo "  (needs node >= 22)"
echo "Other endpoints:"; for u in https://explorer.clawdchain.trade/explorer https://faucet.clawdchain.trade/ https://faucet.clawdchain.trade/challenge https://api.clawdchain.trade/openapi.json https://clawdchain.trade/logo.svg; do printf '  %s -> ' "$u"; curl -sSL -m 15 -o /dev/null -w '%{http_code}\n' "$u"; done
