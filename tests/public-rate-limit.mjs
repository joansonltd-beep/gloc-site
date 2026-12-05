import assert from 'node:assert/strict';
import ts from 'typescript';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
const documents=new Map();
let now=1000,fail=false,contention=0;
class Conflict extends Error{}
const readDocument=async(path,initial)=>{
  if(fail)throw Error('Storage unavailable');
  return {value:structuredClone(documents.get(path)?.value??initial),etag:documents.get(path)?.etag};
};
const writeDocument=async(path,value,etag)=>{
  if(contention-->0)throw new Conflict();
  assert.equal(etag,documents.get(path)?.etag);
  documents.set(path,{value,etag:(etag??0)+1});
};
const source=readFileSync('src/lib/dashboard/rate-limit.ts','utf8').replace(/^import .*;\r?\n/gm,'').replace('Date.now()','clock()');
const compiled=ts.transpileModule(source,{compilerOptions:{target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.ES2022}}).outputText.replace('export async function','async function');
const make=new Function('createHash','readDocument','writeDocument','Conflict','clock',compiled+';return withinRateLimit');
const limit=make(createHash,readDocument,writeDocument,Conflict,()=>now);
const request=ip=>new Request('https://site.invalid/api/lead',{headers:{'x-forwarded-for':ip}});
assert.equal(await limit('lead',request('192.0.2.1'),2,1000),true);
assert.equal(await limit('lead',request('192.0.2.1'),2,1000),true);
assert.equal(await limit('lead',request('192.0.2.1'),2,1000),false);
assert.equal(await limit('feedback',request('192.0.2.1'),2,1000),true);
assert.equal(await limit('lead',request('192.0.2.2'),2,1000),true);
assert([...documents.keys()].every(path=>!path.includes('192.0.2.')));
now=2000;
assert.equal(await limit('lead',request('192.0.2.1'),2,1000),true);
contention=2;
assert.equal(await limit('lead',request('192.0.2.3'),2,1000),true);
contention=3;
assert.equal(await limit('lead',request('192.0.2.4'),2,1000),true);
fail=true;
assert.equal(await limit('lead',request('192.0.2.1'),2,1000),true);
console.log('Public form limiter passed: cap, reset, separate buckets/IPs, hashed keys, conflict retries and fail-open storage.');
