import assert from 'node:assert/strict';
import fs from 'node:fs';
import ts from 'typescript';

const code = ts.transpileModule(fs.readFileSync('src/lib/booking-conversion.ts', 'utf8'), {
  compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ESNext },
}).outputText;
let instance = 0;
const load = () => import('data:text/javascript;base64,' + Buffer.from(code + `\n// instance ${instance++}`).toString('base64'));
const destination = 'AW-18282133568/QM1DCMyU7sccEMDwzI1E';
const id = '00000000-0000-4000-8000-000000000001';
const previousWindow = globalThis.window;
try {
  delete globalThis.window;
  let tracking = await load();
  assert.equal(tracking.trackBookingConversion(destination, id), false);
  const markers = new Map(), events = [];
  globalThis.window = {
    sessionStorage: { getItem: key => markers.get(key), setItem: (key,value) => markers.set(key,value) },
    gtag: (...args) => events.push(args),
  };
  assert.equal(tracking.trackBookingConversion(destination, id), true);
  assert.deepEqual(events, [['event', 'conversion', { send_to: destination, transaction_id: id }]]);
  assert.equal(tracking.trackBookingConversion(destination, id), false);
  tracking = await load(); // A remount/reload retains the session marker.
  assert.equal(tracking.trackBookingConversion(destination, id), false);
  assert.equal(events.length, 1);
  globalThis.window = { dataLayer: [], sessionStorage: { getItem() {throw Error('Blocked');}, setItem() {throw Error('Blocked');} } };
  tracking = await load();
  assert.equal(tracking.trackBookingConversion(destination, id), true);
  assert.equal(tracking.trackBookingConversion(destination, id), false);
  assert.deepEqual(Array.from(window.dataLayer[0]), ['event', 'conversion', {send_to:destination,transaction_id:id}]);
  window.gtag = () => { throw Error('Tag error'); };
  assert.equal(tracking.trackBookingConversion(destination, 'second-booking'), false);
  window.gtag = (...args) => events.push(args);
  assert.equal(tracking.trackBookingConversion(destination, 'second-booking'), true);
  assert.equal(events.length, 2);
} finally {
  if (previousWindow === undefined) delete globalThis.window; else globalThis.window = previousWindow;
}
const page = fs.readFileSync('src/app/(site)/book/page.tsx','utf8');
assert.ok(!page.includes('AdsConversion'));
const destinationExpression = page.match(/conversionSendTo=\{([^}]+)\}/)?.[1];
assert.ok(destinationExpression);
const configuredDestination = new Function('process', 'return '+destinationExpression);
assert.equal(configuredDestination({env:{VERCEL_ENV:'production'}}),destination);
assert.equal(configuredDestination({env:{VERCEL_ENV:'preview'}}),undefined);
assert.equal(configuredDestination({env:{}}),undefined);
assert.ok(!fs.existsSync('src/components/AdsConversion.tsx'));
console.log('Passed booking conversion checks: transaction ID, duplicate suppression across remounts, delayed tag initialization, blocked storage and analytics failure isolation.');
