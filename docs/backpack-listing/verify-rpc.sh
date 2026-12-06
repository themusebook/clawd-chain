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
printf '%-16s' getSupply; call getSupply | python3 -c 'import sys,json;v=json.load(sys.stdin)["result"]["value"];print({"total_lamports":v["total"],"total_CLAWD":v["total"]/1e9})'
printf '%-16s' getVoteAccounts; call getVoteAccounts | python3 -c 'import sys,json;r=json.load(sys.stdin)["result"];print({"current":len(r["current"]),"delinquent":len(r["delinquent"])})'
printf '%-16s' 'PQ registry'; call getAccountInfo '["ArWFpGyeMPSno5dVwcYoHoCuSR2qA8RMHn845AADPWvD",{"encoding":"base64","dataSlice":{"offset":0,"length":0}}]' | python3 -c 'import sys,json;v=json.load(sys.stdin)["result"]["value"];print(v and {"executable":v["executable"],"owner":v["owner"]})'
printf '%-16s' 'Alpenglow feat'; call getAccountInfo '["A1pengvuM6JEcyNuTnMqepBKhwHE3N6PmUrdATGawhJS",{"encoding":"base64"}]' | python3 -c '
import sys,json,base64,struct
v=json.load(sys.stdin)["result"]["value"]
if not v: print("feature account missing"); raise SystemExit
b=base64.b64decode(v["data"][0]); print({"activated": b[0]==1, "slot": struct.unpack("<Q",b[1:9])[0] if b[0]==1 else None})'
echo "CORS preflight (Origin: https://backpack.app):"; curl -sS -m 10 -i -X OPTIONS "$RPC" -H 'Origin: https://backpack.app' -H 'Access-Control-Request-Method: POST' | grep -i -E '^(HTTP|access-control)' 
echo "WebSocket slotSubscribe:"
WSS="wss://${RPC#https://}" node -e '
const ws=new WebSocket(process.env.WSS);const t=setTimeout(()=>{console.log("  timeout");process.exit(1)},15000);let n=0;
ws.onopen=()=>ws.send(JSON.stringify({jsonrpc:"2.0",id:1,method:"slotSubscribe"}));
ws.onmessage=e=>{console.log("  "+String(e.data).slice(0,140));if(++n>=3){clearTimeout(t);ws.close();process.exit(0)}};
ws.onerror=e=>{console.log("  error",e.message);process.exit(1)}' || echo "  (needs node >= 22)"
echo "Other endpoints:"; for u in https://explorer.clawdchain.trade/explorer https://faucet.clawdchain.trade/ https://faucet.clawdchain.trade/challenge https://api.clawdchain.trade/openapi.json https://clawdchain.trade/logo.svg; do printf '  %s -> ' "$u"; curl -sSL -m 15 -o /dev/null -w '%{http_code}\n' "$u"; done
