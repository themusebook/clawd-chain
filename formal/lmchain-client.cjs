const {createHash}=require('node:crypto');
const {networks,readRpc}=require('./sdk-read-rpc.cjs');
const LOADER='BPFLoaderUpgradeab1e11111111111111111111111';
const alphabet='123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz';
function base58(bytes){
 let n=0n; for(const b of bytes)n=n*256n+BigInt(b);
 let out=''; while(n){out=alphabet[Number(n%58n)]+out;n/=58n;}
 for(const b of bytes){if(b!==0)break;out='1'+out;}
 return out;
}
function bytes(account, executable){
 if(!account || account.owner!==LOADER || account.executable!==executable ||
 !Array.isArray(account.data) || account.data[1]!=='base64' || typeof account.data[0]!=='string') throw Error('Unsupported loader account');
 const b=Buffer.from(account.data[0],'base64');
 if(b.toString('base64')!==account.data[0])throw Error('Invalid base64');
 return b;
}
function programPointer(account){
 const b=bytes(account,true);
 if(b.length!==36||b.readUInt32LE(0)!==2)throw Error('Invalid program state');
 return base58(b.subarray(4));
}
function programData(account){
 const b=bytes(account,false);
 if(b.length<49||b.readUInt32LE(0)!==3||b[12]>1||!b.subarray(45,49).equals(Buffer.from([127,69,76,70])))throw Error('Invalid ProgramData');
 return {deploymentSlot:b.readBigUInt64LE(4).toString(),upgradeAuthority:b[12]?base58(b.subarray(13,45)):null,
 paddedBinarySha256:createHash('sha256').update(b.subarray(45)).digest('hex'),paddedBinaryLength:b.length-45};
}
async function inspect(programId,{endpoint='https://rpc.clawdchain.trade',fetchImpl=globalThis.fetch}={}){
 if(!/^[1-9A-HJ-NP-Za-km-z]{32,44}$/.test(programId))throw Error('Invalid program ID');
 const read=async(address,minContextSlot)=>{
 const config={encoding:'base64',commitment:'finalized'};
 if(minContextSlot!==undefined)config.minContextSlot=minContextSlot;
 const {result}=await readRpc('clawd',[endpoint],'getAccountInfo',[address,config],{fetchImpl});
 if(!Number.isSafeInteger(result?.context?.slot)||result.context.slot<0||(minContextSlot!==undefined&&result.context.slot<minContextSlot))throw Error('Invalid RPC context');
 return result;
 };
 const first=await read(programId);
 const pointer=programPointer(first.value);
 const data=await read(pointer,first.context.slot);
 const evidence=programData(data.value);
 if(BigInt(evidence.deploymentSlot)>BigInt(data.context.slot))throw Error('Invalid deployment slot');
 return {genesis:networks.clawd.genesis,programId,programData:pointer,loader:LOADER,observedSlot:data.context.slot,...evidence,assurance:'rpc-observation-only'};
}
module.exports={inspect,programPointer,programData,LOADER};
if(require.main===module)inspect(process.argv[2]||'').then(v=>console.log(JSON.stringify(v,null,2))).catch(()=>{console.error('Program inspection failed');process.exitCode=1;});
