// Short diagnostic forms. Kept separate from ordinary practice and skill streaks.
const levelNames={da:'DA · Dietetic Skills Recognition',en:'IELTS Academic'};
const levelGroups={da:['Clínica','Serviços de alimentação','Saúde pública'],en:['Listening','Reading']};
const levelAudio=[
["Welcome to the volunteer induction. A few of you have asked whether our first shift is still on Friday. The building will be open then, but the shelves won't be ready until Saturday, so that's when we'll need you. Please use the side entrance opposite the pharmacy. The main doors will be reserved for deliveries. The uniform deposit is fifteen dollars, down from the twenty dollars mentioned on the old form. You'll get it back when you return the shirt. We can lend you a locker key, but please bring your own padlock. Finally, don't email us your preferred hours. Mark them on the roster in the staff room before leaving today.",
["When is the first shift?","Saturday","Friday","Sunday","Friday is for access, Saturday for volunteers."],
["Where should volunteers enter?","Opposite the pharmacy","At the main doors","Through the loading bay","The main doors are for deliveries."],
["What is the current deposit?","$15","$20","$35","The amount on the old form was reduced."],
["What must volunteers bring?","A padlock","A locker key","A uniform","The key is available on loan."],
["How should volunteers submit availability?","On a staff room roster","In an email","On the old application form","The speaker explicitly rules out email."]],
["When we began surveying commuters we assumed that a lower fare would be the strongest incentive to change routes. In our pilot, however, people kept mentioning the risk of missing a connection. We therefore added a question about service reliability. Our next problem was sampling. Interviews at the central station were convenient, but excluded people who had already stopped travelling by train. We tried an online poll, which attracted mainly students. Eventually we sent letters to randomly selected households. Replies were still voluntary, of course. Interestingly, average journey times fell during the study, but a new express service began halfway through it. So I would hesitate to credit our information campaign alone. Next term we plan to compare two districts with similar timetables, only one of which will receive the campaign.",
["What did researchers initially expect to matter most?","Ticket price","Missed connections","Access to parking","The expectation came before pilot interviews."],
["What did the pilot change?","A question was added","Fares were reduced","An express route was cancelled","Reliability entered the questionnaire."],
["Who was missing from the station sample?","Former rail users","Current commuters","All students","People who had stopped using trains were absent."],
["Why is the lecturer cautious about shorter journeys?","A new service could explain them","The survey measured no travel times","The campaign had ended","The express service is an alternative explanation."],
["What is planned next?","Compare districts with different campaign exposure","Interview only express passengers","Replace all letters with online polls","Similar timetables reduce one source of confounding."]]
];
const levelExtra=Object.fromEntries(levelAudio.flatMap(([audio,...items],j)=>items.map(([q,a,b,c,why],i)=>{let id='bench'+j+i;return [id,{id,audio,m:j?'i10':'i09',q,options:[[a,why],[b,''],[c,'']]}]})));
const extra20=[["Saturday","Friday","Sunday"],["By the pharmacy side door","By the main delivery doors","By the rear loading area"],["$15","$20","$10"],["A personal padlock","A spare locker key","A volunteer shirt"],["On the staff room roster","By email to the supervisor","On the old induction form"],["The price of travel","The risk of a missed train","The duration of travel"],["A survey item was added","A fare trial was launched","A rail route was withdrawn"],["Former rail commuters","Current rail commuters","Regular student commuters"],["A new train service could explain the fall","The campaign began after data collection","Journey times came from a single district"],["Compare districts with different campaign exposure","Compare express trains with local stopping services","Compare postal replies with online student replies"]];
const revisedExtra=Object.fromEntries(Object.values(levelExtra).map((q,i)=>[q.id,{...q,options:extra20[i].map((v,j)=>[v,q.options[j][1]])}]));
const levelQ=(id,version)=>version===2?(QQ[id]||revisedExtra[id]):(v19Questions[id]||QQ[id]||levelExtra[id]);
function levelState(){return S.benchmarks??={da:[],en:[],draft:{}}}
function levelForm(k,n){
 let sets=[];
 if(k==='da'){
 const topics=['d01 d04 d05 d14 d33 d17 d03 d07 d23 d11','a09 a02 a08 a13 a15 a05 a16 a07 a18 a12','a06 a01 a11 a03 a10 d20 a04 d21 d46 d52'];
 sets=topics.map(s=>s.split(' ').map((m,i)=>{
 const qs=Q.filter(q=>q.m===m&&!q.audio&&!q.match&&!q.focus21&&!q.unit22&&!q.lab23);return qs[(i+(i===0?0:n%3))%qs.length]}));
 }else{
 const block=m=>Q.filter(q=>q.m===m&&q.id.includes('advanced-'));
 sets=[n%2?Object.values(levelExtra):[...block('i09'),...block('i10')],[...block(n%2?'i08':'i07'),...Q.filter(q=>q.m==='i17')]];
 }
 return sets.flatMap((qs,g)=>qs.map(q=>({id:q.id,g,order:shuffle(q.options.map((_,i)=>i)),choice:null})));
}
const levelDate=t=>new Date(t).toLocaleDateString('pt-BR',{day:'2-digit',month:'2-digit',year:'numeric'});
function levelCard(){
 return p('<div class="eyebrow">NIVELAMENTO · A CADA 28 DIAS</div><h2>Como está seu progresso?</h2>'+['da','en'].map(k=>{
 let state=levelState(),last=state[k].at(-1),due=last?.time+28*day;
 return '<div class="line"><b>'+levelNames[k]+'</b><p>'+(last?last.score+'% no último teste · '+(Date.now()>=due?'Hora de refazer':'Próximo em '+levelDate(due)):'Estabeleça seu ponto de partida')+'</p>'+b(k==='da'?'Nivelamento V7 e histórico':state.draft[k]?'Retomar nivelamento':last?'Gráfico e novo teste':'Ver teste inicial','lv:hub-'+k,'block')+'</div>'}).join('')+'<small>Resultados salvos neste navegador. Para trocar de aparelho, use Export e Import em Progress.</small>')
}
function levelGraph(rows,labels,prop){
 if(!rows.length)return '<p>O primeiro resultado cria o ponto inicial. A linha aparece a partir do segundo.</p>';
 const colors=['#119d85','#d57825','#7d78eb','#398ed5'],w=Math.max(330,rows.length*70+55),X=i=>rows.length===1?175:36+i*(w-70)/(rows.length-1),Y=v=>148-v*1.28;
 return '<div style="overflow-x:auto"><svg role="img" aria-label="Progresso percentual por tentativa. Valores abaixo." width="'+w+'" height="184" style="display:block;min-width:100%" viewBox="0 0 '+w+' 184">'+[0,25,50,75,100].map(v=>'<path stroke="currentColor" opacity=".18" d="M32 '+Y(v)+'H'+(w-10)+'"/><text x="1" y="'+(Y(v)+4)+'" fill="currentColor" font-size="11">'+v+'</text>').join('')+labels.map((l,j)=>'<polyline fill="none" stroke="'+colors[j]+'" stroke-width="2.5" points="'+rows.map((r,i)=>X(i)+','+Y(r[prop][j])).join(' ')+'"/>'+rows.map((r,i)=>'<circle cx="'+X(i)+'" cy="'+Y(r[prop][j])+'" r="4" fill="'+colors[j]+'"><title>'+l+' '+r[prop][j]+'%</title></circle>').join('')).join('')+rows.map((r,i)=>'<text text-anchor="middle" x="'+X(i)+'" y="170" fill="currentColor" font-size="11">'+levelDate(r.time).slice(0,5)+' · '+(i+1)+'</text>').join('')+'</svg></div>'+labels.map((l,i)=>'<span style="display:inline-block;margin-right:12px;border-bottom:3px solid '+colors[i]+'">'+l+'</span>').join('')+rows.slice().reverse().map((r,i)=>'<p>#'+(rows.length-i)+' · '+levelDate(r.time)+' · '+r.form+' · v'+(r.version||1)+'<br>'+labels.map((l,j)=>l+' '+r[prop][j]+'%').join(' · ')+'</p>').join('')
}
function levelHub(k){
 let st=levelState(),rows=st[k],last=rows.at(-1),delta=last?last.score-rows[0].score:0;
 main.innerHTML=b('← Início','tab:Dashboard','ghost')+'<h1>'+levelNames[k]+(k==='da'?' · histórico V6.x':'')+'</h1>'+(k==='da'?p('Esta versão antiga fica disponível para seu histórico / oral. Use a Fase 7 para uma nova avaliação independente.'+b('Nivelamento V7','seven:hub','primary block')):'')+p('<h3>'+(k==='da'?'30 questões · meta de 37 min 30 s':'20 questões · meta de 25 min')+'</h3><p>'+(k==='da'?'Dez questões por área. Escolha a melhor resposta. Depois, pratique três estações orais.':'Dois áudios em inglês e dois textos acadêmicos, cinco perguntas por bloco. Teste o som e ouça cada áudio uma vez. Depois, faça Writing e Speaking.')+'</p><p>Sem consulta. O tempo é uma referência e continua se você sair. Pode retomar após fechar a página. Só tentativas entregues entram no gráfico.</p>'+(k==='en'?b('Testar voz em inglês','lv:sound-en','block'):'')+b(st.draft[k]?'Continuar tentativa':last?'Refazer parte objetiva':'Começar parte objetiva','lv:start-'+k,'primary block')+
 '<p>Repita em condições semelhantes a cada 28 dias. As versões '+(k==='da'?'A, B e C':'A e B')+' alternam questões do banco e repetem algumas para comparação. Familiaridade e dificuldade podem afetar os resultados. Este treino independente não calcula band IELTS nem prevê aprovação.</p>')+
 p('<h3>Acertos por tentativa</h3><p>v2 indica alternativas revisadas. Compare de preferência provas da mesma versão. Mudanças de dificuldade e repetição de itens podem afetar a curva.</p>'+(last?'<p><b>'+last.score+'%</b> · '+(delta>0?'+':'')+delta+' pontos percentuais desde a primeira tentativa</p>'+b(last.practice?'Ver autoavaliação':k==='da'?'Completar oral DA':'Completar Writing e Speaking','lv:work-'+k,'primary block')+b('Correção da última tentativa','lv:review-'+k,'block'):'')+levelGraph(rows,['Total',...levelGroups[k]],'series')+rows.slice(0,-1).map((r,i)=>b('Rever #'+(i+1)+' · '+levelDate(r.time),'lv:review-'+k+'-'+i,'block')+(r.practice?b('Respostas práticas #'+(i+1),'lv:work-'+k+'-'+i,'block'):'')).join(''))+
 (rows.some(x=>x.practice)?p('<h3>Autoavaliação · critérios demonstrados</h3>'+levelGraph(rows.filter(x=>x.practice),levelRubrics[k].map(x=>x[0]),'ratings')):'')
}
function levelRun(k){
 let d=levelState().draft[k],from=d.page*5,items=d.list.slice(from,from+5),q=levelQ(items[0].id,d.version),last=from+5===d.list.length;
 main.innerHTML='<div class="row"><b>'+levelGroups[k][items[0].g]+' · '+(from+1)+'–'+(from+5)+' / '+d.list.length+'</b><span id="level-clock"></span></div>'+bar(d.list.filter(x=>x.choice!==null).length*100/d.list.length)+
 (k==='en'?p(q.audio?'<p>Leia as cinco perguntas antes de ouvir. Repetições ficam registradas.</p>'+b('▶ Ouvir bloco · '+(d.plays[d.page]||0)+' reproduções','lv:audio-en','primary block')+b('Parar','stopbook'):'<div class="passage" style="white-space:pre-wrap">'+e(q.stim)+'</div>'):'')+
 items.map((x,i)=>{const q=levelQ(x.id,d.version);return p((k==='da'&&q.stim?'<div class="passage">'+e(q.stim)+'</div>':'')+'<h3>'+ (from+i+1)+'. '+e(q.q)+'</h3>'+x.order.map(j=>'<label class="lv-option"><input type="radio" name="lv'+i+'" data-level="'+k+'" data-index="'+(from+i)+'" value="'+j+'" '+(x.choice===j?'checked':'')+'> '+e(q.options[j][0])+'</label>').join(''))}).join('')+
 '<p id="level-error" role="alert"></p>'+(from?b('Anterior','lv:back-'+k):'')+b(last?'Entregar e corrigir':'Próximo bloco','lv:next-'+k,'primary block')+b('Salvar e sair',k==='da'?'lv:legacy-da':'lv:hub-'+k,'block');
 levelTick()
}
function levelTick(){const el=document.getElementById('level-clock');if(!el||!el.ownerDocument)return;let k=document.querySelector('[data-level]')?.dataset.level,d=S.benchmarks?.draft[k];if(d){let s=Math.floor((Date.now()-d.start)/1000);el.textContent=Math.floor(s/60)+':'+String(s%60).padStart(2,'0')}}
function levelFinish(k){
 const st=levelState(),d=st.draft[k],scores=levelGroups[k].map((_,i)=>d.list.filter(x=>x.g===i&&x.choice===0).length*10),score=Math.round(scores.reduce((a,b)=>a+b,0)/scores.length);
 st[k].push({...d,time:Date.now(),score,series:[score,...scores]});delete st.draft[k];save();levelReview(k)
}
function levelReview(k,index=-1){
 const r=levelState()[k].at(index),wrong=r.list.filter(x=>x.choice!==0),weak=r.series.slice(1).indexOf(Math.min(...r.series.slice(1))),ids=[...new Set(wrong.filter(x=>x.g===weak).map(x=>levelQ(x.id).m))];
 main.innerHTML='<h1>'+r.score+'% · '+(r.list.length-wrong.length)+'/'+r.list.length+'</h1>'+p('<p>'+levelGroups[k].map((g,i)=>g+' '+r.series[i+1]+'%').join(' · ')+'</p><p>Tempo decorrido '+Math.ceil((r.time-r.start)/60000)+' min'+(k==='en'?' · reproduções '+[0,1].map(i=>r.plays[i]||0).join(' / '):'')+'</p>'+b('Histórico e gráfico',k==='da'?'lv:legacy-da':'lv:hub-'+k,'block')+(index===-1?b(k==='da'?'Oral DA':'Writing e Speaking','lv:work-'+k,'primary block'):'')+(ids.length?'<h3>Revisar primeiro · '+levelGroups[k][weak]+'</h3>'+ids.slice(0,3).map(id=>b(MM[id].title,'lesson:'+id,'block')).join(''):''))+
 r.list.map((x,i)=>{let q=levelQ(x.id,r.version);return p('<details '+(x.choice?'open':'')+'><summary>'+(x.choice?'✗':'✓')+' '+(i+1)+'. '+e(q.q)+'</summary>'+(q.stim||q.audio?'<p>'+e(q.audio||q.stim)+'</p>':'')+'<p>Sua escolha · '+e(q.options[x.choice][0])+'</p><p><b>'+e(q.options[0][0])+'</b> · '+e(q.options[0][1])+'</p></details>')}).join('')
}

