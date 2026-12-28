const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const code=fs.readFileSync('js/new-year-2027.js','utf8');
const cases=[['2027-02-20T20:59:59Z','new-year'],['2027-02-20T21:00:00Z','feb-23'],['2027-02-24T20:59:59Z','feb-23'],['2027-02-24T21:00:00Z',''],['2027-03-05T20:59:59Z',''],['2027-03-05T21:00:00Z','march-8'],['2027-03-09T20:59:59Z','march-8'],['2027-03-09T21:00:00Z',''],['2027-05-06T21:00:00Z','may-9'],['2027-05-10T20:59:59Z','may-9'],['2027-05-10T21:00:00Z',''],['2027-06-09T21:00:00Z','june-12'],['2027-06-13T20:59:59Z','june-12'],['2027-06-13T21:00:00Z',''],['2027-12-02T20:59:59Z',''],['2027-12-02T21:00:00Z','new-year'],['2028-01-01T00:00:00Z','new-year'],['2030-03-08T12:00:00Z','march-8']];
const source=code.replace('  refresh();','  globalThis.testSeason=season;');
const ctx={Intl,Date,document:{body:{querySelector:()=>null},addEventListener(){}},setInterval(){}};
vm.createContext(ctx);vm.runInContext(source,ctx);
for(const [date,expected] of cases)assert.equal(ctx.testSeason(new Date(date)),expected,date);
console.log('PASS '+cases.length+' calendar checks');
