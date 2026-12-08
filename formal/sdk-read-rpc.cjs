// Vendored from SDK 31baa1fb2cf90c195aeace691d40f423da332819 (Apache-2.0).
// Read-only SVM RPC client. Genesis checks detect misconfiguration, not malicious RPCs.
const networks = Object.freeze({
  clawd: Object.freeze({ genesis: 'BjbvUdJLreJzCfVEQZHi3D4QttNyp3P5mNXEvHw56kBP', symbol: 'CLAWD', decimals: 9 }),
  solana: Object.freeze({ genesis: '5eykt4UsFv8P8NJdTREpY1vzqKqZKvdp', symbol: 'SOL', decimals: 9 }),
  x1: Object.freeze({ genesis: '4SvBP3omtvcCVWdxq1zBY5cDp4wndjsThb6nEMn6iMdN', symbol: 'XNT', decimals: 9 }),
});
const reads = new Set(['getGenesisHash','getHealth','getSlot','getBlockHeight','getVersion','getEpochInfo','getBalance','getAccountInfo','getSignatureStatuses']);
async function readRpc(network, endpoints, method, params = [], { timeoutMs = 5000, fetchImpl = globalThis.fetch } = {}) {
  if (!Object.hasOwn(networks, network) || !reads.has(method)) throw new Error('Unsupported network or read method');
  if (!Array.isArray(endpoints) || endpoints.length === 0 || endpoints.length > 5) throw new Error('Expected 1–5 endpoints');
  if (!Number.isInteger(timeoutMs) || timeoutMs < 1 || timeoutMs > 30000) throw new Error('Invalid timeout');
  for (const endpoint of endpoints) {
    try {
      const url = new URL(endpoint);
      if (url.protocol !== 'https:' || url.username || url.password) continue;
      async function call(m, p) {
        const response = await fetchImpl(url.href, {
          method: 'POST', redirect: 'error', headers: {'content-type':'application/json'},
          body: JSON.stringify({jsonrpc:'2.0',id:1,method:m,params:p}),
          signal: AbortSignal.timeout(timeoutMs),
        });
        if (!response.ok) throw new Error('HTTP failure');
        const body = await response.json();
        if (body.jsonrpc !== '2.0' || body.id !== 1 || body.error || !Object.hasOwn(body,'result')) throw new Error('Invalid RPC response');
        return body.result;
      }
      const genesis = await call('getGenesisHash', []);
      if (genesis !== networks[network].genesis) continue;
      const result = method === 'getGenesisHash' ? genesis : await call(method, params);
      return {network, result, assurance: network === 'x1' ? 'best-effort' : 'genesis-checked'};
    } catch { /* Never leak endpoint credentials or remote error text. */ }
  }
  throw new Error('No eligible RPC endpoint responded');
}
module.exports = {networks, readRpc};
