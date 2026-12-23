// Phase 7 — separate assessment forms; do not merge into Q or legacy attempts.
const P7_LABEL={a:'Simulado A',b:'Simulado B',d:'Nivelamento V7',p:'Treino de transferência'};
const P7_AREA={C:'Clinical dietetics',F:'Foodservice',P:'Public health'};
const P7_KIND={single:'Stand-alone',case:'Linked case',matching:'Extended matching'};
const P7_LEVEL={1:'Fundamental',2:'Básico aplicado',3:'Intermediário',4:'Avançado',5:'Desafio'};
const P7_DURATION={a:9000,b:9000,d:2250,p:0};
const P7_LOOKUP=Object.fromEntries(Object.entries(PHASE7_BANK).flatMap(([form,gs])=>gs.flatMap(g=>g.items.map(q=>[q.id,{form,g,q}]))));
const P7_TOTAL=Object.keys(P7_LOOKUP).length;
const P7_OFFICIAL='https://dietitiansaustralia.org.au/working-dietetics/skills-recognition-australia/process-overseas-educated-dietitians/written-mcq-exam-and-sample-exam-paper';
const P7_FOCAL={
 a08:[['FSANZ · 2-hour/4-hour rule','https://www.foodstandards.gov.au/business/food-safety/2-hour-4-hour-rule']],
 a16:[['FSANZ · 2-hour/4-hour rule','https://www.foodstandards.gov.au/business/food-safety/2-hour-4-hour-rule'],['FSANZ · Cooling and reheating','https://www.foodstandards.gov.au/business/food-safety/cooling-and-reheating-food']],
 d07:[['Coeliac Australia · Diagnosis','https://coeliac.org.au/learn/diagnosis/']],
 d06:[['Kidney Health Australia · CKD Handbook','https://assets.kidney.org.au/resources/KHA-CKD-Handbook-5th-Ed-July2024.pdf']],
 d10:[['NICE · Nutrition support','https://www.nice.org.uk/guidance/cg32/chapter/Recommendations']],
 d74:[['Cochrane Handbook · interpreting results','https://www.cochrane.org/authors/handbooks-and-manuals/handbook/current/chapter-15']],
 d52:[['Cochrane Handbook · interpreting results','https://www.cochrane.org/authors/handbooks-and-manuals/handbook/current/chapter-15']]
};
function phase7State(){
 if(!S.phase7)S.phase7={version:1,runs:[],draft:null};
 return S.phase7;
}
function phase7ValidState(st){
 if(!st||st.version!==1||!Array.isArray(st.runs))return false;
 const test=x=>x&&typeof x.id==='string'&&PHASE7_BANK[x.form]&&Array.isArray(x.items)&&x.items.length===PHASE7_BANK[x.form].reduce((n,g)=>n+g.items.length,0)&&new Set(x.items.map(z=>z.id)).size===x.items.length&&Number.isFinite(x.start)&&Number.isFinite(x.end)&&x.items.every(z=>{
  const ref=P7_LOOKUP[z.id];return ref&&ref.form===x.form&&Array.isArray(z.order)&&new Set(z.order).size===ref.q.options.length&&z.order.length===ref.q.options.length&&z.order.every(k=>Number.isInteger(k)&&k>=0&&k<ref.q.options.length)&&(z.answer===null||z.order.includes(z.answer))&&Number.isFinite(z.sec)&&z.sec>=0&&[0,1,2,3].includes(z.conf)&&typeof z.flag==='boolean';
 });
 return (!st.draft||test(st.draft)&&Number.isInteger(st.draft.i)&&st.draft.i>=0&&st.draft.i<st.draft.items.length)&&st.runs.every(x=>test(x)&&Number.isFinite(x.finish))&&new Set(st.runs.map(x=>x.id)).size===st.runs.length;
}
function phase7Label(form){return P7_LABEL[form]||form}
const phase7Percent=(a,n)=>n?Math.round(100*a/n):0;
const phase7Date=t=>new Date(t).toLocaleDateString('pt-BR',{timeZone:'Australia/Brisbane',day:'2-digit',month:'2-digit',year:'numeric'});
const phase7Time=n=>{n=Math.max(0,Math.round(n||0));return Math.floor(n/60)+':'+String(n%60).padStart(2,'0')};
let phase7Active=null,phase7Submit=false,phase7LastSave=0;
function phase7Flush(){
 const st=S.phase7,d=st?.draft,a=phase7Active;
 if(a&&d&&a.run===d.id&&d.items[a.i]){
  let now=d.end?Math.min(Date.now(),d.end):Date.now();
  d.items[a.i].sec+=Math.max(0,(now-a.at)/1000);
 }
 phase7Active=null;
}
function phase7Pause(){
 if(!phase7Active)return;
 phase7Flush();save();
}
function phase7Score(run,subset=run.items){
 const n=subset.length,answered=subset.filter(x=>x.answer!==null).length,correct=subset.filter(x=>x.answer===P7_LOOKUP[x.id].q.answer).length;
 return {n,answered,correct,omitted:n-answered,pct:phase7Percent(correct,n)};
}
function phase7Rows(run,type){
 const keys=type==='area'?Object.keys(P7_AREA):type==='kind'?Object.keys(P7_KIND):['2','3','4','5'];
 return keys.map(k=>({k,label:type==='area'?P7_AREA[k]:type==='kind'?P7_KIND[k]:P7_LEVEL[k],...phase7Score(run,run.items.filter(x=>{const {g,q}=P7_LOOKUP[x.id];return String(type==='area'?g.area:type==='kind'?g.kind:q.level)===k}))})).filter(x=>x.n);
}
function phase7Panel(){
 const s=phase7State();
 if(!phase7ValidState(s))return p('<h3>Fase 7</h3><p>Dados de avaliação incompatíveis. Exporte um backup antes de qualquer alteração.</p>');
 let last=s.runs.filter(x=>x.form!=='p').at(-1);
 return p('<div class="eyebrow">Fase 7 · avaliações V7</div><h2>Teste seu raciocínio, não sua memória</h2><p>294 questões inéditas organizadas em dois simulados completos, um nivelamento separado e treino de transferência.</p>'+
 (s.draft?'<p><b>Em andamento:</b> '+e(phase7Label(s.draft.form))+' · '+phase7Score(s.draft).answered+'/'+s.draft.items.length+' respondidas.</p>':last?'<p>Última avaliação V7 · '+e(phase7Label(last.form))+' · '+phase7Score(last).pct+'%</p>':'')+
 b(s.draft?'Retomar avaliação':'Abrir Fase 7','seven:'+(s.draft?'resume':'hub'),'primary block')+(s.draft?b('Ver avaliações e histórico','seven:hub','block'):''));
}
function phase7Legacy(){
 const rows=Array.isArray(S.benchmarks?.da)?S.benchmarks.da:[];
 const last=rows.at(-1);
 return p('<h3>Nivelamento anterior · V6.x</h3>'+(last?'<p>Último resultado registrado neste navegador: <b>'+e(last.score)+'%</b> · '+phase7Date(last.time)+'.</p>':'<p>O histórico anterior continua disponível se foi feito neste navegador ou restaurado por backup.</p>')+
 '<p>Preservado sem recalcular. V7 é outro banco e outra escala; uma nota inferior não significa regressão. Seu gráfico antigo continua separado.</p>'+b('Histórico anterior / oral DA','lv:legacy-da','block')+b('Histórico antigo de simulados','six:history61','block'));
}
function phase7Hub(){
 phase7Pause();phase7Submit=false;
 const s=phase7State();
 if(!phase7ValidState(s))return page25('<h1>Fase 7</h1>'+p('Dados incompatíveis. Exporte um backup; nenhum resultado foi apagado.'));
 const formCard=f=>{
  const items=PHASE7_BANK[f].flatMap(g=>g.items),runs=s.runs.filter(r=>r.form===f),last=runs.at(-1),fresh=!last&&s.draft?.form!==f;
  const name=phase7Label(f),desc=f==='a'||f==='b'?'120 questões · 150 min · 12 independentes, 80 ligadas a casos, 28 matching (9 opções).':f==='d'?'30 questões · 37 min 30 s · 10 por área, sem questões dos simulados.':'24 questões · sem cronômetro obrigatório · cenários diferentes dos simulados.';
  return p('<div class="row"><h3>'+e(name)+'</h3><span class="muted">'+(fresh?'Inédito':s.draft?.form===f?'Em andamento':f==='p'?'Treinado':'Já exposto')+'</span></div><p>'+desc+'</p>'+
  (last?'<p>Último resultado: <b>'+phase7Score(last).pct+'%</b> · '+phase7Date(last.finish)+(last.repeat?' · reaplicação':'')+'</p>'+b('Ver correção','seven:result:'+last.id,'block'):'')+
  (s.draft? s.draft.form===f?b('Retomar','seven:resume','primary block'):'<p class="muted">Entregue a avaliação atual antes de iniciar outra.</p>':b(last?'Refazer · exposição anterior':f==='p'?'Iniciar treino':f==='d'?'Iniciar novo nivelamento':'Preparar simulado','seven:prep:'+f,f==='d'&&fresh?'primary block':'block')));
 };
 page25('<h1>Fase 7 · Central de avaliação</h1>'+p('<h3>Seu próximo passo</h3><p>'+(!s.runs.some(x=>x.form==='d')?'Faça o nivelamento V7 sem consultar. Ele estabelece uma nova referência sem sobrescrever seu nivelamento inicial.':!s.runs.some(x=>x.form==='p')?'Revise os pontos fracos do nivelamento e faça o treino de transferência.':'Estude os capítulos prioritários, depois use A; reserve B para uma data posterior, em condições semelhantes.')+'</p><p>Questões em inglês; correção e navegação em formato de estudo. Antes de entregar, não há pistas de acerto, gabarito ou feedback. As duas provas não compartilham itens entre si, com o nivelamento ou com o treino.</p>')+
 ['d','p','a','b'].map(formCard).join('')+
 phase7Legacy()+p('<h3>Primeira exposição · painéis separados</h3>'+(['d','a','b'].map(f=>{const r=s.runs.find(x=>x.form===f&&!x.repeat);if(!r)return '<div class="line"><b>'+e(phase7Label(f))+'</b><p class="muted">Ainda não entregue</p></div>';const z=phase7Score(r);return '<div class="line"><div class="row"><b>'+e(phase7Label(f))+'</b><span>'+z.pct+'% · '+z.correct+'/'+z.n+'</span></div>'+bar(z.pct)+'<small>'+phase7Date(r.finish)+'</small></div>'}).join(''))+'<small>Resultados descritivos de instrumentos distintos; não interprete diferenças como ganho ou perda de competência sem considerar a forma e condições.</small>')+p('<h3>Histórico V7 · tentativas entregues</h3>'+(s.runs.length?s.runs.slice().reverse().map(x=>'<div class="line"><b>'+e(phase7Label(x.form))+' · '+phase7Score(x).pct+'%</b><div class="muted">'+phase7Date(x.finish)+' · '+(x.repeat?'Reaplicação':'Primeira exposição')+' · '+phase7Time((x.finish-x.start)/1000)+'</div>'+b('Abrir relatório','seven:result:'+x.id,'block')+'</div>').join(''):'<p>Nenhuma avaliação V7 entregue.</p>'))+
 p('<h3>Como interpretar</h3><p>Formato e tempo do MCQ da Dietitians Australia, com distribuição didática 60 clínica / 30 foodservice / 30 public health por simulado; não é distribuição oficial. Níveis editoriais, não equacionados por resultados de candidatos; não há nota de corte estimada nem previsão de aprovação. A prova real não permite consulta. Itens são autorais, não cópias de questões reais. Em um site estático, separar os itens na interface impede exposição casual, não acesso deliberado ao código.</p><p>'+link25(P7_OFFICIAL,'DA · página oficial do MCQ e exemplo')+'</p><small>As tentativas e rascunhos são salvos neste navegador. Use Export / Import em Progress. Nem A vs B nem V6 vs V7 foram equacionados.</small>'));
}
function phase7Prep(form){
 if(!PHASE7_BANK[form]||phase7State().draft)return phase7Hub();
 const repeat=phase7State().runs.some(x=>x.form===form);
 page25(b('← Avaliações','seven:hub','ghost')+'<h1>'+e(phase7Label(form))+'</h1>'+p('<h3>Antes de começar</h3><p>'+ (form==='p'?'Treino sem prazo. O tempo por item será registrado enquanto a questão estiver aberta.':'Reserve '+(form==='d'?'37 minutos e 30 segundos':'150 minutos')+'. O relógio começa ao iniciar e continua mesmo se você sair, fechar a página ou trocar de aba. Não há pausa em avaliação cronometrada.')+'</p><p>Sem consulta, tradutor ou feedback durante a avaliação. Calculadora simples para cálculos. Você pode pular, alterar respostas, marcar dúvidas e voltar. Todas as questões valem um ponto, inclusive matching. Omissões contam como erro. Confiança é opcional e não altera a nota.</p>'+
 (repeat?'<p><b>Atenção:</b> você já teve acesso a esta forma. A próxima tentativa mede desempenho com exposição prévia e será identificada como reaplicação.</p>':'<p>Ao iniciar, esta forma passa a ser considerada exposta. Se entregar incompleta, as omissões ficam registradas.</p>')+
 b('Iniciar agora','seven:start:'+form,'primary block')+b('Cancelar','seven:hub','block')));
}
function phase7Start(form){if(S.phase35?.draft||S.phase30?.draft){alert('Finalize a atividade V30 ou V35 em andamento.');return false;}if(S.phase35?.draft||S.phase30?.draft||S.phase21?.draft){alert('Finalize o Simulado C em andamento.');return;}if(S.phase18?.draft||S.phase19?.draft){alert('Finalize a avaliação V18/V19 em andamento.');return;}
 const s=phase7State();
 if(!phase7ValidState(s)||!PHASE7_BANK[form])return phase7Hub();
 if(s.draft)return phase7Run();
 // Groups remain linked; shuffle group ordering within format, and share matching option order across each group.
 if(session){if(!confirm('Encerrar o treino anterior? Respostas já salvas serão mantidas.'))return;session=null;report=null}
 phase7Pause();phase7Submit=false;const now=Date.now(),groups=['single','case','matching'].flatMap(kind=>shuffle(PHASE7_BANK[form].filter(g=>g.kind===kind)));
 const items=groups.flatMap(g=>{
  const shared=g.kind==='matching'?shuffle(g.items[0].options.map((_,i)=>i)):null;
  return g.items.map(q=>({id:q.id,order:shared?shared.slice():shuffle(q.options.map((_,i)=>i)),answer:null,flag:false,conf:0,sec:0}));
 });
 s.draft={id:'p7-'+now+'-'+Math.random().toString(36).slice(2,9),form,repeat:s.runs.some(x=>x.form===form),start:now,end:P7_DURATION[form]?now+P7_DURATION[form]*1000:0,items,i:0};
 save();phase7Run();
}
function phase7Run(scroll=true){
 const s=phase7State(),d=s.draft;
 if(!d||!phase7ValidState(s))return phase7Hub();
 if(d.end&&Date.now()>=d.end)return phase7Finish(true,true);
 phase7Flush();phase7Submit=false;const x=d.items[d.i],{g,q}=P7_LOOKUP[x.id],score=phase7Score(d),flags=d.items.filter(y=>y.flag).length;
 main.innerHTML='<div class="p7-head"><div class="row"><b>'+e(phase7Label(d.form))+' · '+(d.i+1)+' / '+d.items.length+'</b><span id="p7-clock" aria-label="Tempo restante">'+(d.end?phase7Time((d.end-Date.now())/1000):'Treino')+'</span></div>'+bar(score.answered*100/score.n)+'<small>'+score.answered+' respondidas · '+flags+' marcadas · '+(score.n-score.answered)+' em branco</small></div>'+
 p('<div class="eyebrow">'+P7_KIND[g.kind]+(g.kind==='matching'?' · 9 options, reusable':'')+'</div>'+
 (g.stim?'<div class="passage p7-stim" lang="en-AU">'+e(g.stim)+'</div>':'')+
 '<h3 lang="en-AU">'+e(q.stem)+'</h3><div role="group" aria-label="Answer choices" class="p7-options" lang="en-AU">'+x.order.map((j,i)=>'<button type="button" class="p7-opt '+(x.answer===j?'selected':'')+'" data-act="seven:answer:'+j+'" aria-pressed="'+(x.answer===j)+'"><span class="p7-letter">'+String.fromCharCode(65+i)+'</span><span>'+e(q.options[j])+'</span></button>').join('')+'</div>'+b('Limpar resposta','seven:clear','ghost')+
 '<div class="row p7-controls">'+b(x.flag?'★ Remover marca':'☆ Marcar dúvida','seven:flag',x.flag?'primary':'')+'</div>'+
 (x.answer!==null?'<div class="line"><small>Confiança (opcional)</small><div class="p7-controls">'+[1,2,3].map(n=>b(['','Baixa','Média','Alta'][n],'seven:conf:'+n,x.conf===n?'primary':'')).join('')+'</div></div>':'')+
 '<div class="p7-controls">'+(d.i?b('← Anterior','seven:goto:'+(d.i-1)):'')+(d.i<d.items.length-1?b('Próxima →','seven:goto:'+(d.i+1),'primary'):b('Conferir entrega','seven:check','primary'))+'</div>')+
 p('<details '+(phase7NavOpen?'open':'')+' id="p7-nav"><summary>Navegar · '+score.answered+'/'+d.items.length+'</summary><div class="p7-grid">'+d.items.map((y,i)=>'<button type="button" data-act="seven:goto:'+i+'" class="'+(i===d.i?'current ':'')+(y.answer!==null?'answered ':'')+(y.flag?'flagged':'')+'" aria-label="Question '+(i+1)+(y.answer!==null?', answered':', unanswered')+(y.flag?', flagged':'')+'">'+(i+1)+(y.flag?'★':'')+'</button>').join('')+'</div><small>Verde = respondida · ★ = marcada · contorno = atual</small></details>'+b('Pular para próxima em branco','seven:blank','block')+b('Conferir e entregar','seven:check','block')+b('Salvar e sair','seven:hub','block'));
 phase7Active={run:d.id,i:d.i,at:Date.now()};
 if(scroll)window.scrollTo(0,0);
}
let phase7NavOpen=false;
document.addEventListener('toggle',ev=>{if(ev.target.id==='p7-nav')phase7NavOpen=ev.target.open},true);
function phase7Check(){
 const d=phase7State().draft;if(!d)return phase7Hub();
 phase7Pause();phase7Submit=true;const r=phase7Score(d),flag=d.items.filter(x=>x.flag).length;
 main.innerHTML='<h1>Conferir entrega</h1><div id="p7-clock" class="muted"></div>'+p('<h3>'+e(phase7Label(d.form))+'</h3><p>Respondidas: <b>'+r.answered+'/'+r.n+'</b> · em branco: <b>'+r.omitted+'</b> · marcadas: '+flag+'</p><p>Após a entrega não será possível editar. Omissões valem zero. O feedback será liberado para esta forma; uma próxima tentativa da mesma prova será identificada como exposição prévia.</p>'+
 b('Voltar à prova','seven:resume','block')+(r.omitted?b('Ir à primeira em branco','seven:blank','block'):'')+b('Confirmar entrega','seven:finish','primary block'));
 window.scrollTo(0,0);phase7Tick();
}
function phase7Finish(expired=false,display=true){
 const s=phase7State(),d=s.draft;
 if(!d||!phase7ValidState(s))return;
 phase7Flush();const now=Date.now();
 d.finish=d.end?Math.min(now,d.end):now;d.expired=expired||!!(d.end&&now>=d.end);d.elapsed=Math.max(0,(d.finish-d.start)/1000);
 s.runs.push(d);s.draft=null;phase7Submit=false;save();
 if(display)phase7Result(d.id);
}
function phase7Tick(){
 const d=S.phase7?.draft;if(!d||!Array.isArray(d.items)||!d.items[d.i]||!PHASE7_BANK[d.form]){phase7Active=null;return}
 const el=document.getElementById('p7-clock'),now=Date.now(),on=!!el;
 if(d.end&&now>=d.end){phase7Finish(true,on);return}
 if(el)el.textContent=d.end?phase7Time(Math.ceil((d.end-now)/1000)):'Treino sem limite';
 if(!on||document.hidden||phase7Submit){phase7Pause();return}
 if(!phase7Active)phase7Active={run:d.id,i:d.i,at:now};
 if(now-phase7LastSave>5000){phase7Flush();phase7Active={run:d.id,i:d.i,at:now};phase7LastSave=now;save()}
}
document.addEventListener('visibilitychange',()=>{if(document.hidden)phase7Pause()});
window.addEventListener('pagehide',phase7Pause);
function phase7Result(id,filter='wrong'){
 phase7Pause();const run=phase7State().runs.find(r=>r.id===id);
 if(!run)return phase7Hub();
 const result=phase7Score(run),times=run.items.filter(x=>x.sec>0).map(x=>x.sec).sort((a,b)=>a-b);
 const median=times.length?(times[Math.floor((times.length-1)/2)]+times[Math.ceil((times.length-1)/2)])/2:0;
 const by=type=>phase7Rows(run,type).map(z=>'<div class="line"><div class="row"><b>'+e(z.label)+'</b><span>'+z.correct+'/'+z.n+' · '+z.pct+'%</span></div>'+bar(z.pct)+'</div>').join('');
 const focus={};run.items.forEach(x=>{const {g,q}=P7_LOOKUP[x.id];const f=focus[g.mod]??={n:0,wrong:0,high:0};f.n++;if(x.answer!==q.answer){f.wrong++;if(x.conf===3)f.high++}});
 const priority=Object.entries(focus).filter(([m,z])=>z.wrong).sort((a,b)=>b[1].high-a[1].high||b[1].wrong-a[1].wrong||b[1].wrong/b[1].n-a[1].wrong/a[1].n).slice(0,6);
 const conf=[1,2,3].map(n=>({n,label:['','Baixa','Média','Alta'][n],...phase7Score(run,run.items.filter(x=>x.conf===n&&x.answer!==null))})).filter(z=>z.n>0);
 const incorrect=run.items.filter(x=>x.answer!==P7_LOOKUP[x.id].q.answer);
 const slow=run.items.filter(x=>x.sec>75);
 const list=run.items.map((x,i)=>({x,i,ref:P7_LOOKUP[x.id]})).filter(({x,ref})=>filter==='all'||filter==='wrong'&&x.answer!==ref.q.answer||filter==='flag'&&x.flag||filter==='slow'&&x.sec>75||filter==='high'&&x.conf===3&&x.answer!==ref.q.answer);
 const reviewItem=({x,i,ref:{g,q}})=>p('<details '+(filter==='wrong'&&list.length<=6?'open':'')+'><summary>'+ (x.answer===q.answer?'✓':x.answer===null?'—':'✗')+' '+(i+1)+'. '+e(q.stem)+' <small> · '+phase7Time(x.sec)+'</small></summary><div lang="en-AU">'+(g.stim?'<div class="passage">'+e(g.stim)+'</div>':'')+'<p><b>Sua resposta:</b> '+e(x.answer===null?'Não respondida':q.options[x.answer])+'</p><p style="color:var(--green)"><b>Best answer:</b> '+e(q.options[q.answer])+'</p>'+
 '<h4>Reasoning and comparison</h4><p>'+e(q.why)+'</p>'+p20Note(q.id)+'<div class="line">'+x.order.map(j=>'<p><b>'+ (j===q.answer?'✓ ':j===x.answer?'✗ ':'')+e(q.options[j])+'</b>'+(q.details?'<br>'+e(q.details[j]):'')+'</p>').join('')+'</div></div>'+
 '<div class="muted">'+P7_AREA[g.area]+' · '+P7_LEVEL[q.level]+' · confiança '+['não indicada','baixa','média','alta'][x.conf]+'</div>'+b('Revisar capítulo · '+MM[g.mod].title,'lesson:'+g.mod,'block')+
 '<details><summary>Leitura de referência do capítulo</summary>'+([...P7_FOCAL[g.mod]||[],...(DIRL_TEXTBOOKS[g.mod]?.sources||[]).slice(0,3)]).filter((a,j,arr)=>arr.findIndex(b=>b[1]===a[1])===j).map(([t,url])=>'<p>'+link25(url,t)+'</p>').join('')+'<small>Fontes para estudo e pontos focais; não equivalem a certificação externa item a item.</small></details></details>');
 page25(b('← Avaliações','seven:hub','ghost')+'<h1>'+e(phase7Label(run.form))+' · '+result.pct+'%</h1><div class="grid">'+metric('Acertos',result.correct+'/'+result.n)+metric('Em branco',result.omitted)+metric('Tempo total',phase7Time(run.elapsed))+metric('Mediana por item',times.length?Math.round(median)+' s':'—')+'</div>'+
 p('<p>'+phase7Date(run.finish)+' · '+(run.repeat?'Reaplicação, com exposição prévia':'Primeira exposição')+' · '+(run.expired?'Tempo esgotado':'Entrega manual')+'</p><p>'+result.answered+' respondidas · '+incorrect.length+' erros/omissões · '+slow.length+' itens acima de 75 s. O tempo individual é tempo registrado na questão aberta, não inclui períodos fora da prova; tempo total inclui saídas. A meta de 75 s é média, não limite individual.</p><p>Resultado bruto do treino independente, não nota oficial ou probabilidade de aprovação.</p>')+
 p('<h3>Desempenho por área</h3>'+by('area'))+p('<h3>Desempenho por complexidade editorial</h3>'+by('level')+'<small>Níveis didáticos provisórios. Não confundir com dificuldade psicométrica medida.</small>')+p('<h3>Desempenho por formato</h3>'+by('kind'))+
 p('<h3>Confiança e revisão de risco</h3>'+(conf.length?conf.map(z=>'<p>'+z.label+' · '+z.correct+'/'+z.n+' corretas ('+z.pct+'%)</p>').join(''):'<p>Nenhuma confiança indicada. Use opcionalmente na próxima avaliação.</p>')+'<p>Prioridade especial: <b>'+run.items.filter(x=>x.conf===3&&x.answer!==P7_LOOKUP[x.id].q.answer).length+'</b> erros de alta confiança.</p>')+
 p('<h3>Plano de correção</h3>'+(priority.length?'<p>Primeiro: erros de alta confiança e módulos com mais erros. Estude o conceito; depois teste transferência em itens diferentes.</p>'+priority.map(([m,z])=>'<div class="line"><b>'+e(MM[m].title)+'</b><p>'+z.wrong+'/'+z.n+' erros/omissões'+(z.high?' · '+z.high+' com confiança alta':'')+'</p>'+b('Abrir capítulo','lesson:'+m,'block')+'</div>').join(''):'<p>Sem erros nesta tentativa. Preserve o outro simulado para avaliar transferência.</p>')+b('Revisar erros e justificativas','seven:result:'+id+':wrong','primary block'))+
 p('<h3>Correção da forma entregue</h3><div class="p7-controls">'+[['wrong','Erros / omissões'],['high','Alta confiança errada'],['slow','Lentas'],['flag','Marcadas'],['all','Todas']].map(([f,l])=>b(l,'seven:result:'+id+':'+f,f===filter?'primary':'')).join('')+'</div><p>'+list.length+' itens neste filtro. A correção inclui as alternativas e a distinção que determina a melhor resposta.</p>')+list.map(reviewItem).join(''));
}
function phase7Action(v){
 const [op,arg,filter]=v.split(':');
 if(op==='hub')return phase7Hub();if(op==='prep')return phase7Prep(arg);if(op==='start')return phase7Start(arg);if(op==='result')return phase7Result(arg,filter);if(op==='resume')return phase7Run();if(op==='check')return phase7Check();if(op==='finish'&&phase7Submit)return phase7Finish(false,true);
 const d=phase7State().draft;if(!d)return phase7Hub();if(d.end&&Date.now()>=d.end)return phase7Finish(true,true);
 const x=d.items[d.i],n=Number(arg);
 if(op==='answer'&&x.order.includes(n)){if(x.answer!==n)x.conf=0;x.answer=n;save();return phase7Run(false)}
 if(op==='clear'){x.answer=null;x.conf=0;save();return phase7Run(false)}
 if(op==='flag'){x.flag=!x.flag;save();return phase7Run(false)}
 if(op==='conf'&&[1,2,3].includes(n)&&x.answer!==null){x.conf=x.conf===n?0:n;save();return phase7Run(false)}
 if(op==='goto'&&Number.isInteger(n)&&n>=0&&n<d.items.length){phase7Flush();d.i=n;save();return phase7Run()}
 if(op==='blank'){const i=d.items.findIndex(y=>y.answer===null);if(i>=0){phase7Flush();d.i=i;save();return phase7Run()}return phase7Check()}
}
