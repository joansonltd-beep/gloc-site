import assert from 'node:assert/strict';
import {randomUUID} from 'node:crypto';
import {parseBudgetQuote,medicalChoices,readinessChoices,startChoices} from '../src/lib/budget-quote';
const body={name:'TEST budget quotation',phone:'+1 202 555 0147',email:'test@example.com',requestId:randomUUID(),dateOfBirth:'1990-04-02',gender:'Female',occupation:'Office administrator',monthlyBudget:'J$7,000',smokingStatus:'Previously',stoppedSmoking:'January 2020',medicalWillingness:medicalChoices[1],employment:'Employed on contract',salaryDeduction:'I’m unsure',premiumReadiness:readinessChoices[1],startWhen:startChoices[1],coverChoice:'Yes',desiredCover:'5000000',whatsappConsent:true};
const result=parseBudgetQuote(body)!;
assert.ok(result);assert.equal(result.desiredPayout,'J$5000000');assert.equal(result.whatsappPermission,'Permission given');assert.equal(result.medicalWillingness,medicalChoices[1]);assert.ok(result.comments.includes('Monthly premium budget: J$7,000'));assert.ok(result.comments.includes('January 2020'));assert.ok(result.comments.includes('Salary deduction: I’m unsure'));
for(const change of [{whatsappConsent:false},{stoppedSmoking:''},{dateOfBirth:'2015-04-02'},{dateOfBirth:'1990-02-31'},{monthlyBudget:'Other amount'},{desiredCover:'-1'},{email:'invalid'},{phone:'abc'},{premiumReadiness:''},{medicalWillingness:''}])assert.equal(parseBudgetQuote({...body,...change}),null,JSON.stringify(change));
assert.ok(parseBudgetQuote({...body,smokingStatus:'No',stoppedSmoking:'',coverChoice:'I’d like help working that out',desiredCover:''}));
console.log('Budget quote validation passed: consent, quotation details, private-sheet payload, conditional answers, invalid dates and malformed contact details.');
