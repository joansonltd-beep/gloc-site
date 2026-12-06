import assert from 'node:assert/strict';
import {submitBrochure} from '../src/lib/brochure-submission';
async function main(){
const payload={requestId:'c02f92d9-2c6e-4822-8bae-b05229b3e6c7',name:'Test'};
const bodies:string[]=[];
const noWait=async()=>{};
let attempts=0;
const recovered=await submitBrochure(payload,async(_url,options)=>{
  bodies.push(String(options?.body));
  return ++attempts===1?Response.json({ok:false},{status:503}):Response.json({saved:true},{status:201});
},noWait);
assert.equal(recovered.ok,true);assert.equal(attempts,2);assert.equal(bodies[0],bodies[1]);
for(const status of [400,403,429]){
  let calls=0;const result=await submitBrochure(payload,async()=>{calls++;return Response.json({ok:false},{status});},noWait);
  assert.equal(result.ok,false);assert.equal(calls,1);if(!result.ok)assert.ok(result.message.includes('details are still here'));
}
assert.equal((await submitBrochure(payload,async()=>Response.json({saved:false}),noWait)).ok,false);
let calls=0;
assert.equal((await submitBrochure(payload,async()=>{if(++calls===1)throw Error('Network');return Response.json({saved:true});},noWait)).ok,true);
assert.equal((await submitBrochure(payload,async()=>{throw Error('Offline');},noWait)).ok,false);
console.log('Brochure delivery passed: transient recovery, identical retry ID/body, no retry on validation/access/limit errors and no false success.');

}
main().catch(error=>{console.error(error);process.exitCode=1;});
