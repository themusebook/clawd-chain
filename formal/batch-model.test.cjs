const test=require('node:test');
const assert=require('node:assert/strict');
const {allocate}=require('./batch-model.cjs');
test('ordering and split orders do not change allocation',()=>{
 const a={wallet:'a',quantity:3n}, b={wallet:'b',quantity:5n};
 assert.deepEqual(allocate(4n,[a,b]),allocate(4n,[b,a]));
 assert.deepEqual(allocate(4n,[a,b]),allocate(4n,[{wallet:'a',quantity:1n},b,{wallet:'a',quantity:2n}]));
});
test('conservation and no over-allocation',()=>{
 for(let s=0n;s<12n;s++) for(let a=0n;a<12n;a++) for(let b=0n;b<12n;b++){
 const r=allocate(s,[{wallet:'a',quantity:a},{wallet:'b',quantity:b}]);
 assert.equal(r.unallocated+r.allocations.reduce((n,x)=>n+x.quantity,0n),s);
 assert.ok(r.unallocated>=0n && r.allocations[0].quantity<=a && r.allocations[1].quantity<=b);
 }
});