const levelRubrics={
 en:[['Writing 1','Apresentei uma visão geral|Comparei grupos com números corretos|Organizei os dados em parágrafos|Usei termos e estruturas precisas'],['Writing 2','Respondi a todas as partes e mantive uma posição|Desenvolvi argumentos com exemplos|Liguei as ideias com clareza|Revisei vocabulário e gramática'],['Speaking','Mantive fluência e coerência|Parafraseei sem perder precisão|Variei as estruturas com controle|Minha pronúncia foi inteligível']],
 da:[['Avaliação','Explorei a rotina e as prioridades da pessoa|Investiguei ingestão, evolução e barreiras|Confirmei dados em vez de supor|Sintetizei o diagnóstico com evidências'],['Aconselhamento','Pedi permissão e ouvi preferências|Expliquei a relação com o problema em linguagem simples|Negociei uma meta viável|Confirmei entendimento e acompanhamento'],['Equipe','Identifiquei papéis e motivo da ligação|Expliquei a preocupação com evidências|Ouvi objeções e negociei|Confirmei responsável, prazo e retorno']]
};
function levelPrompts(k,r){
 const v=r.form==='B';
 if(k==='da')return [0,1,2].map((i)=>{
 let t=T.find(t=>t[0]==='o'+('ABC'.indexOf(r.form)*3+i+1));return [20,30,10][i]+' min · '+t[2]+'\n'+t[5]+'\n'+(t[6]||'')+'\n'+dsrOral[i]});
 return [
 '20 min · 150+ words. Summarise the main features and make relevant comparisons. The figures show how students travelled to an Australian campus (% of all students).\nYear · Bus · Car · Bicycle · Walk\n2015 · 25 · 50 · 10 · 15\n2020 · 30 · 42 · 12 · 16\n2025 · '+(v?'22 · 38 · 20 · 20':'40 · 30 · 12 · 18'),
 '40 min · 250+ words. '+(v?'Some people think employers should fund further education. Others say employees should pay for it themselves.':'Some people think cities should invest in public transport. Others favour improving roads for private vehicles.')+' Discuss both views and give your opinion.',
 '11–14 min · Speak in English. Ask a partner to listen.\n1 · 4–5 min. '+(v?'What skills have you recently learned? How do you practise?':'How do you get around your city? How has this changed?')+'\n2 · Prepare for one minute. Speak for up to two minutes. '+(v?'Describe a skill you found difficult. Say who helped, how you practised and why it mattered.':'Describe a memorable journey. Say where you went, how you travelled and why you remember it.')+'\n3 · 4–5 min. '+(v?'How should workplaces respond to changing skill requirements? Who benefits most from retraining?':'How can cities improve access to work? Which transport changes might disadvantage some groups?')];
}
function levelWork(k,index=-1){
 let r=levelState()[k].at(index),d=r.practice||r.notes||[],done=!!r.practice;
 main.innerHTML=b('← Histórico','lv:hub-'+k,'ghost')+'<h1>Prática em inglês · '+r.form+'</h1><p>Faça cada tarefa antes de avaliar. Registre o texto ou um resumo da fala, sem dados reais de pacientes. Use o relógio do aparelho. O site não grava nem avalia sua voz. Peça feedback a um parceiro. Cada critério marcado vale 25% daquela tarefa.</p>'+
 levelPrompts(k,r).map((prompt,i)=>p('<h3>'+levelRubrics[k][i][0]+'</h3><p style="white-space:pre-line">'+e(prompt)+'</p><textarea aria-label="'+levelRubrics[k][i][0]+'" data-note="'+i+'" data-exam="'+k+'" '+(done?'readonly':'')+'>'+e(d[i]?.text||'')+'</textarea><small id="lvwords'+i+'">'+count(d[i]?.text||'')+' palavras</small><details '+(done?'open':'')+'><summary>Critérios de autoavaliação</summary>'+levelRubrics[k][i][1].split('|').map((l,j)=>'<label class="lv-option"><input type="checkbox" data-check="'+i+'" data-exam="'+k+'" value="'+j+'" '+(done?'disabled ':'')+(d[i]?.checks?.includes(j)?'checked':'')+'> '+l+'</label>').join('')+'</details>')).join('')+
 (done?'':b('Concluir autoavaliação','lv:rate-'+k,'primary block'))+b('Voltar ao gráfico','lv:hub-'+k,'block')
}
document.addEventListener('input',ev=>{
 let t=ev.target,k=t.dataset?.level;
 if(k){let d=levelState().draft[k];d.list[Number(t.dataset.index)].choice=Number(t.value);save();return}
 k=t.dataset?.exam;if(!k)return;
 let r=levelState()[k].at(-1);if(r.practice)return;
 let notes=r.notes??=Array.from({length:3},()=>({text:'',checks:[]})),i=Number(t.dataset.note??t.dataset.check);
 if(t.dataset.note!=null){notes[i].text=t.value;document.getElementById('lvwords'+i).textContent=count(t.value)+' palavras'}
 else notes[i].checks=[...document.querySelectorAll('[data-check="'+i+'"]:checked')].map(c=>Number(c.value));
 save()
});
function levelAct(value){
 let [a,k,index]=value.split('-'),st=levelState(),d=st.draft[k],rows=st[k],r=rows.at(-1);
 if(a==='sound')return audio('This is the sound check. Listen for a change to the original plan.');
 if(a==='audio'){if(!window.speechSynthesis)return alert('Voz indisponível. Abra em um navegador com síntese de voz.');d.plays[d.page]=(d.plays[d.page]||0)+1;save();document.querySelector('[data-act="lv:audio-en"]').textContent='▶ Ouvir novamente · '+d.plays[d.page];return audio(levelQ(d.list[d.page*5].id,d.version).audio)}
 window.speechSynthesis?.cancel();
 if(a==='hub')levelHub(k);
 if(a==='start'){
 if(!d){
 if(k==='en'&&!window.speechSynthesis)return alert('Este teste precisa de áudio. Abra em um navegador com síntese de voz.');
 if(r&&!r.practice&&!confirm('Ao começar outra tentativa, a parte prática anterior ficará arquivada sem pontuação. Continuar?'))return;
 st.draft[k]={version:2,form:'ABC'[rows.length%(k==='da'?3:2)],start:Date.now(),page:0,plays:{},list:levelForm(k,rows.length)};save()}
 levelRun(k)}
 if(a==='back'||a==='next'){
 if(a==='next'&&d.list.slice(d.page*5,d.page*5+5).some(x=>x.choice===null)){document.getElementById('level-error').textContent='Responda às cinco perguntas deste bloco antes de avançar.';return}
 if(a==='next'&&(d.page+1)*5===d.list.length)levelFinish(k);
 else {d.page+=a==='next'?1:-1;save();levelRun(k)}}
 if(a==='work')levelWork(k,index);
 if(a==='review')levelReview(k,index);
 if(a==='rate'){
 if(!r.notes||r.notes.some(n=>!n.text.trim()))return alert('Registre uma resposta ou notas nas três tarefas.');
 if(!confirm('Salvar os critérios marcados como resultado definitivo desta tentativa?'))return;
 r.practice=r.notes;delete r.notes;r.ratings=r.practice.map(n=>n.checks.length*25);save();levelHub(k)}
 window.scrollTo(0,0)
}

