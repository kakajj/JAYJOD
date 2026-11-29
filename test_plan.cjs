'use strict';
const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');
const ctx=vm.createContext({document:{addEventListener(){}},console,Date,BigInt,Number,localDate:()=> '2026-11-29',uid:()=> 'expense-test'});
const app=fs.readFileSync('app.js','utf8');vm.runInContext(app.slice(app.indexOf('function minor('),app.indexOf('const initial=')),ctx);vm.runInContext(fs.readFileSync('productivity.js','utf8'),ctx);
vm.runInContext(`
const fields={total:'424.54',amountMode:'per',count:'6',first:'5',planSplit:'equal'};
let v=planAmounts(fields,'installment');if(v.total!==254724||v.me!==127362||v.first!==5)throw Error('per installment');
if(installmentParts(v.total,v.me,v.count)[4].amountMinor!==42454)throw Error('installment amount');
for(const [mode,expected] of [['equal',5001],['me',10001],['partner',0],['custom',2500]]){v=planAmounts({total:'100.01',count:'3',first:'1',me:'25.00'},'installment',mode);if(v.me!==expected)throw Error('split '+mode)}
for(const f of [{...fields,first:'7'},{...fields,count:'0'},{...fields,total:''},{...fields,planSplit:'custom',me:'500'},{...fields,total:'100.001'}]){let rejected=false;try{planAmounts(f,'installment')}catch(e){rejected=true}if(!rejected)throw Error('invalid plan accepted')}
v=planAmounts({total:'169',planSplit:'partner'},'recurring');if(v.total!==16900||v.me!==0)throw Error('recurring');
const p={id:'plan-test',kind:'installment',name:'IKEA',...planAmounts(fields,'installment'),start:'2026-11-29',active:true,accountId:'jcb',paidBy:'me',categoryId:'uncategorized'};const d=extendData({expenses:[],settlements:[],accounts:[{id:'jcb'}],settings:{}});d.installmentPlans.push(p);let pending=occurrenceList(d);if(pending.length!==1||pending[0].seq!==5)throw Error('pending');recordOccurrence(d,pending[0]);if(d.expenses[0].amountMinor!==42454||occurrenceList(d).length!==0||d.scheduledOccurrences.length!==1)throw Error('confirmation');
console.log('PASS: amount mode, 4 split modes, 5 invalid cases, recurring, pending and duplicate protection');
`,ctx);
