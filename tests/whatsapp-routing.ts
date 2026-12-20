import assert from 'node:assert/strict';
import {floatingWhatsAppNumber,linksToLeadForm,isLeadFormPath} from '../src/lib/whatsapp-routing';

assert.equal(floatingWhatsAppNumber('/',true),'18763120015');
for(const path of ['/book','/book/','/review','/quote','/quote/budget','/insurance/life-insurance/26-to-35','/insurance-enquiry','/coverage-enquiry','/AnonymousFeedback','/survey','/bulwarkGIP','/BulwarkHealth']) {
  assert.ok(isLeadFormPath(path),path);
  assert.equal(floatingWhatsAppNumber(path),'18762109898');
}
for(const path of ['/blog','/credits','/privacy','/about']) {
  assert.equal(floatingWhatsAppNumber(path),'18763120015');
  assert.equal(floatingWhatsAppNumber(path,true),'18762109898');
}
assert.equal(isLeadFormPath('/bookkeeping'),false);
for(const href of ['/book?goal=Health#main','https://www.joansonbjames.com/review','https://joansonbjames.com/quote/budget'])assert.ok(linksToLeadForm(href,'https://www.joansonbjames.com'));
for(const href of ['/blog','https://example.com/book','javascript:alert(1)','mailto:test@example.com','https://joansonbjames.com.attacker.example/book'])assert.equal(linksToLeadForm(href,'https://www.joansonbjames.com'),false);
assert.ok(linksToLeadForm('/review','http://localhost:3266'));
console.log('WhatsApp routing passed: homepage override, all lead forms, main-content form links, informational pages, local previews and external-link rejection.');
