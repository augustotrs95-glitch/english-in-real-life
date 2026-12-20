const fs=require('fs'),vm=require('vm'),assert=require('assert'),html=fs.readFileSync('index.html','utf8');
const main={innerHTML:'',style:{}},nav={innerHTML:'',style:{}},els={main,nav,notice:{style:{}}};let saved=null,events=[];
const c=vm.createContext({console,URL,document:{hidden:false,addEventListener:(...a)=>events.push(a),getElementById(id){return els[id]||(main.innerHTML.includes('id="'+id+'"')?{style:{},textContent:''}:null)},querySelector(){return null}},localStorage:{getItem(){return saved},setItem(k,v){saved=v}},setInterval(){},setTimeout(){},addEventListener(){},scrollTo(){},confirm(){return true},alert(){}});c.window=c;
for(let [,f,s] of html.matchAll(/<script(?: src="([^"]+)")?>([\s\S]*?)<\/script>/g)){
 if(s.includes('layout390')&&!s.includes('const CASES'))continue;
 vm.runInContext(f?fs.readFileSync(f.split('?')[0],'utf8'):s.split('if(P7_TOTAL!==294')[0],c,{filename:f||'index'});
}
c.ok=assert.ok;c.eq=assert.strictEqual;
vm.runInContext(`
eq(M.length,120);eq(Q.length,1631);eq(new Set(Q.map(x=>x.id)).size,Q.length);eq(P7_TOTAL,294);
for(const [form,groups] of Object.entries(PHASE7_BANK)){
  const qs=groups.flatMap(g=>g.items);
  eq(qs.length,{a:120,b:120,d:30,p:24}[form]);
  for(const g of groups){ok(MM[g.mod]);ok(DIRL_TEXTBOOKS[g.mod]);for(const q of g.items){eq(q.options.length,g.kind==='matching'?9:4);ok(q.why.length>15);ok(!QQ[q.id]);ok(q.answer>=0&&q.answer<q.options.length);}}
}
const stems=Object.values(P7_LOOKUP).map(x=>x.g.stim+' '+x.q.stem);eq(new Set(stems).size,294);
const legacy=levelState();legacy.da=[{score:60,time:Date.now(),form:'A',version:2,series:[60,50,60,70],list:[]}];
const old=JSON.stringify(legacy);
phase7Hub();ok(main.innerHTML.includes('60%'));ok(main.innerHTML.includes('Simulado A'));ok(!main.innerHTML.includes(P7_LOOKUP['v7-a01-1'].q.stem));
phase7Prep('d');ok(main.innerHTML.includes('37 minutos e 30'));phase7Start('d');let d=S.phase7.draft;eq(d.items.length,30);eq(d.end-d.start,2250000);
ok(!main.innerHTML.includes('Best answer'));ok(!main.innerHTML.includes(P7_LOOKUP[d.items[0].id].q.why));
let first=d.items[0];phase7Action('answer:'+first.order[0]);eq(first.answer,first.order[0]);phase7Action('conf:3');eq(first.conf,3);phase7Action('flag');ok(first.flag);
phase7Action('goto:1');eq(d.i,1);phase7Action('goto:0');eq(d.i,0);ok(main.innerHTML.includes('selected'));
phase7Action('clear');eq(first.answer,null);eq(first.conf,0);phase7Action('answer:'+P7_LOOKUP[first.id].q.answer);
phase7Action('conf:3');phase7Check();ok(main.innerHTML.includes('29'));phase7Action('finish');eq(S.phase7.runs.length,1);eq(phase7Score(S.phase7.runs[0]).correct,1);
eq(phase7Score(S.phase7.runs[0]).omitted,29);ok(main.innerHTML.includes('Plano de correção'));phase7Result(S.phase7.runs[0].id,'all');ok(main.innerHTML.includes('Best answer'));
eq(JSON.stringify(legacy),old);eq(S.attempts.length,0);
phase7Start('a');d=S.phase7.draft;eq(d.items.length,120);eq(d.end-d.start,9000000);
const cnt={};for(const x of d.items){const {g,q}=P7_LOOKUP[x.id];cnt[g.area]=(cnt[g.area]||0)+1;ok(x.order.length===q.options.length);x.answer=q.answer}
eq(cnt.C,60);eq(cnt.F,30);eq(cnt.P,30);
for(const g of PHASE7_BANK.a.filter(g=>g.kind==='matching')){const orders=d.items.filter(x=>g.items.some(q=>q.id===x.id)).map(x=>JSON.stringify(x.order));eq(new Set(orders).size,1)}
phase7Check();phase7Finish();eq(phase7Score(S.phase7.runs.at(-1)).pct,100);
phase7Start('b');d=S.phase7.draft;ok(!d.repeat);const aset=new Set(S.phase7.runs.find(x=>x.form==='a').items.map(x=>x.id));ok(d.items.every(x=>!aset.has(x.id)));d.end=Date.now()-1;phase7Tick();eq(S.phase7.draft,null);ok(S.phase7.runs.at(-1).expired);
phase7Start('a');ok(S.phase7.draft.repeat);phase7Finish(false,false);
phase7Start('p');eq(S.phase7.draft.end,0);eq(S.phase7.draft.items.length,24);phase7Finish(false,false);
ok(phase7ValidState(S.phase7));eq(JSON.stringify(legacy),old);
const backup=JSON.parse(JSON.stringify(S));ok(valid(backup));ok(phase7ValidState(backup.phase7));eq(backup.benchmarks.da[0].score,60);
phase7Hub();ok(main.innerHTML.includes('Primeira exposição'));written();ok(main.innerHTML.includes('Treinos anteriores'));progress();ok(main.innerHTML.includes('Fase 7'));
const t=ind63Report();eq(t.issues.length,0);eq(t.calcs.length,399);ok(t.pass);
console.log('PASS: bank, rendering, separate legacy baseline, timing, marking, navigation, scoring, omissions, confidence, answer reveal, retry, 9-option consistency, no overlap, backup, prior validation',P7_TOTAL,Q.length,t.calcs.length);
`,c)
