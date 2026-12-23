/* V14: portable backup and merge primitives. No network requests or hidden telemetry. */
const P14_VERSION='38.0.0',P14_SCHEMA=1,P14_LIMIT=20_000_000,P14_ITER=600_000;
const P14Core=(()=>{
const dict=x=>!!x&&typeof x==='object'&&!Array.isArray(x);
const clone=x=>JSON.parse(JSON.stringify(x));
const equal=(a,b)=>canonical(a)===canonical(b);
function canonical(x){if(x===undefined)return 'undefined';if(x===null||typeof x!=='object')return JSON.stringify(x);if(Array.isArray(x))return '['+x.map(canonical).join(',')+']';return '{'+Object.keys(x).sort().map(k=>JSON.stringify(k)+':'+canonical(x[k])).join(',')+'}'}
function safe(x){let n=0;const walk=(v,d)=>{if(++n>2_000_000||d>45)throw Error('Backup muito complexo.');if(v===null||typeof v==='boolean'||typeof v==='string')return;if(typeof v==='number'){if(!Number.isFinite(v))throw Error('Número inválido.');return}if(typeof v!=='object')throw Error('Tipo não permitido.');if(Array.isArray(v)){for(let z of v)walk(z,d+1);return}for(let k of Object.keys(v)){if(['__proto__','prototype','constructor'].includes(k))throw Error('Chave de objeto não permitida.');walk(v[k],d+1)}};walk(x,0);return x}
function parse(t){if(typeof t!=='string'||t.length>P14_LIMIT)throw Error('Arquivo excede 20 MB ou não é texto.');return safe(JSON.parse(t))}
async function sha(t){if(!globalThis.crypto?.subtle)throw Error('Criptografia indisponível neste navegador.');return Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(t))),x=>x.toString(16).padStart(2,'0')).join('')}
function b64(b){let s='';b=new Uint8Array(b);for(let i=0;i<b.length;i+=8192)s+=String.fromCharCode(...b.subarray(i,i+8192));return btoa(s)}
function bytes(s){if(typeof s!=='string'||s.length>P14_LIMIT||!/^[A-Za-z0-9+/]*={0,2}$/.test(s))throw Error('Formato criptografado inválido.');const t=atob(s);return Uint8Array.from(t,c=>c.charCodeAt(0))}
async function keyFrom(pass,salt){const cryptoKey=await crypto.subtle.importKey('raw',new TextEncoder().encode(pass),'PBKDF2',false,['deriveKey']);return crypto.subtle.deriveKey({name:'PBKDF2',salt,iterations:P14_ITER,hash:'SHA-256'},cryptoKey,{name:'AES-GCM',length:256},false,['encrypt','decrypt'])}
const aad=new TextEncoder().encode('Dietitian in Real Life|encrypted-backup|1|PBKDF2-SHA256|AES-256-GCM|600000');
async function pack(data,pass='',createdAt=new Date().toISOString()){const snapshot=clone(data);safe(snapshot);const payload={format:'dirl-backup',schema:P14_SCHEMA,app:P14_VERSION,createdAt,data:snapshot};const body=JSON.stringify(payload),checksum=await sha(body);const inner=JSON.stringify({...payload,checksum});if(!pass)return inner;if(pass.length<12)throw Error('Use uma senha com pelo menos 12 caracteres.');const salt=crypto.getRandomValues(new Uint8Array(16)),iv=crypto.getRandomValues(new Uint8Array(12)),k=await keyFrom(pass,salt),cipher=await crypto.subtle.encrypt({name:'AES-GCM',iv,additionalData:aad},k,new TextEncoder().encode(inner));return JSON.stringify({format:'dirl-encrypted',schema:1,kdf:'PBKDF2-SHA-256',iterations:P14_ITER,cipher:'AES-256-GCM',salt:b64(salt),iv:b64(iv),ciphertext:b64(cipher)})}
async function unpack(raw,pass=''){let x=parse(raw),encrypted=false;if(x?.format==='dirl-encrypted'){if(x.schema!==1||x.kdf!=='PBKDF2-SHA-256'||x.iterations!==P14_ITER||x.cipher!=='AES-256-GCM')throw Error('Formato criptografado incompatível.');if(!pass)throw Error('Digite a senha usada ao exportar.');const salt=bytes(x.salt),iv=bytes(x.iv),cipher=bytes(x.ciphertext);if(salt.length!==16||iv.length!==12||cipher.length<17)throw Error('Cabeçalho criptográfico inválido.');try{const k=await keyFrom(pass,salt),plain=await crypto.subtle.decrypt({name:'AES-GCM',iv,additionalData:aad},k,cipher);x=parse(new TextDecoder('utf-8',{fatal:true}).decode(plain));encrypted=true}catch(e){throw Error('Senha incorreta ou arquivo criptografado corrompido.')}}if(x?.format==='dirl-backup'){if(x.schema!==P14_SCHEMA||!dict(x.data)||typeof x.checksum!=='string'||!Number.isFinite(Date.parse(x.createdAt)))throw Error('Formato de backup incompatível.');const {checksum,...payload}=x;if(await sha(JSON.stringify(payload))!==checksum)throw Error('A verificação de integridade falhou. Nenhum dado foi alterado.');return {data:x.data,createdAt:x.createdAt,encrypted,legacy:false}}if(x?.v===5)return {data:x,createdAt:null,encrypted:false,legacy:true};throw Error('Arquivo desconhecido. Escolha um backup do Dietitian in Real Life.')}
function merge(a,b,prefer='local',catalog={}){
 const conflicts=[],here=prefer==='incoming'?b:a,other=prefer==='incoming'?a:b,result=clone(here);
 const note=(path)=>{if(!conflicts.includes(path))conflicts.push(path)};
 const sel=(x,y,path)=>{if(x===undefined)return y===undefined?undefined:clone(y);if(y===undefined)return clone(x);if(equal(x,y))return clone(x);note(path);return clone(prefer==='incoming'?y:x)};
 const eventKey=(path,v)=>{if(!dict(v))return canonical(v);switch(path){
 case'phase35.runs':return 'p35:'+v.id;
 case'phase30.runs':return 'p30:'+v.id;
 case'phase30.reviews':return 'p30-review:'+v.id;
 case'phase25.runs':return 'p25:'+v.id;
 case'phase25.reviews':return 'p25-review:'+v.id;
 case'phase21.runs':return 'p21:'+v.id;
 case'phase21.benchmarks':return 'p21-bench:'+v.id;
 case'phase18.runs':return 'p18:'+v.id;
 case'phase18.reviews':return 'p18-review:'+v.id;
 case'phase19.runs':return 'p19:'+v.id;
 case'phase19.log':return 'p19-log:'+v.id;
 case'phase17.runs':return 'p17:'+v.id;
 case'phase16.runs':return 'p16:'+v.id;
 case'phase7.runs':return 'p7:'+v.id;
 case'phase8.runs':return 'p8:'+v.start;
 case'en13.runs':return 'en:'+v.start+':'+v.time;
 case'oral11.runs':return 'oral:'+v.group+':'+v.i+':'+v.t;
 case'benchmarks.da':case'benchmarks.en':return 'bench:'+v.time+':'+v.version;
 case'attempts':return 'q:'+v.id+':'+v.time+':'+v.mode+':'+v.choice+':'+v.correct;
 default:return canonical(v)}};
 const eventTime=v=>Number(v?.time??v?.finish??v?.t??v?.at??v?.start??Date.parse(v?.date||'')??0)||0;
 const history=(x=[],y=[],path)=>{
 const identified=['phase35.runs','phase30.runs','phase30.reviews','phase25.runs','phase25.reviews','phase21.runs','phase21.benchmarks','phase18.runs','phase18.reviews','phase19.runs','phase19.log','phase17.runs','phase16.runs','phase7.runs','phase8.runs','en13.runs','oral11.runs','benchmarks.da','benchmarks.en','attempts'].includes(path);
 let map=new Map(),order=[],counts=new Map();
 for(let source of [x,y]){counts.clear();for(let v of source){const base=eventKey(path,v),n=(counts.get(base)||0)+1;counts.set(base,n);const k=identified?base:base+':occurrence:'+n;if(!map.has(k)){map.set(k,clone(v));order.push(k)}else if(!equal(map.get(k),v))map.set(k,sel(map.get(k),v,path+'[registro]'))}}
 return order.map(k=>map.get(k)).sort((a,b)=>eventTime(a)-eventTime(b))};
 const keys=(x={},y={})=>new Set([...Object.keys(x||{}),...Object.keys(y||{})]);
 const combineMap=(x={},y={},path,fn=sel)=>{let z={};for(let k of keys(x,y)){let value=fn(x?.[k],y?.[k],path+'.'+k);if(value!==undefined)z[k]=value}return z};
 const bool=(x,y)=>!!(x||y);
 const max=(x,y,path)=>x===undefined?clone(y):y===undefined?clone(x):typeof x==='number'&&typeof y==='number'?Math.max(x,y):sel(x,y,path);
 const mergeObject=(path,arrs=[],maps=[],special={})=>{let x=a[path],y=b[path];if(!dict(x)||!dict(y)){result[path]=clone(dict(x)?x:y);return}let z={};for(let k of keys(x,y)){let p=path+'.'+k,v;if(arrs.includes(k))v=history(x[k]||[],y[k]||[],p);else if(maps.includes(k))v=combineMap(x[k]||{},y[k]||{},p);else if(special[k])v=special[k](x[k],y[k],p);else v=sel(x[k],y[k],p);if(v!==undefined)z[k]=v}result[path]=z};
 // All root-level keys survive, including unknown future optional fields. Conflicting scalars/drafts use explicit choice.
 const handled=new Set(['attempts','first','studied','done','tasks','drafts','cards','skills','runs6','pacing61','history25','notes6','rubric6','causes25','choices26','visits25','advanced','atlas10','phase35','phase30','phase25','phase21','phase18','phase19','phase17','phase16','phase7','phase8','en13','oral11','benchmarks','coach12','coach','roadmap','externalTests','language','notebooks','pending14','parked14','completed14']);for(let k of keys(a,b)){if(handled.has(k))continue;let v=sel(a[k],b[k],k);if(v!==undefined)result[k]=v}
 // Histories are unions: saved scores/denominators are never averaged or regraded.
 result.attempts=history(a.attempts,b.attempts,'attempts');
 result.first=Math.min(a.first||Date.now(),b.first||Date.now());
 for(let k of ['studied','done'])result[k]=combineMap(a[k],b[k],k,bool);
 result.tasks=combineMap(a.tasks,b.tasks,'tasks',max);result.drafts=combineMap(a.drafts,b.drafts,'drafts');result.cards=combineMap(a.cards,b.cards,'cards');
 // Choose the retention record associated with the most recent answer for the concept.
 const latest=(s,id)=>s.attempts.reduce((t,r)=>catalog[r.id]===id?Math.max(t,r.time):t,0);
 result.skills=combineMap(a.skills,b.skills,'skills',(x,y,path)=>{if(!x||!y)return clone(x||y);let id=path.slice(7),ta=latest(a,id),tb=latest(b,id);return ta>tb?clone(x):tb>ta?clone(y):sel(x,y,path)});
 for(let k of ['runs6','pacing61','history25'])if(Array.isArray(a[k])||Array.isArray(b[k]))result[k]=history(a[k]||[],b[k]||[],k);
 for(let k of ['notes6','rubric6','causes25','choices26','visits25','advanced'])if(dict(a[k])||dict(b[k]))result[k]=combineMap(a[k]||{},b[k]||{},k);
 const chooseRecord=(x,y,path)=>{if(!x||!y)return clone(x||y);let ta=Date.parse(x.date),tb=Date.parse(y.date);return Number.isFinite(ta)&&Number.isFinite(tb)&&ta!==tb?clone(ta>tb?x:y):sel(x,y,path)};
 if(a.atlas10||b.atlas10)mergeObject('atlas10',[],[],{seen:(x,y)=>combineMap(x,y,'atlas10.seen',bool),results:(x,y)=>combineMap(x,y,'atlas10.results',chooseRecord)});
 if(a.phase35||b.phase35)mergeObject('phase35',['runs'],[],{read:(x,y)=>combineMap(x,y,'phase35.read',max)});
 if(a.phase30||b.phase30)mergeObject('phase30',['runs','reviews'],[],{read:(x,y)=>combineMap(x,y,'phase30.read',max)});
 if(a.phase25||b.phase25)mergeObject('phase25',['runs','reviews'],[],{read:(x,y)=>combineMap(x,y,'phase25.read',max),maps:(x,y)=>combineMap(x,y,'phase25.maps',max)});
 if(a.phase21||b.phase21)mergeObject('phase21',['runs','benchmarks']);
 if(a.phase18||b.phase18)mergeObject('phase18',['runs','reviews']);
 if(a.phase19||b.phase19)mergeObject('phase19',['runs','log']);
 if(a.phase17||b.phase17)mergeObject('phase17',['runs']);
 if(a.phase16||b.phase16)mergeObject('phase16',['runs']);
 if(a.phase7||b.phase7)mergeObject('phase7',['runs']);
 if(a.phase8||b.phase8)mergeObject('phase8',['runs','official']);
 if(a.en13||b.en13)mergeObject('en13',['runs'],['items']);
 if(a.oral11||b.oral11)mergeObject('oral11',['runs']);
 if(a.benchmarks||b.benchmarks)mergeObject('benchmarks',['da','en'],['draft']);
 // Schedule settings are an atomic group, not mixed independently (sum of loads must equal goal).
 if(a.coach12||b.coach12){const x=a.coach12,y=b.coach12;if(x&&y){result.coach12=clone(prefer==='incoming'?y:x);if(!equal({...x,log:[],tags:{}},{...y,log:[],tags:{}}))note('coach12.configuração / rascunho');result.coach12.log=history(x.log,y.log,'coach12.log');result.coach12.tags=combineMap(x.tags,y.tags,'coach12.tags')}else result.coach12=clone(x||y)}
 if(a.coach||b.coach){let x=a.coach,y=b.coach;if(x&&y){result.coach=clone(prefer==='incoming'?y:x);if(!equal({...x,log:[]},{...y,log:[]}))note('coach.configuração / agenda');result.coach.log=history(x.log||[],y.log||[],'coach.log')}else result.coach=clone(x||y)}
 if(a.roadmap||b.roadmap)mergeObject('roadmap',['wins'],['items']);
 if(a.externalTests||b.externalTests)mergeObject('externalTests',['records'],[],{handled:max,next:max});
 if(a.language||b.language)mergeObject('language',[],['flags']);
 if(a.notebooks||b.notebooks)result.notebooks=combineMap(a.notebooks,b.notebooks,'notebooks',(x,y,path)=>{if(!x||!y)return clone(x||y);let z=clone(prefer==='incoming'?y:x);z.fields=combineMap(x.fields,y.fields,path+'.fields');z.recalls=history(x.recalls||[],y.recalls||[],path+'.recalls');return z});
 // Preserve distinct paused sessions and suppress drafts already finished on either device.
 result.completed14=combineMap(a.completed14,b.completed14,'completed14',max);
 let drafts=new Map();
 for(let src of [a,b])for(let d of [src.pending14,...(src.parked14||[])].filter(Boolean)){
  if(result.completed14[d.p14id])continue;
  drafts.set(d.p14id,drafts.has(d.p14id)?sel(drafts.get(d.p14id),d,'paused.'+d.p14id):clone(d));
 }
 let active=here.pending14?.p14id;if(!drafts.has(active))active=[...drafts.values()].sort((x,y)=>y.opened12-x.opened12)[0]?.p14id;
 delete result.pending14; if(active){result.pending14=drafts.get(active);drafts.delete(active)}
 result.parked14=[...drafts.values()].sort((x,y)=>y.opened12-x.opened12).slice(0,12);
 if(drafts.size>12)note('paused: additional sessions in preserved backups');
 // A completed assessment must not resurrect a matching draft.
 for(let [k,match] of [['phase35',(r,d)=>r.id===d.id],['phase30',(r,d)=>r.id===d.id],['phase25',(r,d)=>r.id===d.id],['phase21',(r,d)=>r.id===d.id],['phase18',(r,d)=>r.id===d.id],['phase19',(r,d)=>r.id===d.id],['phase17',(r,d)=>r.id===d.id],['phase16',(r,d)=>r.id===d.id],['phase7',(r,d)=>r.id===d.id],['phase8',(r,d)=>r.start===d.start],['en13',(r,d)=>r.start===d.start&&r.start>0]]){let z=result[k];if(z?.draft&&z.runs.some(r=>match(r,z.draft)))z.draft=null}
 return {data:result,conflicts};
}
function csv(rows){return '\uFEFF'+rows.map(row=>row.map(v=>{let s=String(v??'');if(/^[\s]*[=+\-@\t\r]/.test(s))s="'"+s;return '"'+s.replace(/"/g,'""')+'"'}).join(',')).join('\r\n')}
return {dict,clone,canonical,safe,parse,pack,unpack,merge,csv,sha};
})();
if(typeof module!=='undefined')module.exports={P14Core,P14_VERSION};
