import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import ts from 'typescript';

const source = readFileSync('src/lib/dashboard/storage.ts', 'utf8').replace(/^import .*;\r?\n/gm, '');
const shim = `
class BlobNotFoundError extends Error {}
class BlobPreconditionFailedError extends Error {}
let stored, version = 0, changeDuringRead = false, alwaysChange = false;
let downloadEtag = 'download-validator', emptyMetadata = false;
const head = async () => {
  if (!stored) throw new BlobNotFoundError();
  return { etag: emptyMetadata ? '' : String(version) };
};
const get = async (path, options) => {
  assert.equal(options.access, 'private'); assert.equal(options.useCache, false);
  if (!stored) return null;
  const body = JSON.stringify(stored);
  if (changeDuringRead || alwaysChange) {
    stored = {...stored, concurrent: true}; version++; changeDuringRead = false;
  }
  return {statusCode:200, stream:new Response(body).body, blob:{etag:downloadEtag}};
};
const put = async (path, body, options) => {
  assert.equal(options.access, 'private'); assert.equal(options.addRandomSuffix, false);
  if (stored) {
    if (options.allowOverwrite !== true || options.ifMatch !== String(version)) throw new BlobPreconditionFailedError();
  } else if (options.allowOverwrite !== false || options.ifMatch) throw Error('Unsafe create');
  stored = JSON.parse(body); version++;
};
export const changeOnRead = () => changeDuringRead = true;
export const keepChanging = () => alwaysChange = true;
export const omitMetadata = () => emptyMetadata = true;
export const omitDownloadEtag = () => downloadEtag = '';
`;
const code = ts.transpileModule('const assert = globalThis.__storageAssert;\n' + shim + source,
  { compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ES2022 } }).outputText;
globalThis.__storageAssert = assert;
const storage = await import('data:text/javascript;base64,' + Buffer.from(code).toString('base64'));
delete globalThis.__storageAssert;
const path = 'fixture.json';
assert.deepEqual(await storage.readDocument(path, {}), { value: {}, etag: undefined });
await storage.writeDocument(path, { first: true });
const first = await storage.readDocument(path, {});
assert.equal(first.etag, '1');
await storage.writeDocument(path, { ...first.value, second: true }, first.etag);
await assert.rejects(storage.writeDocument(path, { lost: true }, first.etag), storage.Conflict);
await assert.rejects(storage.writeDocument(path, { lost: true }), storage.Conflict);
storage.omitDownloadEtag();
const second = await storage.readDocument(path, {});
assert.equal(second.etag, '2');
await storage.writeDocument(path, { ...second.value, third: true }, second.etag);
storage.changeOnRead();
const refreshed = await storage.readDocument(path, {});
assert.equal(refreshed.value.concurrent, true);
assert.equal(refreshed.etag, '4');
assert.equal(refreshed.value.first, true);
assert.equal(refreshed.value.second, true);
assert.equal(refreshed.value.third, true);
storage.keepChanging();
await assert.rejects(storage.readDocument(path, {}), storage.Conflict);
storage.omitMetadata();
await assert.rejects(storage.readDocument(path, {}), /Storage version unavailable/);
console.log('Dashboard storage passed: authoritative versions, missing download ETag, create/update, stale-write protection, concurrent read retry, bounded conflicts.');