// Applied teaching cases. All names, costs and measurements are illustrative.
const foodRefs={
 q:['Queensland Health · Nutrition Standards for Meals and Menus','https://www.health.qld.gov.au/__data/assets/pdf_file/0030/156288/qh-nutrition-standards.pdf'],
 g:['Queensland Health · Foodservice best practice','https://www.health.qld.gov.au/__data/assets/pdf_file/0023/655340/qh-gdl-448.pdf'],
 a:['Aged Care Quality and Safety Commission · Outcome 6.3','https://www.agedcarequality.gov.au/strengthened-quality-standards/food-and-nutrition/provision-food-and-drinks'],
 d:['Aged Care Quality and Safety Commission · Outcome 6.4','https://www.agedcarequality.gov.au/strengthened-quality-standards/food-and-nutrition/dining-experience'],
 f:['FSANZ · Food Safety Standards','https://www.foodstandards.gov.au/business/food-safety-standards'],
 t:['FSANZ · Traceability','https://www.foodstandards.gov.au/business/food-safety/food-traceability'],
 x:['FSANZ · Allergy information for food service','https://www.foodstandards.gov.au/consumer/foodallergies/food-allergen-portal/Allergy-information-for-the-food-service-industry']
};
const foodCases={
a09:['Ciclo de cardápio e escolha real','qagd',
'Quando uma semana é curta demais?',
`O mesmo ciclo de sete dias produz experiências distintas. Em uma unidade de internação breve, uma pessoa que permanece três dias encontra três almoços diferentes. Uma moradora que vive há 28 dias na instituição já enfrentou quatro segundas-feiras iguais. Um usuário de serviço comunitário que comparece apenas às quartas pode encontrar a mesma refeição em todas as visitas. Para ele, a variedade do restante da semana é invisível. Ao escolher a extensão do ciclo, reconstrua a sequência de refeições que cada grupo realmente encontra.

Em um exemplo fictício, a residência anuncia três pratos quentes por noite. Depois de excluir opções incompatíveis com a textura indicada, sobram dois. A moradora não consome carne suína por motivos culturais. Em quatro das sete noites, um dos dois pratos restantes contém porco. A escolha efetiva entre pelo menos dois pratos ocorre em apenas três noites, ou 43%. Se a segunda opção só pode ser pedida antes das 9 horas e a pessoa não recebe ajuda para escolher pela manhã, nem esse cálculo representa acesso real.

A primeira intervenção pode ser uma alternativa equivalente disponível sob demanda. Alongar o ciclo sem rever restrições apenas distribui a mesma falta de escolha por mais semanas. Para decidir entre as mudanças, compare variedade, densidade nutricional, disponibilidade, aceitação, autonomia e viabilidade no turno mais frágil.`,
'Da análise de receitas à observação da refeição',
`No contexto australiano de residential aged care, o Outcome 6.3 prevê avaliação do cardápio e do momento das refeições por Accredited Practising Dietitian pelo menos anualmente. Diferencie esse requisito de uma recomendação operacional para verificar mudanças com maior frequência. O documento de Queensland Health tem contexto próprio e não define sozinho as obrigações de toda instituição australiana.

Uma análise calculada descreve o potencial de oferta. Observe então o preparo, a porção servida, a possibilidade de abrir embalagens, a ajuda disponível e o que a pessoa efetivamente come. Entreviste residentes que recebem refeições nos quartos e pessoas que utilizam comunicação assistida. Uma reunião aberta na sala de jantar tende a sub-representar essas experiências. Compare as observações com o relato da equipe de fim de semana e devolva à comunidade uma proposta com data para verificar o resultado.`,
'Would a longer menu cycle resolve this complaint?',
'Not necessarily. I would map acceptable choices by service day and check whether residents can actually order them. I would test a suitable alternative on the four affected evenings and ask residents whether choice improved.'],
a02:['Substituições e segurança de alergênicos','xtg',
'Uma mudança pequena com alcance grande',
`O pão habitual não chega e o distribuidor oferece outro com aparência e composição nutricional semelhantes. A comparação de energia, fibra e sódio é insuficiente para autorizar a troca. A identidade do ingrediente mudou. Isso pode afetar refeições montadas diretamente com o pão e preparações derivadas, como farinha de rosca usada em outras receitas. A pergunta central é quais decisões anteriores dependiam da especificação antiga.

Construa uma cadeia de dependências. Relacione fornecedor, identificação do produto, lote, especificação atual, receitas, versões do cardápio, pedidos individuais e locais de entrega. Se a ficha técnica corresponde a outra apresentação ou versão, suspenda o uso para os pedidos afetados até esclarecer a divergência. Garanta uma alternativa verificada e registre quem comunicou a alteração. Um aviso no depósito não alcança necessariamente o turno que monta os lanches em outra unidade.`,
'Dois erros que exigem controles diferentes',
`Um sistema pode identificar corretamente a pessoa e ainda entregar uma receita inadequada. Também pode produzir uma refeição compatível e destiná-la ao quarto errado. O primeiro problema exige controle de ingredientes e versões. O segundo exige verificação da correspondência entre pedido atualizado, refeição e destinatário. Uma etiqueta impressa duas vezes a partir da mesma base desatualizada produz concordância aparente.

A declaração de ingredientes e o controle de contato cruzado respondem a perguntas distintas. Uma receita pode não incluir deliberadamente determinado alergênico e ainda exigir avaliação das superfícies, utensílios e fluxos compartilhados. Quando a resposta não for verificável, comunique a incerteza, acione o procedimento local e não ofereça garantias baseadas só na aparência. Se houve possível exposição, a segurança clínica e o protocolo de resposta têm prioridade sobre a reconstrução documental.`,
'The replacement bread has the same nutrient profile. Can we release it?',
'I would hold affected orders until the current specification and preparation controls are verified. I would arrange a checked alternative and trace every dependent recipe, including crumbs.'],
a08:['Escopo regulatório e decisões documentadas','fg',
'Identificar o serviço antes de citar uma norma',
`Considere três operações no mesmo endereço. Um café vende ao público, uma cozinha prepara refeições para uma instituição e uma empresa externa transporta recipientes fechados. O endereço comum não resolve o enquadramento. Identifique o operador responsável, a atividade realizada, o alimento envolvido, o destinatário e a etapa em que o controle muda de mãos. Descreva isso antes de buscar uma obrigação específica.

No capítulo 3 do Food Standards Code, o Standard 3.2.2 trata de práticas gerais de segurança, e o 3.2.3 aborda instalações e equipamentos. O 3.2.2A introduz ferramentas de gestão para atividades abrangidas. Já o 3.3.1 exige, para operações definidas que atendem pessoas vulneráveis, um programa de segurança alimentar nos termos do 3.2.1. Investigue o tipo de estabelecimento, a atividade com alimentos potencialmente perigosos, o critério de seis ou mais pessoas vulneráveis atendidas em dado momento e as exclusões aplicáveis. Idade isolada ou número de funcionários não bastam. Confira a redação vigente, a jurisdição e as orientações do regulador antes de concluir.`,
'O registro que permite decidir',
`Imagine um formulário marcado como satisfatório em todas as linhas. Ao perguntar qual lote foi avaliado, a equipe apresenta apenas o nome do prato. Há duas entregas, uma enviada para outro prédio. Não é possível delimitar a decisão. Um registro útil liga objeto, horário, local, critério, evidência, responsável e providência. Se houver desvio, deve permitir identificar o destino do produto e a verificação posterior.

Escolha uma entrega aleatória e tente reconstruir o percurso sem ajuda de quem estava no turno. Se a investigação depender da memória de uma única pessoa, a organização ainda não demonstrou que o processo funciona na ausência dela. Um exercício de reconstrução complementa a observação direta da prática.`,
'Does a food handler training certificate establish compliance for this service?',
'Training is one piece of evidence. I would first establish which activities and standards apply, then verify the actual controls, records and response to deviations.'],
a13:['Capacidade de produção e escolha do sistema','gq',
'Separar local de produção, tempo e montagem',
`Centralização descreve onde se executa uma atividade. Cook-chill descreve a separação temporal entre preparo e serviço por uma etapa refrigerada controlada. Uma cozinha central pode enviar alimentos a granel para montagem local ou preparar bandejas individuais. Uma questão de prova pode misturar os dois eixos. Pergunte onde se toma a última decisão sobre a porção e quanto tempo separa essa decisão do consumo.

Uma montagem central favorece padronização e supervisão concentrada, mas pode ampliar o intervalo entre uma alteração clínica e a entrega. A montagem descentralizada aproxima a decisão do destinatário, embora dependa de pessoal, infraestrutura, registros e competência em vários locais. Avalie qual falha cada alternativa torna mais provável e que defesa será necessária. A simples compra de equipamento não corrige um fluxo de pedidos desatualizado.`,
'Capacidade nominal e fila acumulada',
`Uma linha monta 240 bandejas por hora. A conferência final libera 180, e o transporte comporta 200. Em regime contínuo, o limite teórico é 180 por hora. Se as três etapas iniciarem com fila disponível, produzir 240 por hora durante meia hora cria 30 bandejas aguardando conferência. Na prática, o primeiro carrinho só parte quando completo, e o início e o encerramento do serviço acrescentam tempo.

Para 210 bandejas, a conferência sozinha exige 70 minutos. Com janela de 60 minutos, o déficit mínimo é de 30 liberações. Reduzir o tempo de montagem inicial não aumenta a capacidade da conferência. Teste redistribuição de trabalho com profissionais habilitados, pedidos escalonados e uma rota para alterações tardias. Verifique se o ganho preserva a checagem de segurança e se as refeições chegam em condição adequada. Analise os últimos carrinhos, pois a média pode esconder o atraso justamente nessa etapa.`,
'Would a faster plating line clear the backlog?',
'The release check is the bottleneck at 180 trays per hour. I would test staggered demand and safe additional checking capacity, then compare late deliveries and discrepancies.'],
a15:['Informação ao consumidor e controle de versões','xt',
'Rastrear uma afirmação até a sua fonte',
`Um catálogo eletrônico descreve uma sobremesa como adequada para determinada restrição. A fotografia do fornecedor mostra a versão anterior da embalagem. A caixa recebida tem outro código e a ficha da cozinha foi atualizada manualmente. Escolher o documento mais recente sem conferir sua relação com o lote pode produzir uma resposta errada. Datas, códigos, apresentação e origem precisam apontar para o mesmo produto.

A informação de alergênicos também importa em alimentos vendidos sem embalagem. Verifique como a informação exigida deve ser disponibilizada naquele contexto e como a equipe responde a uma pergunta no balcão. Um atendente que consulta o cadastro central pode repetir o erro de uma ficha antiga. A rastreabilidade inclui saber quem pode corrigir a informação e quem teve acesso à versão anterior.`,
'O denominador muda a comparação',
`Produto A contém 360 mg de sódio por 100 g e vem em unidades de 75 g. Produto B contém 310 mg por 100 g e vem em unidades de 110 g. Por concentração, B tem cerca de 14% menos sódio. Por unidade inteira, A fornece 270 mg e B fornece 341 mg. Uma mudança de contrato para uma unidade de B por pessoa aumenta a oferta em 71 mg, apesar de reduzir a concentração.

Especifique se a comparação diz respeito à formulação, à unidade vendida, à porção realmente servida ou ao consumo estimado. Para misturas reconstituídas, confirme se os dados descrevem o produto seco ou preparado. A água adicionada muda a concentração por massa. Ingredientes usados na preparação também podem alterar a quantidade total. Essa análise nutricional não determina, por si, se uma alegação comercial é permitida.`,
'Which product gives the lower sodium load per whole unit?',
'A provides 270 mg and B provides 341 mg. B is less concentrated, but a full unit is larger. I would check the actual portion before recommending a change.'],
a05:['Do orçamento à refeição consumida','gq',
'Decompor uma variação de custo',
`Um serviço planejou usar 100 kg de um ingrediente a 8 dólares por quilo para produzir 500 porções. Acabou utilizando 110 kg a 9 dólares para o mesmo número de porções. O custo subiu de 800 para 990 dólares. Uma decomposição útil calcula a variação de preço pela quantidade real, 110 vezes a diferença de 1 dólar. A variação de quantidade usa o preço previsto, 10 vezes 8 dólares. As parcelas de 110 e 80 dólares explicam os 190 adicionais sem contar a interação duas vezes.

A decomposição localiza onde investigar. A diferença de preço pode refletir uma compra emergencial. A quantidade maior pode resultar de menor rendimento comestível, erro de porcionamento ou mudança de especificação. Antes de responsabilizar a equipe, confirme a produção real e a comparabilidade das porções. Se foram feitas 550 porções, o padrão ajustado seria 110 kg e a diferença de quantidade desapareceria.`,
'Quanto custa entregar a mesma quantidade efetivamente consumida?',
`Compare duas refeições fictícias. Uma custa 4 dólares e oferece 20 g de proteína. Outra custa 4,50 e oferece 22 g. Se o consumo estimado da fração proteica for de 60% e 80%, chegam à ingestão 12 g e 17,6 g. O custo por 10 g consumidos é aproximadamente 3,33 e 2,56 dólares. A opção mais cara por bandeja pode ser mais eficiente nesse indicador.

O cálculo só é defensável se a fração proteica for estimada separadamente. Uma pessoa pode comer toda a carne e deixar os acompanhamentos, ou fazer o contrário. Compare ainda a energia, as preferências, o trabalho de produção e o orçamento agregado. Com 500 refeições, o acréscimo de 50 centavos representa 250 dólares. Melhor eficiência por nutriente não garante disponibilidade de caixa.`,
'Why did the ingredient bill rise by $190?',
'At constant output, $110 reflects the price change and $80 reflects extra quantity at the planned price. I would verify actual yield and portion count before attributing waste.'],

a16:['Incerteza e verificação de um processo','fg',
'Por que uma medição próxima ao limite merece atenção',
`Um instrumento pode repetir o mesmo valor com grande consistência e apresentar viés sistemático. A precisão descreve a dispersão em medições repetidas. A proximidade de um valor de referência exige outra comparação. Antes de decidir sobre um lote, pergunte se o instrumento estava adequado ao uso, se a posição medida representa o produto e se o procedimento especifica como lidar com incerteza próxima à fronteira de aceitação.

Em um exemplo abstrato de controle de qualidade, suponha um limite superior de 50 unidades, leitura de 49,8 e intervalo de incerteza de mais ou menos 0,5. O intervalo se estende a 50,3. A leitura central satisfaz a desigualdade, mas não demonstra, sozinha, que todo o intervalo está abaixo do limite. A decisão deve seguir a regra previamente definida para aquela situação. Os valores aqui são unidades fictícias e não são limites operacionais de segurança alimentar.`,
'Quando uma amostra tranquilizadora responde à pergunta errada',
`Uma verificação examina 30 registros em um dia, todos do mesmo turno, preenchidos por uma única pessoa. Outra examina o mesmo número ao longo de vários dias, incluindo trocas de equipe e rotas diferentes. A segunda cobre mais fontes de variação. Isso não a transforma automaticamente em amostra aleatória. É preciso indicar qual população de operações cada desenho permite descrever.

Em um modelo idealizado, se cada registro tivesse chance independente de 5% de mostrar um problema, a probabilidade de observar zero problemas em 30 seria 0,95 elevado a 30, aproximadamente 21%. A ausência de achados seria plausível mesmo com falhas reais. Em serviços, os registros podem compartilhar equipamentos, pessoas ou horários e a independência pode falhar. Combine análise de documentos, observação e verificação do que aconteceu após desvios. Uma média de registros não substitui a decisão sobre cada ocorrência.`,
'Thirty checks were clear. Can the manager conclude the process never fails?',
'No. The checks may represent one shift only. I would review coverage across staff, locations and handovers and verify how exceptions were managed.'],
a07:['Governança e comunicação interprofissional','gdt',
'Responsabilidade na fronteira entre duas equipes',
`A enfermagem atualiza uma necessidade às 11h20. A cozinha imprimiu as etiquetas às 11h10. A equipe de distribuição verifica a identidade correta às 11h45 e entrega uma refeição incompatível com a atualização. Cada equipe pode demonstrar que executou sua tarefa habitual. A lacuna está entre a mudança e a confirmação de que a versão anterior saiu de circulação.

Modele o processo como uma sequência de estados. Um pedido pode estar solicitado, recebido, confirmado, substituído ou entregue. Uma mudança após a impressão exige uma resposta explícita sobre a bandeja anterior. Se a cozinha confirma apenas o recebimento do novo pedido, permanece a dúvida sobre o carrinho que já partiu. Defina quem localiza a bandeja, como confirma a retirada e a quem recorrer se o tempo limite do procedimento local for ultrapassado. A equipe precisa também garantir que a pessoa receba uma alternativa adequada.`,
'Interpretar uma alta nas notificações',
`No mês anterior houve seis relatos em 3.000 refeições. Neste mês houve 12 em 3.000, após a introdução de um canal simples de notificação. A taxa observada passou de duas para quatro por mil. A mudança pode refletir mais falhas, maior capacidade de detectá-las, maior disposição para reportar ou uma combinação desses fatores.

Separe ocorrências interceptadas antes da entrega, exposições efetivas e consequências. Compare com amostras independentes de pedidos e entregas. Se aumentarem as interceptações e caírem as entregas incompatíveis, a defesa pode estar funcionando melhor. Investigue ainda o custo de atrasos, alternativas omitidas e sobrecarga da equipe. Na estação oral, reconheça a restrição do colega antes de propor uma ação verificável. Termine pedindo confirmação do próximo passo e combinando como fechar o caso.`,
'The kitchen says the trolley has already left. Make the call.',
'I understand the trolley is on its way. The meal order changed after printing. Could you contact the receiving team now to hold that tray and confirm its removal? I’ll coordinate a verified replacement and call back to check delivery.'],
a18:['Equidade e decisão de investimento','gad',
'Uma média favorável pode coexistir com piora no grupo prioritário',
`Um serviço avalia uma nova interface digital para escolher refeições. Antes da mudança, 72 de 90 pessoas que utilizavam o sistema sem ajuda registravam a escolha, assim como 6 de 10 que precisavam de apoio. Depois, 81 de 90 e 4 de 10 conseguem fazê-lo. A taxa total sobe de 78% para 85%. Entre os que precisam de ajuda, cai de 60% para 40%. A diferença entre os grupos passa de 20 para 50 pontos percentuais.

Os números são pequenos, especialmente no segundo grupo. A magnitude observada justifica investigar a barreira, mas não permite afirmar que a interface causou toda a mudança. Veja se houve alteração de perfil, horários de assistência ou critérios de registro. Entreviste as pessoas a quem o sistema não ofereceu uma forma acessível de resposta. Uma consulta feita exclusivamente na própria interface repetiria o problema de seleção.`,
'Comparar uma alternativa incremental',
`Suponha que um turno de apoio presencial custe 120 dólares e permita quatro escolhas adicionais por dia. O custo incremental é de 30 dólares por escolha recuperada, se todas forem atribuíveis à intervenção. Se apenas duas forem adicionais, sobe para 60 dólares. Essa variação mostra por que se deve explicitar a alternativa de comparação. Cancelar o turno de apoio e oferecer uma chamada telefônica gratuita para o usuário também pode consumir tempo de outro profissional.

O indicador é intermediário. Verifique se o prato escolhido foi entregue, se a pessoa conseguiu consumi-lo e se houve melhoria na sua experiência. Inclua custos de formação, cobertura de ausências e atendimento em outros idiomas. A decisão final pode atribuir valor à autonomia mesmo que a ingestão média permaneça estável. Defina com os residentes o que seria uma melhoria relevante antes de escolher a métrica do projeto.`,
'The board sees an overall gain of seven percentage points. What is missing?',
'Access fell among residents who needed help. I would preserve an assisted option, examine individual barriers and track successful delivery as well as order completion.'],
a12:['Retenção, concentração e densidade nutricional','qg',
'Por que o teor por 100 g pode aumentar apesar de perdas',
`Uma preparação fictícia inicia com 2 kg de ingredientes e 20 mg de um nutriente por 100 g. A quantidade inicial é de 400 mg. Após o preparo, o peso é 1,5 kg e o teor medido é 24 mg por 100 g. A quantidade final é de 360 mg. O teor por massa subiu 20%, enquanto a quantidade total caiu 10%. A perda de água foi proporcionalmente maior do que a perda do nutriente.

O rendimento de massa é 1,5 dividido por 2, ou 0,75. A razão entre concentrações é 24 dividido por 20, ou 1,2. Multiplicar as razões produz 0,9, a fração retida. O método pressupõe que o mesmo sistema foi delimitado antes e depois e que não houve entrada não contabilizada daquele nutriente. Se o caldo for descartado, o limite do sistema muda. Se for servido junto, inclua o caldo tanto na massa quanto no inventário nutricional.`,
'Da receita à bandeja',
`Dividir os 360 mg finais em dez porções iguais resulta em 36 mg por porção. Uma concha padronizada por volume pode fornecer massas diferentes conforme a proporção entre sólidos e líquido. A densidade e a sedimentação tornam a primeira e a última porção potencialmente distintas. Compare amostras no início, meio e fim do serviço. Registre também a massa que ficou no recipiente.

Uma preparação pode atingir densidade energética maior ao incorporar um ingrediente concentrado e, ao mesmo tempo, ter menor proporção de energia proveniente da proteína. Para uma pessoa com pequena tolerância de volume, compare energia e proteína por porção realista. Acrescente aceitação, consistência exigida e adequação clínica. Um cálculo de composição não autoriza, sozinho, uma mudança de textura prescrita. A equipe deve verificar a preparação final dentro do processo adotado pelo serviço.`,
'Did the nutrient increase from 20 to 24 mg per 100 g because more was retained?',
'The higher concentration reflects the smaller final mass. Total content declined from 400 to 360 mg, equivalent to 90% retention.'],
a17:['Aceitabilidade sensorial e ingestão efetiva','qad',
'Um teste de preferência não mede consumo',
`Dois molhos são avaliados por 40 residentes. Vinte e seis escolhem o molho B após provar uma colher de cada. A proporção de preferência é 65%. Ainda não sabemos se a pessoa terminaria uma porção inteira ou se o resultado se manteria após duas semanas de exposição. Intensidade aromática, temperatura, saciedade e combinação com o prato alteram a experiência ao longo da refeição.

Planeje uma segunda etapa em condições habituais. Alterne a ordem de apresentação e registre quais pessoas experimentaram ambas as versões. Quem recebe ajuda pode depender do horário em que a refeição chega à mesa. Se B for sempre servido por uma equipe mais disponível, parte do efeito observado será impossível de separar desse apoio. Inclua quem se comunica por recursos alternativos e registre recusas sem tratá-las como simples perdas administrativas.`,
'Desperdício menor com ingestão menor',
`Antes da mudança, eram servidos 300 g e retornavam 90 g por pessoa. O desperdício representava 30% e o consumo aparente era de 210 g. Depois, passaram a ser servidos 220 g e a voltar 44 g. O desperdício diminuiu para 20%, enquanto o consumo aparente caiu para 176 g. A diferença de 34 g equivale a aproximadamente 16% da quantidade consumida antes.

A interpretação nutricional depende da composição. Se ambas as versões fornecem 1 kcal por grama, a energia aparente caiu de 210 para 176 kcal. Se a segunda fornece 1,3 kcal por grama, passa a 228,8 kcal. A mesma mudança de peso admite conclusões opostas sobre energia. Calcule a proteína separadamente. Registre alimentos compartilhados, derramamentos e repetições, pois a diferença entre massa servida e devolvida é uma aproximação da ingestão. Defina uma meta de desperdício acompanhada de uma medida de suficiência e da opinião dos residentes.`,
'Can the reduction from 30% to 20% waste be reported as improved intake?',
'No. Apparent intake fell by 34 g. I would compare nutrient density, second helpings and assistance before reporting any nutritional improvement.'],
a14:['Amostragem, exposição e decisão sob incerteza','ftg',
'Uma média de lote não descreve todas as porções',
`Para verificar o sódio de uma sopa, uma cozinha reúne pequenas amostras de cinco porções em um único recipiente e solicita uma análise. Com massas iguais e boa homogeneização, a mistura informa sobre a concentração média daquelas porções. O laboratório já não consegue determinar qual era a maior nem se a distribuição era uniforme. Repetir a análise da mistura melhora a compreensão da variação analítica, mas não recupera a informação perdida sobre as porções originais.

Se a pergunta é se o teor médio mudou após reformulação, compare lotes independentes produzidos sob condições representativas. Se a preocupação é variabilidade entre porções, preserve unidades independentes e identifique a posição na sequência de distribuição. Se a pergunta envolve um possível incidente, preserve a rastreabilidade e siga o procedimento local. Um desenho adequado para estimar a média pode ser inadequado para localizar uma ocorrência específica.`,
'Da concentração à exposição e aos limites da inferência',
`Uma análise indica 1.800 mg de sódio por kg de preparação. Isso equivale a 180 mg por 100 g. Uma porção de 250 g fornece 450 mg. Se a pessoa consome 60% da porção homogênea, a estimativa é de 270 mg. A passagem entre concentração e exposição exige uma unidade de massa comum e uma estimativa de consumo relevante. Uma porção com componentes separados pode exigir cálculos distintos para cada fração.

Agora suponha que a cozinha aplique uma redução de 10% na concentração, mas aumente em 20% a massa consumida. A exposição relativa será 0,9 vezes 1,2, ou 1,08. O aumento final será de 8%. Uma avaliação de compra pode legitimamente acompanhar concentração. Uma avaliação da alimentação individual precisa acompanhar o que chega ao prato e é consumido. Na comunicação com gestores, escreva a conclusão com unidade, população e período. Se a amostra veio de um único almoço, não a apresente como estimativa anual.`,
'Would three repeat analyses of the same pooled sample describe variation between residents?',
'No. They describe repeatability for that mixture. I would retain separate portions and record actual consumption to estimate differences in individual exposure.']
};
for(const [id,[label,refs,h1,t1,h2,t2,question,answer]] of Object.entries(foodCases)){
 const book=window.DIRL_TEXTBOOKS[id];
 book.sections.push(['Aplicação australiana · '+h1,t1],['Análise aplicada · '+h2,t2]);
 book.tasks.push([question,answer]);
 for(const code of refs)if(!book.sources.some(s=>s[1]===foodRefs[code][1]))book.sources.push(foodRefs[code]);
}
function foodCard(){return p('<div class="eyebrow">FOOD SERVICE · AUSTRÁLIA</div><h3>Da cozinha à pessoa que recebe a refeição</h3><p>12 estudos aplicados com dados fictícios. Leia o caso, refaça os cálculos e responda em inglês antes de abrir a resolução no fim de cada capítulo.</p>'+b('Começar · ciclos de cardápio e escolha real','lvcase:a09','primary block')+'<details><summary>Explorar os 12 estudos</summary>'+Object.entries(foodCases).map(([id,[title]])=>b(title,'lvcase:'+id,'block')).join('')+'</details>')}

