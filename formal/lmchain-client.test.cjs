const test=require('node:test');
const assert=require('node:assert/strict');
const {programPointer,programData,LOADER}=require('./lmchain-client.cjs');
const {createHash}=require('node:crypto');
const account=(b,executable)=>({owner:LOADER,executable,data:[b.toString('base64'),'base64']});
test('program pointer',()=>{
 const b=Buffer.alloc(36);b.writeUInt32LE(2);
 assert.equal(programPointer(account(b,true)),'1'.repeat(32));
 assert.throws(()=>programPointer(account(b,false)));
 assert.throws(()=>programPointer({...account(b,true),owner:'wrong'}));
});
test('slot and padded executable hash',()=>{
 const b=Buffer.alloc(60);b.writeUInt32LE(3);b.writeBigUInt64LE(9007199254740993n,4);Buffer.from([127,69,76,70]).copy(b,45);
 const r=programData(account(b,false));
 assert.equal(r.deploymentSlot,'9007199254740993');
 assert.equal(r.upgradeAuthority,null);
 assert.equal(r.paddedBinarySha256,createHash('sha256').update(b.subarray(45)).digest('hex'));
 b[12]=2;assert.throws(()=>programData(account(b,false)));
});
test('upgrade changes evidence',()=>{
 const b=Buffer.alloc(60);b.writeUInt32LE(3);Buffer.from([127,69,76,70]).copy(b,45);
 const first=programData(account(b,false));b[55]=1;b.writeBigUInt64LE(2n,4);
 const second=programData(account(b,false));assert.notEqual(first.paddedBinarySha256,second.paddedBinarySha256);assert.notEqual(first.deploymentSlot,second.deploymentSlot);
});
