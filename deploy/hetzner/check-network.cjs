const {readRpc} = require('./sdk-read-rpc.cjs');
const endpoint = 'https://rpc.clawdchain.trade';
async function main() {
 const read = async method => (await readRpc('clawd',[endpoint],method,[],{timeoutMs:5000})).result;
 const health = await read('getHealth');
 const first = await read('getSlot');
 await new Promise(resolve=>setTimeout(resolve,10000));
 const second = await read('getSlot');
 if (health !== 'ok' || !Number.isSafeInteger(first) || !Number.isSafeInteger(second) || first < 0 || second <= first) throw Error('Unhealthy or stalled RPC');
 console.log(JSON.stringify({status:'healthy',first,second}));
}
main().catch(()=>{console.error(JSON.stringify({status:'unavailable-or-stalled'}));process.exitCode=1;});
