import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { landingPages, landingCardOption, finderDestination, landingOptions, landingFor } from '../src/lib/insurance-landings';
import { parseBrochureRequest } from '../src/lib/brochure-request';
assert.equal(landingPages.length,63);
assert.equal(new Set(landingPages.map(p=>p.age)).size,7);
for(const page of landingPages){
 assert.equal(page.primaryCTA,'Learn More');
 assert.ok(page.headline&&page.subheadline&&page.why&&page.options.length);
 assert.equal(page.options.at(-1),'Not sure yet, recommend one');
 const body={name:'Synthetic brochure test',email:'test@example.com',phone:'+1 202 555 0147',type:page.type,age:page.age,pageId:page.id,product:landingOptions(page)[0],contactConsent:true,requestId:randomUUID(),utmSource:'batch-one-test'};
 const valid=parseBrochureRequest(body);assert.ok(valid);assert.equal(valid.pageId,page.id);assert.equal(valid.dateOfBirth,'');assert.equal(valid.messagingPermission,"No");assert.equal(parseBrochureRequest({...body,whatsappConsent:true})?.messagingPermission,"Yes");assert.equal(parseBrochureRequest({...body,whatsappConsent:"on"})?.messagingPermission,"No");
 assert.equal(parseBrochureRequest({...body,contactConsent:false}),null);
 assert.equal(parseBrochureRequest({...body,pageId:'9.9'}),null);
 assert.equal(parseBrochureRequest({...body,product:'Invalid product'}),null);
 assert.equal(parseBrochureRequest({...body,email:'bad'}),null);
 assert.equal(finderDestination(page.ageLabel,page.typeLabel),`/insurance/${page.type}/${page.age}`);
}
assert.ok(landingFor('health-insurance','18-to-25'));
for(const page of landingPages.filter(p=>p.type==='health-insurance')) { assert.equal(page.cards.length,4); assert.ok(page.cards.every(c=>c.product.startsWith('Option ')&&c.premiumCTA)); assert.ok(!landingOptions(page).includes('Guardian Individual Health')); assert.ok(!page.cards.some(c=>/AIDE|Cancer Plus|Total Woman/.test(c.product)));  }
assert.ok(finderDestination('18 to 25','Health insurance').startsWith('/insurance/health-insurance/'));

assert.equal(landingFor('critical-illness-insurance','all-ages')?.options.length,7);
assert.ok(landingFor('critical-illness-insurance','all-ages')?.options.includes('JN Life AIDE'));

for(const page of landingPages) assert.ok(page.options.every(option=>!/^all .* above$/i.test(option)),page.id);
console.log('All63 routes passed, real plan options, consent, valid submissions, rejected tampering, no invented KYC and picker mappings.');

for(const page of landingPages) for(const [index,card] of page.cards.filter(c=>!c.hidden).entries()) assert.ok(landingOptions(page).includes(landingCardOption(page,card,index)),page.id);
assert.equal(landingCardOption(landingFor('personal-accident','all-ages')!,landingFor('personal-accident','all-ages')!.cards[1],1),'Sagicor Protectors');

const emailPage=landingPages[0]; const emailBody={name:'Fixture',email:'test@example.com',phone:'+12025550147',type:emailPage.type,age:emailPage.age,pageId:emailPage.id,product:landingOptions(emailPage)[0],contactConsent:true,requestId:randomUUID()};
assert.equal(parseBrochureRequest(emailBody)?.emailPermission,'Permission not given');
assert.equal(parseBrochureRequest({...emailBody,emailConsent:true})?.emailPermission,'Permission given');
