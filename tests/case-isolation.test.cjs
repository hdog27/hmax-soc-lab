const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const source = fs.readFileSync('assets/simulator.js','utf8');
function code(name) {
 const start = source.indexOf('function '+name+'(');
 assert.ok(start>=0,name+' exists');
 return source.slice(start,source.indexOf('\n}',start)+2);
}
function setup() {
 const elements = {};
 ['ef-src-ip','ef-dst','ef-host','ef-user','ef-proc','ef-notes','autopop-badge','ef-src-ip-flag','ef-dst-flag','ef-proc-flag'].forEach(id=>elements[id]={value:'',textContent:'',style:{}});
 const c=vm.createContext({document:{getElementById:id=>elements[id]},
 ALERT_LIBRARY:[{id:'a',log:'Timestamp: 2024-03-14 02:17:43 UTC\nSource IP: 185.220.101.198\nAccount: d.chen@acmecorp.com\nMFA Status: BYPASSED\nDevice: Unknown\nEvent: Foreign location\n'},{id:'b',log:'Timestamp: 2024-03-14 08:00 UTC\nHost: IT-MGMT-001\nProcess: nmap.exe\n'}],
 SUSPICIOUS_IP_PATTERNS:[/^185\./],SUSPICIOUS_URL_PATTERNS:[],SUSPICIOUS_PROCS:[]});
 vm.runInContext(['parseEnrichmentFromLog','autoPopulateEnrichment','buildParsedFieldsTable','detectStepToolType'].map(code).join('\n'),c);
 return {c,e:elements};
}
test('opening another case clears unrelated fields, notes, and suspicious flags',()=>{
 const {c,e}=setup(); c.autoPopulateEnrichment('a',{});
 assert.equal(e['ef-user'].value,'d.chen@acmecorp.com');
 e['ef-dst'].value='old-domain.example';e['ef-notes'].value='Old investigation notes';
 c.autoPopulateEnrichment('b',{});
 assert.equal(e['ef-src-ip'].value,'');assert.equal(e['ef-user'].value,'');assert.equal(e['ef-dst'].value,'');assert.equal(e['ef-notes'].value,'');
 assert.equal(e['ef-host'].value,'IT-MGMT-001');assert.equal(e['ef-src-ip-flag'].style.display,'none');
});
test('restores only this case saved data, including intentionally empty fields',()=>{
 const {c,e}=setup(); c.autoPopulateEnrichment('a',{'ef-src-ip':'','ef-notes':'Saved notes for this case','ef-dst':'N/A'});
 assert.equal(e['ef-src-ip'].value,'');assert.equal(e['ef-notes'].value,'Saved notes for this case');assert.equal(e['ef-dst'].value,'N/A');
});
test('parsed fields do not consume the next line or confuse MFA status with event status',()=>{
 const {c}=setup(); const rows=c.buildParsedFieldsTable(c.ALERT_LIBRARY[0].log,'a');
 assert.equal(rows.find(r=>r.label==='MFA Status').val,'BYPASSED');
 assert.equal(rows.find(r=>r.label==='Location'),undefined);
 assert.equal(rows.find(r=>r.label==='Status'),undefined);
});
test('infrastructure team does not accidentally select an IR escalation panel',()=>{
 const {c}=setup();assert.notEqual(c.detectStepToolType('Confirm user is on the authorized network infrastructure team'),'ir_escalation');
 assert.equal(c.detectStepToolType('Notify the IR team'),'ir_escalation');
});
