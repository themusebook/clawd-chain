#!/usr/bin/env python3
"""Live end-to-end check of Clawd Chain: RPC, faucet claim path, transfer simulation, explorer.
Read-only except one faucet claim to a throwaway keypair generated here (test CLAWD, no value).
Usage: python3 docs/backpack-listing/verify-live.py [--no-claim]
Needs: python3 + pynacl (pip install pynacl). WebSocket check lives in verify-rpc.sh."""
import sys, json, time, hashlib, base64, struct, urllib.request, urllib.error
from nacl.signing import SigningKey
RPC = 'https://rpc.clawdchain.trade'; FAUCET = 'https://faucet.clawdchain.trade'; EXPLORER = 'https://explorer.clawdchain.trade'
A = b'123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz'
def b58e(b):
    n = int.from_bytes(b, 'big'); s = b''
    while n: n, r = divmod(n, 58); s = A[r:r+1] + s
    return (b'1' * (len(b) - len(b.lstrip(b'\0'))) + s).decode()
def b58d(s):
    n = 0
    for c in s.encode(): n = n * 58 + A.index(c)
    b = n.to_bytes((n.bit_length() + 7) // 8, 'big')
    return b'\0' * (len(s) - len(s.lstrip('1'))) + b
def http(url, data=None, headers=None, timeout=30):
    req = urllib.request.Request(url, data=json.dumps(data).encode() if data is not None else None, headers=dict({'content-type': 'application/json'}, **(headers or {})))
    try:
        with urllib.request.urlopen(req, timeout=timeout) as r: return r.status, r.read().decode()
    except urllib.error.HTTPError as e: return e.code, e.read().decode()
def rpc(method, params=None):
    c, t = http(RPC, {'jsonrpc': '2.0', 'id': 1, 'method': method, 'params': params or []}); return json.loads(t)
rows = []
def row(name, ok, detail): rows.append((name, ok, detail)); print(('PASS ' if ok else 'FAIL ') + name + ': ' + str(detail)[:200])
claim = '--no-claim' not in sys.argv
print('time', time.strftime('%Y-%m-%dT%H:%M:%SZ', time.gmtime()))
v = rpc('getVersion')['result']; row('getVersion', v.get('solana-core') == '4.3.2', v)
g = rpc('getGenesisHash')['result']; row('getGenesisHash', g == 'BjbvUdJLreJzCfVEQZHi3D4QttNyp3P5mNXEvHw56kBP', g)
row('getHealth', rpc('getHealth')['result'] == 'ok', 'ok')
s1 = rpc('getSlot')['result']; time.sleep(3); s2 = rpc('getSlot')['result']; row('getSlot advancing', s2 > s1, f'{s1} -> {s2} in 3 s')
bh = rpc('getLatestBlockhash', [{'commitment': 'confirmed'}])['result']['value']; row('getLatestBlockhash', len(b58d(bh['blockhash'])) == 32, bh)
for m in ('getProgramAccounts', 'getLargestAccounts', 'requestAirdrop'):
    e = rpc(m, ['TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA']).get('error', {}); row('disabled ' + m, 'disabled' in e.get('message', ''), e.get('message'))
c, t = http(FAUCET + '/quota'); q = json.loads(t); row('faucet /quota', q == {'walletRemaining': 6942, 'ipRemaining': 13884} or (q['walletRemaining'] <= 6942 and q['ipRemaining'] <= 13884), q)
c, t = http(FAUCET + '/challenge'); ch = json.loads(t); row('faucet /challenge', c == 200 and ch['bits'] == 20, {'bits': ch['bits']})
c, t = http(FAUCET + '/recent'); row('faucet /recent amount', json.loads(t)['amount'] == 6942, json.loads(t)['amount'])
c, t = http(FAUCET + '/balance'); b = json.loads(t); row('faucet /balance', b['clawd'] > 1e6, {'clawd': b['clawd'], 'claimsLeft': b['claimsLeft']})
c, t = http(FAUCET + '/airdrop', {'address': 'nope', 'challenge': ch['challenge'], 'nonce': '1'}); row('error: invalid address', c == 400 and 'invalid address' in t, f'{c} {t}')
c, t = http(FAUCET + '/airdrop', {'address': b58e(b'\1' * 32), 'challenge': 'x.y.z', 'nonce': '1'}); row('error: bad challenge', c == 400 and 'challenge' in t, f'{c} {t}')
c, t = http(FAUCET + '/airdrop', {'address': b58e(b'\1' * 32), 'challenge': ch['challenge'], 'nonce': 'zzz'}); row('error: proof of work failed', c == 400 and 'proof of work' in t, f'{c} {t}')
sk = SigningKey.generate(); pk = bytes(sk.verify_key); addr = b58e(pk)
if claim:
    c, t = http(FAUCET + '/challenge'); ch = json.loads(t); n = 0
    while True:
        d = hashlib.sha256(f"{ch['challenge']}:{n}".encode()).digest(); z = next((i for i, x in enumerate(d) if x), 32)
        lz = z * 8 + (8 - d[z].bit_length() if z < 32 else 0)
        if lz >= ch['bits']: break
        n += 1
    c, t = http(FAUCET + '/airdrop', {'address': addr, 'challenge': ch['challenge'], 'nonce': str(n)}, timeout=60); r = json.loads(t)
    row('faucet claim', c == 200 and r.get('amount') == 6942, {'status': c, 'amount': r.get('amount'), 'signature': r.get('signature')})
    time.sleep(2); bal = rpc('getBalance', [addr, {'commitment': 'confirmed'}])['result']['value']; row('claimed balance (lamports)', bal == 6942 * 10**9, bal)
    c, t = http(FAUCET + '/quota?address=' + addr); q2 = json.loads(t); row('quota after claim', q2['walletRemaining'] == 0, q2)
    c, t = http(FAUCET + '/challenge'); ch2 = json.loads(t); n = 0
    while True:
        d = hashlib.sha256(f"{ch2['challenge']}:{n}".encode()).digest(); z = next((i for i, x in enumerate(d) if x), 32)
        if z * 8 + (8 - d[z].bit_length() if z < 32 else 0) >= ch2['bits']: break
        n += 1
    c, t = http(FAUCET + '/airdrop', {'address': addr, 'challenge': ch2['challenge'], 'nonce': str(n)}); row('second claim rejected (12 h wallet limit)', c == 429 and 'wallet limit' in t, f'{c} {t}')
    # transfer simulation: 1000 lamports to the faucet wallet, signed by the throwaway key, signature verified by the node
    to = b58d('3gGxCtJ8Npqp26rDFfpa4u4Px8eniF3oxjPS3RMDqYJJ'); sysprog = b'\0' * 32
    msg = bytes([1, 0, 1, 3]) + pk + to + sysprog + b58d(bh['blockhash']) + bytes([1, 2, 2, 0, 1, 12]) + struct.pack('<IQ', 2, 1000)
    sig = sk.sign(msg).signature; tx = bytes([1]) + sig + msg
    sim = rpc('simulateTransaction', [base64.b64encode(tx).decode(), {'encoding': 'base64', 'sigVerify': True, 'commitment': 'confirmed'}])
    val = sim.get('result', {}).get('value', {}); row('transfer simulation (sigVerify)', val.get('err') is None and 'result' in sim, {'err': val.get('err'), 'unitsConsumed': val.get('unitsConsumed')} if val else sim)
for u in (EXPLORER + '/explorer', 'https://clawdchain.trade/', 'https://api.clawdchain.trade/openapi.json'):
    c, t = http(u); row('GET ' + u, c == 200, c)
c, t = http('https://api.clawdchain.trade/openapi.json'); d = json.loads(t)['info']['description']; row('OpenAPI says Agave 4.3.2', 'Agave 4.3.2' in d and '2.2.20' not in d, d[:90])
c, t = http('https://mcp.clawdchain.trade/mcp', {'jsonrpc': '2.0', 'id': 1, 'method': 'tools/call', 'params': {'name': 'faucet_info', 'arguments': {}}}, {'accept': 'application/json, text/event-stream'})
row('MCP faucet_info', '"amountPerWalletPer12h": 6942' in t.replace('\\n', '\n').replace('\\"', '"') or '6942' in t, '6942' in t)
print('\n| Check | Result | Detail |\n|---|---|---|')
for n_, ok, dt in rows: print(f"| {n_} | {'PASS' if ok else 'FAIL'} | `{str(dt)[:120]}` |")
sys.exit(0 if all(ok for _, ok, _ in rows) else 1)
