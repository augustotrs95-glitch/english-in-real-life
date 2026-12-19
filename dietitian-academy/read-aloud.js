/* DIRL • Audio for published lessons only. No microphone or student notes. */
(()=>{
'use strict';
const synth=window.speechSynthesis, available=!!synth&&typeof SpeechSynthesisUtterance==='function';
const prefix='dirl:reader:1:';
const get=(k,d)=>{try{return JSON.parse(localStorage.getItem(prefix+k))??d}catch{return d}};
const put=(k,v)=>{try{localStorage.setItem(prefix+k,JSON.stringify(v))}catch{}};
let speed=get('rate',.95), mode=get('language','auto'), follow=get('follow',true);
const preferred={pt:get('pt',''),en:get('en','')};
const langs={pt:'pt-BR',en:'en-AU'};
let voices=[],card=null,dock=null,queue=[],idx=0,phase='idle',mark=null,seq=0,active=null,timer,owner='',group='book';
const $=(s,el=card)=>el?.querySelector(s);
function score(v,l){
 const name=v.name,tag=v.lang.toLowerCase().replace('_','-');
 let n=/natural|neural|premium|enhanced|aprimorad|siri|wavenet|online/i.test(name)?120:/google/i.test(name)?90:/microsoft|apple/i.test(name)?24:0;
 if(/espeak|compact|festival|pico|legacy|eloquence/i.test(name))n-=100;
 if(tag===langs[l].toLowerCase())n+=l==='pt'?160:42;
 if(tag==='en-gb'||tag==='en-us')n+=12;
 return n+(v.default?2:0);
}
const key=v=>[v.name,v.lang,v.voiceURI].join('|');
function choices(l){return voices.filter(v=>v.lang.toLowerCase().split(/[-_]/)[0]===l).sort((a,b)=>score(b,l)-score(a,l))}
function best(l){let a=choices(l);return a.find(v=>key(v)===preferred[l])||a[0]}
function refresh(){
 if(!available)return;
 voices=synth.getVoices();
 if(!card?.isConnected)return;
 for(const l of ['pt','en']){
  const select=$('[data-voice="'+l+'"]'),list=choices(l);
  select.replaceChildren(new Option('Automática · '+(list[0]?.name||langs[l]),''));
  list.forEach(v=>select.add(new Option(v.name+' · '+v.lang,key(v))));
  select.value=list.some(v=>key(v)===preferred[l])?preferred[l]:'';
 }
 status();
}
function language(s,base='pt'){
 const words=s.toLowerCase().match(/[a-zà-ÿ’']+/g)||[];
 let n=0;
 for(const w of words){
 if(/^(the|is|an|australian|are|asleep|where|that|in|if|what|this|at|they|for|to|has|had|and|who|when|which|on|patient|with|does|could|should|was|their|were|you|your|would|how|why|not|of|do|from|during|we|me|my|our|can|after|before|between|these|there|have|been|or|clinical|reasoning|case|speaking|writing|reading|listening|it|by|but|be|than|did|about|into|while|i|i’d|i'm|i’m|it’s|let’s|study|through|may|one|she|he)$/.test(w))n++;
 if(/[ãõáàíúçêâôé]/.test(w)||/^(que|de|os|um|uma|com|em|ao|sob|ou|do|da|dos|na|no|para|e|se|por|qual|as|das|como|foi|mas|isso|sem|quando|pode|entre|nas|nos|antes|sobre|paciente|esse|essa|mais|eu|seu|sua)$/.test(w))n--;
 }
 return n>0?'en':n<0?'pt':base;
}
function normal(s,l){
 const en=l==='en';
 return s.replace(/^(\d+)\.\s+/,'').replace(/\b(\d+)\s*[×]\s*(?=\d)/g,'$1 '+(en?'times':'vezes')+' ')
 .replace(/÷/g,en?' divided by ':' dividido por ').replace(/≥/g,en?' greater than or equal to ':' maior ou igual a ').replace(/≤/g,en?' less than or equal to ':' menor ou igual a ')
 .replace(/°C/g,en?' degrees Celsius':' graus Celsius')
 .replace(/CO₂/g,en?'carbon dioxide':'gás carbônico').replace(/O₂/g,en?'oxygen':'oxigênio')
 .replace(/\bmmol\/L\b/gi,en?'millimoles per litre':'milimols por litro')
 .replace(/\bmg\/dL\b/gi,en?'milligrams per decilitre':'miligramas por decilitro')
 .replace(/\bkcal\b/g,en?'kilocalories':'quilocalorias').replace(/\bkJ\b/g,en?'kilojoules':'quilojoules')
 .replace(/µg|μg/g,en?'micrograms':'microgramas').replace(/\bkg\b/g,en?'kilograms':'quilos').replace(/\bmL\b/g,en?'millilitres':'mililitros')
 .replace(/\/dia\b/g,' por dia').replace(/[•·]/g,', ').trim();
}
function parts(s,base){
 const items=[];
 for(const piece of s.split(/(“[^”]+”|"[^"]+")/g)){
 if(!/[\p{L}\d]/u.test(piece))continue;
 const hint=language(piece,base);
 for(const line of piece.split(/(?<=[.!?])\s+(?=[A-ZÀ-Ü0-9“])|\n+/)){
 let t=line.trim();
 const lang=language(t,hint);
 while(t){
 let cut=t.length;
 if(cut>180){
  const left=t.slice(0,178);
  cut=Math.max(left.lastIndexOf(', '),left.lastIndexOf(' — '),left.lastIndexOf('; '))+1;
  if(cut<76)cut=left.lastIndexOf(' ');
  if(cut<1)cut=178;
 }
 const text=t.slice(0,cut).trim();t=t.slice(cut).trim();
 if(/[\p{L}\d]/u.test(text))items.push({text,lang});
 }
 }
 }
 return items;
}
function cancel(){
 ++seq;clearTimeout(timer);
 if(available && (active || synth.speaking || synth.pending))synth.cancel();
 active=null;
}
function markOff(){mark?.classList.remove('ra-reading');mark=null}
function clear(){
 cancel();markOff();dock?.remove();dock=null;
 document.body.classList.remove('ra-open');
 phase='idle';queue=[];idx=0;
}
function status(message){
 if(!card?.isConnected)return;
 const saved=get('place:'+owner,null);
 const resume=$('[data-ra="resume"]');
 resume.hidden=!saved||saved.i<1;
 resume.textContent='Retomar · seção '+((saved?.section??0)+1);
 $('[data-ra="book"]').textContent=phase==='playing'&&group==='book'?'Pausar leitura':phase==='paused'&&group==='book'?'Continuar leitura':'▶ Ouvir capítulo';
 $('.ra-status').textContent=message||(!available?'Leitura indisponível neste navegador. Experimente Safari, Chrome ou Edge com voz instalada.':phase==='sample'?'Reproduzindo amostra…':phase==='playing'?'Reproduzindo · '+(active?.voice?.name||active?.lang||'voz automática'):phase==='paused'?'Pausada · retome pelo player.':phase==='done'?'Leitura concluída.':'Português e inglês · toque em Vozes para testar.');
}
function error(msg){
 cancel();phase=queue.length?'paused':'idle';paint();status(msg);
 if(dock)$('.ra-info',dock).textContent=msg;
}
function speak(text,l,done,exclude=null){
 const ticket=++seq;
 let u=new SpeechSynthesisUtterance(normal(text,l));
 const v=exclude?choices(l).find(x=>key(x)!==exclude):best(l);
 if(v)u.voice=v;
 u.lang=v?.lang||langs[l];u.rate=Number(speed);u.pitch=1;
 active=u;
 const fail=reason=>{
 if(seq!==ticket)return;
 if(!exclude&&v&&reason!=='not-allowed'&&reason!=='canceled'&&reason!=='interrupted'){
 cancel();speak(text,l,done,key(v));return;
 }
 error('Áudio interrompido. Tente outra voz em Vozes ou toque em continuar.');
 };
 u.onend=()=>{if(ticket!==seq)return;clearTimeout(timer);active=null;done()};
 u.onerror=ev=>fail(ev.error);
 timer=setTimeout(()=>{if(seq===ticket)error('Sem resposta da voz. Tente outra em Vozes.')},60000);
 try{synth.speak(u)}catch{fail('unavailable')}
}
function place(){
 if(group==='book'&&queue[idx])put('place:'+owner,{i:idx,section:queue[idx].section,first:queue[idx].text.slice(0,65)});
}
function paint(){
 if(!dock||!queue[idx])return;
 const part=queue[idx];
 $('.ra-info',dock).textContent=part.title+' · '+(idx+1)+'/'+queue.length;
 $('progress',dock).max=queue.length;$('progress',dock).value=idx+1;
 $('[data-ra="toggle"]',dock).textContent=phase==='playing'?'Ⅱ Pausar':'▶ Continuar';
 $('[data-ra="back"]',dock).disabled=idx===0;
 $('[data-ra="next"]',dock).disabled=idx===queue.length-1;
 if(part.node!==mark){
 markOff();mark=part.node;mark.classList.add('ra-reading');
 }
 if(follow&&phase==='playing'){
 const r=mark.getBoundingClientRect();
 if(r.top<105||r.top>innerHeight-200)mark.scrollIntoView({block:r.height>innerHeight-240?'start':'center'});
 }
 status();
}
function play(){
 cancel();
 if(!card?.isConnected){clear();return}
 const p=queue[idx];
 if(!p){if(group==='book')put('place:'+owner,null);clear();phase='done';status();return}
 phase='playing';place();paint();
 speak(p.text,mode==='auto'?p.lang:mode,()=>{idx++;play()});
 status();
}
function pause(){cancel();phase='paused';paint()}
function dockOn(){
 if(dock)return;
 dock=document.createElement('div');dock.className='ra-dock';dock.setAttribute('role','region');dock.setAttribute('aria-label','Controle da leitura');
 dock.innerHTML='<div class="ra-info"></div><progress aria-label="Trechos de leitura"></progress><div class="ra-line"><button data-ra="back" aria-label="Trecho anterior">◀</button><button class="primary" data-ra="toggle">Ⅱ Pausar</button><button data-ra="next" aria-label="Próximo trecho">▶</button><button data-ra="config">Vozes</button><button data-ra="stop" aria-label="Parar e fechar">✕</button></div>';
 document.body.append(dock);document.body.classList.add('ra-open');
}
function start(action,btn){
 const old=get('place:'+owner,null);
 clear();group='book';
 const add=(node,title,section,hint='pt')=>{
 if(!node)return;
 for(const item of parts(node.tagName==='H3'?node.textContent.replace(/^[0-9]+\.\s+/, ''):node.textContent,hint))queue.push({...item,node,title,section});
 };
 if(action==='one'){
 group='one';add(btn.previousElementSibling,'Trecho selecionado',0);
 }else if(action==='review'){
 group='review';document.querySelectorAll('#main .ra-review .chapter-text').forEach(n=>{if(!n.closest('details:not([open])'))add(n,'Revisão',0)});
 }else{
 const secs=[...document.querySelectorAll('#main section[id^="textbook-"]')];
 const single=action==='from'&&secs[Number(btn.dataset.section)]?.dataset?.coreonly==='yes'&&secs[Number(btn.dataset.section)].dataset.priority!=='0';
 secs.forEach((s,i)=>{
 if(single?i!==Number(btn.dataset.section):s.dataset?.coreonly==='yes'&&s.dataset.priority!=='0')return;
 const title=$('h3',s).textContent;
 const hint=/Clinical reasoning|Oral case|Academic Reading|Listening practice/i.test(title)?'en':'pt';
 add($('h3',s),title,i,hint);
 s.querySelectorAll('.chapter-text').forEach(p=>add(p,title,i,hint));
 });
 if(action==='from')idx=Math.max(0,queue.findIndex(p=>p.section===Number(btn.dataset.section)));
 if(action==='resume'&&old)idx=queue[old.i]?.text.slice(0,65)===old.first?old.i:Math.max(0,queue.findIndex(p=>p.section===old.section));
 }
 if(!queue.length){status('Nenhum texto disponível.');return}
 dockOn();play();
}
function init(){
 const found=document.querySelector('#main .ra-card');
 if(found===card)return;
 clear();card=found;if(!card)return;
 owner=card.dataset.module+(card.dataset.focus24==='yes'?':exam':'');
 if(!available){card.querySelectorAll('button,details').forEach(n=>n.hidden=true);document.querySelectorAll('#main [data-ra]').forEach(n=>n.hidden=true);status();return}
 $('[data-setting="rate"]').value=String(speed);
 $('[data-setting="language"]').value=mode;
 $('[data-setting="follow"]').checked=follow;
 refresh();
}
function handle(ev){
 const btn=ev.target.closest('[data-ra]');if(!btn||!available||!card)return;
 const a=btn.dataset.ra;
 if(a==='stop'){clear();status();return}
 if(a==='config'){if(phase==='playing')pause(); $('details',card).open=true;card.scrollIntoView({block:'center'});return }
 if(a==='sample'){
 const l=btn.dataset.language;
 if(queue.length){pause();}else clear();phase='sample';status();
 speak(l==='pt'?'A nutrição clínica começa com uma pergunta. Como têm sido as suas refeições?':'Let’s look at your meals together. What would make breakfast easier for you?',l,()=>{phase=queue.length?'paused':'idle';status('Amostra concluída. Escolha a voz que preferir.')});return;
 }
 if(a==='toggle'||(a==='book'&&group==='book'&&queue.length)){phase==='playing'?pause():play();return}
 if(a==='back'||a==='next'){idx=Math.min(queue.length-1,Math.max(0,idx+(a==='back'?-1:1)));play();return}
 start(a,btn);
}
function change(ev){
 const n=ev.target;
 if(!card?.contains(n))return;
 if(n.dataset.voice){const l=n.dataset.voice;put(l,preferred[l]=n.value)}
 else if(n.dataset.setting==='rate')put('rate',speed=Number(n.value));
 else if(n.dataset.setting==='language')put('language',mode=n.value);
 else if(n.dataset.setting==='follow'){put('follow',follow=n.checked);return}
 else return;
 if(phase==='playing')play();else if(phase==='sample'){if(queue.length)pause();else clear();status()}
}
window.DirlReader={init,stop:()=>{clear();status()},voice:best};
document.addEventListener('click',handle);
document.addEventListener('change',change);
if(available)synth.addEventListener?.('voiceschanged',refresh);
window.addEventListener('pagehide',clear);
if(typeof MutationObserver==='function')new MutationObserver(init).observe(document.getElementById('main'),{childList:true});
})();
