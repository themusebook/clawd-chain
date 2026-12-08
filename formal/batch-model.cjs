// Reference model only; no transaction or token CPI.
function allocate(supply, orders) {
 if (typeof supply !== 'bigint' || supply < 0n || !Array.isArray(orders)) throw Error('invalid input');
 const demand = new Map();
 for (const {wallet, quantity} of orders) {
   if (typeof wallet !== 'string' || !wallet || typeof quantity !== 'bigint' || quantity < 0n) throw Error('invalid order');
   demand.set(wallet, (demand.get(wallet) || 0n) + quantity);
 }
 const total = [...demand.values()].reduce((a,b)=>a+b,0n);
 const offered = supply < total ? supply : total;
 const allocations = [...demand].sort(([a],[b])=>a<b?-1:a>b?1:0).map(([wallet,quantity])=>({wallet,quantity:total===0n?0n:offered*quantity/total}));
 const allocated = allocations.reduce((a,b)=>a+b.quantity,0n);
 return {allocations,unallocated:supply-allocated};
}
module.exports={allocate};
