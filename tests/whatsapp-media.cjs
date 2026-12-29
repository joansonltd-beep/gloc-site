// node --import tsx tests/whatsapp-media.cjs
// Exercise the HTTP handler with in-memory storage and no network calls.
const assert = require('node:assert/strict');
const {createHmac} = require('node:crypto');
const Module = require('node:module');
const requests = [], history = [], writes = [];
let session = null;
const mocks = {
  'server-only': {},
  '@/lib/dashboard/storage': {
    readDocument: async () => ({value: session}),
    writeDocument: async (_, value) => { session = value; },
  },
  '@/lib/whatsapp/inbox': {appendWhatsAppMessage: async m => history.push(m)},
  '@/lib/whatsapp/health': {reportSendFailure: async e => writes.push(e)},
  '@/lib/whatsapp/lead-sheet': {
    saveProgress: async () => writes.push('progress'),
    saveWhatsAppLead: async () => writes.push('lead'),
  },
};
const load = Module._load;
Module._load = function(id, ...args) {
  return Object.hasOwn(mocks, id) ? mocks[id] : load.call(this, id, ...args);
};
Object.assign(process.env, {WHATSAPP_VERIFY_TOKEN:'test', WHATSAPP_APP_SECRET:'test',
  WHATSAPP_ACCESS_TOKEN:'test', WHATSAPP_PHONE_NUMBER_ID:'fixture'});
global.fetch = async (_, options) => {
  requests.push(JSON.parse(options.body));
  return Response.json({messages:[{id:'fixture-' + requests.length}]});
};
const {POST} = require('../src/app/api/whatsapp/route.ts');
const from = '15550100100';
async function deliver(type, id, data = {}) {
  const value = {metadata:{phone_number_id:'fixture'}, messages:[{from,id,type,[type]:data}]};
  const body = JSON.stringify({entry:[{changes:[{field:'messages',value}]}]});
  const signature = createHmac('sha256','test').update(body).digest('hex');
  const response = await POST(new Request('https://example.invalid/api/whatsapp',
    {method:'POST',body,headers:{'x-hub-signature-256':'sha256='+signature}}));
  assert.equal(response.status, 200);
}
(async () => {
  for (const step of [null,'questions','handoff','done']) {
    for (const type of ['audio','image']) {
      session = step ? {step,answers:{name:'Example'},updatedAt:Date.now(),seen:[]} : null;
      requests.length = history.length = 0;
      await deliver(type,'one',{id:'media',voice:true,caption:'not an answer'});
      assert.deepEqual(requests.map(r=>r.type), ['text','contacts']);
      assert.ok(requests.every(r=>r.to===from));
      assert.equal(requests[0].text.body,'Please send messages to the attached number.');
      assert.deepEqual(requests[1].contacts,[{name:{formatted_name:'Zoe',first_name:'Zoe'},
        phones:[{phone:'+1 876-210-9898',wa_id:'18762109898',type:'WORK'}]}]);
      assert.equal(history.at(-1).content,'Zoe | +1 876-210-9898');
      assert.equal(session.step,step??'questions');
      assert.deepEqual(session.answers,step?{name:'Example'}:{});
      await deliver(type,'one');
      await deliver('image','two');
      assert.equal(requests.length,2);
      session.mediaReplyAt -= 61000;
      await deliver('audio','three');
      assert.equal(requests.length,4);
    }
  }
  assert.deepEqual(writes,[]);
  session=null;
  requests.length=0;
  await deliver('text','stop',{body:'STOP'});
  await deliver('image','blocked');
  assert.deepEqual(requests,[]);
  console.log('Media routing, card, transcript, duplicate, burst and opt-out checks passed.');
})().catch(e=>{console.error(e);process.exitCode=1;});
