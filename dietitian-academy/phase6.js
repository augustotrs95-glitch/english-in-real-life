// Phase 6 · preserve old question IDs and the version 5 backup format
const prompts6=Object.fromEntries(Object.keys(chapters6).map(id=>[id,'transfer6-'+id]))
function build6(){
 for(const [id,[title,body,question,key,d1,d2,why]] of Object.entries(chapters6)){
  const book=DIRL_TEXTBOOKS[id],m=MM[id],n=book.sections.length+1
  book.sections.push([n+'. '+title,body])
  const level=guide24[id].level
  if(level===1)guide24[id].core.push(n)
  if(level===3)guide24[id].extra.push(n)
  const q={id:prompts6[id],concept:id,m:id,q:question,stim:contexts6[id]||'',caseTitle:'Transfer · '+id.toUpperCase(),phase6:true,revised:true,options:[[key,why],[d1,''],[d2,'']]}
  m.questions.push(q);Q.push(q);QQ[q.id]=q
 }
 applyAcademic61();
 applyScience62();
}
const numbers6=s=>String(s).replace(/−/g,'-').match(/^\s*[$]?([+-]?\d+(?:,\d{3})*(?:\.\d+)?)\s*([%A-Za-z²³µμ/ ·]*)$/)
function arithmetic6(q,j){
 const k=numbers6(q.options[0][0]),v=numbers6(q.options[j][0])
 if(!k||!v)return ''
 const n=Number(k[1].replaceAll(',','')),z=Number(v[1].replaceAll(',',''))
 if(k[2].trim()!==v[2].trim())return 'Confira a unidade. O resultado solicitado está em '+(k[2]||'forma numérica simples')+' e a alternativa usa '+(v[2]||'um número sem unidade')+'. '+q.options[0][1]
 const gap=Math.abs(z-n);if(gap<1e-8)return ''
 const sign=z>n?'acima':'abaixo',unit=k[2]==='%'?'pontos percentuais':k[2]
 const [a,b,c,d]=q.q.match(/\d+(?:\.\d+)?/g)?.map(Number)||[]
 const f=Number(q.id.split('-')[1])
 const choices=q.id.startsWith('round23-')?({
  1:[[(a-b)*100/b,'Usa o peso final como base e calcula recuperação.'],[a-b,'Usa a perda em kg como porcentagem.']],
  2:[[(b-a)*100/b,'Calcula a perda sobre o peso antigo.']],
  3:[[a*10000/c**2,'Inclui o excesso hídrico na massa.']],
  4:[[a*b,'Conta também as horas de pausa.'],[a*c,'Mede o volume perdido.']],
  5:[[(a+c)*b,'Atribui energia à água de lavagem.']],
  6:[[a*b/1000,'Expressa uma hora em vez do período completo.']],
  7:[[a*b/100,'Omite as lavagens.'],[a+c*d,'Trata a fórmula inteira como água.']],
  8:[[a*b*c,'Mostra a meta total.'],[d*b*c,'Calcula o fornecido, não a perda.']],
  9:[[a/d-b,'Faltam as perdas adicionais.']],10:[[a/c,'Usa o pedido antes de descontar as perdas.']],
  11:[[a*1000/(1440*c),'Dilui em 24 h em vez da duração real.']],
  12:[[a*b,'Inclui somente a dextrose.'],[c*d,'Inclui somente os aminoácidos.']],
  13:[[a/1000/b,'Inverte a razão entre produção e consumo.']],
  15:[[a*c/1000,'É a ventilação minuto sem descontar o espaço morto.']],
  16:[[a+b-c-d,'Inclui potássio na convenção que o exclui.']],
  17:[[a*b+c+d,'Soma o bicarbonato em vez de descontá-lo.'],[b+c-d,'Ignora o volume de urina.']],
  18:[[b/a,'Inverte albumina e creatinina.']],19:[[a/b,'Mostra a fração sem converter para %.']],
  20:[[a*c/b,'Usa a embalagem inteira.']],21:[[a*b/1000,'Calcula a massa cozida.']],
  22:[[a/b,'Divide por todas as refeições produzidas.']],23:[[(d-b)*a,'Usa o volume previsto e não o volume real.'],[c*d-a*b,'Mistura efeito de preço e volume.']],
  24:[[c*100/a,'Inclui no denominador a parte retida.']],
  25:[[100*a/(a+b),'Calcula valor preditivo positivo.']],26:[[100*a/(a+c),'Calcula sensibilidade.']],
  27:[[100*c/b,'Restringe a base aos contatados.']],28:[[100*c/a,'Usa todos os convidados.']]
 })[f]:null
 const hit=choices?.find(([x])=>Math.abs(x-z)<0.500001*10**(-(v[1].split('.')[1]||'').length))
 const delta=Number(gap.toFixed(6))+' '+unit
 return (hit?hit[1]+' ':'')+'O valor fica '+delta.trim()+' '+sign+' do gabarito. '+(formulas28[f-1]&&q.id.startsWith('round23-')?formulas28[f-1]:q.options[0][1])
}
const signals6=[
 [/\b(always|every|all cases|never|only possible|guarantee\w*|necessarily|automatically|universal\w*)\b/i,'A afirmação transforma uma condição em regra geral. Qual exceção o caso ainda permite?'],
 [/\b(prove\w*|establishes causation|causes?|confirms?|certainly|diagnos\w* solely)\b/i,'Identifique o dado que permitiria concluir causalidade ou confirmar o diagnóstico. Uma associação ou pista isolada pode ser insuficiente.'],
 [/\b(exclude\w*|rule[sd]? out|eliminate\w*|forbid\w*|ban\b|avoid all|restrict\w*)/i,'Confira o alcance da exclusão e a evidência que a justificaria.'],
 [/\b(delay\w*|wait\w*|later|next week|postpone\w*|until discharge|tomorrow)\b/i,'A opção muda o momento da ação. Compare esse atraso com a prioridade indicada pelo caso.'],
 [/\b(alone|solely|only|single|isolated|without|ignore\w*|regardless)\b/i,'Identifique qual informação foi retirada da decisão e se ela mudaria a interpretação.'],
 [/\b(prescribe\w*|adjust\w*|increase the dose|stop\w*|dose|insulin|medication)\b/i,'Separe a observação da conduta e identifique quem pode autorizar a mudança.'],
 [/\b(prescribed|ordered|prepared|purchased|planned|served|offered|delivered)\b/i,'Localize o ponto da cadeia medido pela opção. Pedido, entrega e consumo têm denominadores distintos.'],
 [/\b(gain|weight|BMI|body mass|oedema|fluid)\b/i,'Qual compartimento ou período essa medida representa? Verifique se responde ao desfecho pedido.'],
 [/\b(prevalence|incidence|sensitivity|specificity|risk|rate|sample|baseline)\b/i,'Defina quem entra no denominador, o evento observado e o período antes de comparar as medidas.'],
 [/\b(family|relative|interpreter|permission|consent|manager|supervisor)\b/i,'Confira a quem pertence a decisão e que autorização foi registrada.'],
 [/\b(lack|no |not |nothing|none|absence)\b/i,'A negativa é sustentada pelos dados ou o caso apenas deixou de informar esse ponto?']
]
function difference6(s,t){
 const words=x=>x.toLowerCase().replace(/[^a-z0-9%µ’'-]+/g,' ').split(' ').filter(Boolean)
 const other=new Set(words(t))
 const diff=words(s).filter(w=>!other.has(w)&&!['the','a','an','of','is','it','and','to','in','on','as','at','for','be'].includes(w))
 return [...new Set(diff)].slice(0,6).join(' ')||s
}
function buildFeedback6(){
 const peers=new Map()
 for(const q of Q){
  const k=q.m+'|'+q.options[0][0]
  if(!peers.has(k))peers.set(k,[])
  peers.get(k).push(q)
 }
 for(const q of Q){
  if(q.match||(!q.phase6&&new Set(q.options.map(o=>o[1])).size>1))continue
  const [key,why]=q.options[0],n=guide24[q.m].ids.indexOf(q.id),detail=contrasts28[q.m]?.[n]
  q.review6=q.options.map(([opt],j)=>{
   if(!j)return ['base',why]
   if(q.phase6)return ['specific',notesByItem6[q.m][j-1]]
   if(notesByItem6[q.id])return ['specific',notesByItem6[q.id][j-1]]
   const num=arithmetic6(q,j)
   if(num)return ['calculation',num]
   const matches=peers.get(q.m+'|'+opt)||[]
   const peer=matches.find(x=>x.stim===q.stim&&x.stim)||matches.find(x=>!x.stim&&!x.audio&&!x.phase6&&x.q.length>25)
   if(peer&&opt.length>4&&!numbers6(opt)&&!/^true$|^false$|not given/i.test(opt))return ['parallel','Esta opção responde a outra pergunta do módulo. “'+peer.q+'” '+peer.options[0][1]+' Aqui, '+why]
   const was=typeof v19Questions==='object'&&v19Questions[q.id]?.options?.find(o=>o[0]===opt)
   if(was&&was[1]?.length>23&&was[1]!==why&&!/option [abcd]|above|below|first option|second option/i.test(was[1]))return ['original',was[1]]
   const gap=difference6(opt,key),needed=difference6(key,opt)
   const cue=signals6.find(([r])=>r.test(opt)&&!r.test(key))
   const tag=cue&&!q.m.startsWith('i')?cue[1]:q.audio?'Retome a fala e localize correções, negações e a decisão final.':q.m.startsWith('i')?'Substitua a alternativa na frase e confira forma, sentido e instrução.':q.m.startsWith('c')?'Compare o que essa frase pede ao paciente com o objetivo da conversa.':'Qual dado do enunciado sustentaria esta alternativa em lugar da chave?'
   return ['contrast','Termos que mudam a resposta · '+gap+' → '+needed+'. '+(q.phase6||detail?'':tag+' ')+(detail||why)]
  })
  q.options=q.options.map(([s],j)=>[s,q.review6[j][1]])
 }
}
function reasoning6(q,choice){
 if(!q.review6)return ''
 const order=Array.from(q.options.keys()).slice(1).sort((a,b)=>Number(b===choice)-Number(a===choice))
 return '<details class="line" '+(choice>0?'open':'')+'><summary>Comparar alternativas · '+order.length+' contrastes</summary>'+order.map(i=>'<div class="line"><b>'+e(q.options[i][0])+(i===choice?' · sua escolha':'')+'</b><p>'+e(q.options[i][1])+'</p><small>'+({specific:'Justificativa individual',calculation:'Conferência numérica',parallel:'Exemplo relacionado',original:'Comentário da opção',contrast:'Comparação guiada'})[q.review6[i][0]]+'</small></div>').join('')+'</details>'
}
function familyStats6(){
 const seen=new Map()
 for(const a of stats25())seen.set(QQ[a.id].m+'|'+family26(QQ[a.id]),a)
 return [...seen.values()]
}
function delayed6(){
 const by=new Map(),now=Date.now()
 for(const x of S.attempts){
  const q=QQ[x.id];if(!q||x.time>now||now-x.time>28*day)continue
  const k=q.m+'|'+family26(q)
  if(!by.has(k))by.set(k,[])
  by.get(k).push(x)
 }
 let missed=0,retested=0,recovered=0,kept=0,stable=0;const due=[]
 for(const list of by.values()){
  list.sort((a,b)=>a.time-b.time)
  const first=list[0],later=list.filter(y=>y.time-first.time>=48*3600000).at(-1)
  if(!first.correct){
   missed++
   if(later){retested++;if(later.correct)recovered++}
  }else if(later){kept++;if(later.correct)stable++}
  const last=list.at(-1)
  if((!later||!last.correct)&&now-last.time>=48*3600000&&(!focused24()||guide24[QQ[last.id].m].level!==3))due.push(last)
 }
 return {missed,retested,recovered,kept,stable,due:due.sort((x,y)=>Number(x.correct)-Number(y.correct)||x.time-y.time)}
}
function delayedCard6(){
 const d=delayed6()
 return p('<h3>O que ficou depois de 48 horas?</h3><p>Últimos 28 dias · uma família por módulo, mesmo quando mudam os números.</p><p>Erros na primeira tentativa · '+d.missed+'<br>Reavaliados após 48 h · '+d.retested+'<br>Acertos recuperados · '+(d.retested?d.recovered+' de '+d.retested:'aguardando nova tentativa')+'<br>Acertos mantidos · '+(d.kept?d.stable+' de '+d.kept:'aguardando nova tentativa')+'</p><small>A comparação usa a primeira resposta do período e a última após pelo menos 48 h. A repetição pode refletir memória do item. Não estima sua nota oficial nem prova o efeito do Coach.</small>'+(d.due.length?b('Revisar agora · '+Math.min(12,d.due.length)+' famílias','six:delayed','primary block'):'<p>Nenhuma revisão de 48 h pendente neste modo.</p>'))
}
function sixPanel(){
 return p('<div class="eyebrow">Fase 6 · preparação avançada</div><h3>Aplicar sem consultar</h3><p>120 questões novas · 6 casos em equipe · revisão após 48 h</p>'+b('Abrir Fase 6','six:home','primary block')+b('Validação científica V6.3','six:science62','block')+b('Validação individual','six:ind63','block')+b('Gerar PDF de estudo','six:print63','block'))
}
function lesson6(id){
 return p(b('Ficha de validação científica','six:science62chapter:'+id,'block')+b('Revisão individual de afirmações e questões','six:ind63chapter:'+id,'block'))+p('<div class="eyebrow">Fase 6 · '+e(id.toUpperCase())+'</div><h3>'+e(chapters6[id][0])+'</h3>'+b('Resolver antes de ler','six:one:'+id,'block')+b('Ler a explicação','jump24:'+id+'-'+DIRL_TEXTBOOKS[id].sections.findIndex(x=>x[0].endsWith(chapters6[id][0])),'block')+refsPage6(id)+(notes61[id]?p('<h3>Double check V6.1</h3>'+b('Ler revisão focal','jump24:'+id+'-'+(DIRL_TEXTBOOKS[id].sections.length-1),'block')+b('Resolver questão auditada','six:auditquestion:'+id,'block')):''))
}
function refsPage6(id){
 const extra=moreSources6[id]
 return '<details class="line"><summary>Conferência de fontes · '+id.toUpperCase()+'</summary><p>Consulta automática dos endereços do capítulo. Texto recuperado significa que a consulta trouxe mais de 500 caracteres sem bloqueio aparente. Pode incluir menus ou somente parte do artigo. Acesso limitado não significa que o endereço esteja fora do ar.</p>'+
 DIRL_TEXTBOOKS[id].sources.map(([title,url],i)=>'<p>'+link25(url,title)+'<br><small>'+(evidence61.some(x=>x[0]===id&&x[2].split('#')[0]===url.split('#')[0])?'Conferência focal V6.1 · veja a afirmação auditada':refFlags6[id][i]==='1'?'Texto recuperado':'Acesso limitado ou trecho curto')+'</small></p>').join('')+
 (extra?'<p>'+link25(extra,'Leitura complementar · '+new URL(extra).hostname)+'</p>':'')+'<small>Os casos são autorais. Confira a população, o desfecho e a edição ao usar uma fonte. A consulta não certifica todas as afirmações do capítulo.</small></details>'
}
function case6(i){
 const [name,ids,stem,task1,model1,key1,change,model2,key2]=teams6[i]
 const draft=(j)=>'<label>Resposta em inglês · salva neste navegador<textarea data-sixdraft="'+i+'-'+j+'" rows="5" maxlength="3500" style="display:block;width:100%;font:inherit;color:inherit;background:transparent;padding:10px;border:1px solid currentColor;border-radius:10px">'+e(S.notes6?.[i+'-'+j]||'')+'</textarea></label>'
 const model=(t,k)=>'<details class="line"><summary>Comparar com o modelo</summary><blockquote lang="en-AU">'+e(t)+'</blockquote><p>'+e(k)+'</p></details>'
 page25(b('← Fase 6','six:home','block')+'<h1>'+e(name)+'</h1>'+p('<div class="eyebrow">1 · Entrevista ou passagem de caso</div><p lang="en-AU">'+e(stem)+'</p><b>'+e(task1)+'</b>'+draft(1)+model(model1,key1))+
 p('<details><summary>2 · Revelar informação nova</summary><p lang="en-AU">'+e(change)+'</p><p>Refaça sua decisão em inglês. Explique o que mudou, quem deve agir e como confirmar o retorno.</p>'+draft(2)+model(model2,key2)+'</details>')+
 p('<h3>Autoavaliação de desempenho</h3><p>Para cada item, marque somente se sua resposta contém evidência observável. Reescreva o que ficou de fora.</p>'+['Identifiquei o risco ou limite dos dados','Expliquei o raciocínio em linguagem adequada','Propus uma ação dentro da minha função','Defini quem acompanha e como verificar o resultado'].map((t,j)=>'<p><label><input type="checkbox" data-sixmark="'+i+'-'+j+'" '+(S.rubric6?.[i+'-'+j]?'checked':'')+'> '+t+'</label></p>').join('')+'<small>Prática autoral com autoavaliação, separada da pontuação objetiva. Use dados fictícios.</small>')+
 p('<h3>Conectar os conceitos</h3>'+ids.split(' ').map(id=>b(id.toUpperCase()+' · '+MM[id].title,'lesson:'+id,'block')).join('')+b('Treinar os quatro conceitos','six:team:'+i,'primary block')))
}
document.addEventListener('input',ev=>{
 const n=ev.target.dataset?.sixdraft,m=ev.target.dataset?.sixmark
 if(n&&/^[0-5]-[12]$/.test(n)){(S.notes6??={})[n]=ev.target.value.slice(0,3500);save()}
 if(m&&/^[0-5]-[0-3]$/.test(m)){(S.rubric6??={})[m]=!!ev.target.checked;save()}
})
function sixHome(){
 const seen=new Map(S.attempts.filter(a=>QQ[a.id]?.phase6).map(a=>[a.id,a.correct]))
 const nd=Object.keys(chapters6).filter(k=>k[0]!=='i'&&(!focused24()||guide24[k].level!==3)).length
 const recent=(S.runs6||[]).slice(-6).reverse()
 page25('<div class="eyebrow">Dietitian in Real Life · V6.1</div><h1>Preparação avançada</h1>'+
 p('<h2>Progresso nas questões novas</h2><p>'+seen.size+' de 120 tentadas · '+[...seen.values()].filter(Boolean).length+' corretas na última resposta de cada item</p>'+bar(100*seen.size/120)+'<p>Faça primeiro o diagnóstico sem consultar o capítulo. Os treinos progressivos usam tempo médio de 75 segundos por item e correção ao final. Podem compartilhar questões. A seleção prioriza erros e questões inéditas.</p>'+
 pacingCard61()+
 b('1 · Fundamentos aplicados · 12 em 15 min','six:exam:12','primary block')+
 b('2 · Integração · 30 em 37 min 30 s','six:exam:30','block')+
 b('3 · Casos e cálculos · 60 em 75 min','six:exam:60','block')+
 b('Inglês · 18 questões em 22 min 30 s','six:exam:18','block')+
 '<p><small>Os treinos de Dietetics incluem prática australiana e inglês clínico. '+nd+' módulos disponíveis neste modo. O exercício de inglês testa linguagem, leitura e interpretação escrita de falas. Não converte acertos em band score.</small></p>'+
 (recent.length?'<h3>Resultados recentes</h3>'+recent.map(r=>'<p>'+e(r.date)+' · '+e(r.name)+' · '+Number(r.correct)+'/'+Number(r.total)+' · '+Number(r.blank)+' em branco</p>').join(''):'')+
 '<small>O relógio continua ao trocar de aba. Recarregar encerra a sessão ativa. Questões respondidas entram no histórico.</small>')+
 delayedCard6()+p('<h2>Casos multidisciplinares</h2><p>Responda em inglês. Só depois abra a segunda etapa e compare sua conduta.</p>'+teams6.map(([title],i)=>b((i+1)+' · '+title+' · '+[0,1,2,3].filter(j=>S.rubric6?.[i+'-'+j]).length+'/4','six:case:'+i,'block')).join(''))+
 p('<h2>Mapa dos 120 capítulos</h2><p>P1 entra no essencial. P2 aprofunda. P3 é aprofundamento de menor prioridade, não exclusão da prova. As prioridades são pedagógicas.</p>'+[1,2,3].map(t=>'<details class="line"><summary>P'+t+' · '+Object.keys(chapters6).filter(id=>guide24[id].level===t).length+' capítulos</summary>'+Object.keys(chapters6).filter(id=>guide24[id].level===t).map(id=>'<div class="line"><b>'+e(id.toUpperCase()+' · '+chapters6[id][0])+'</b><p>'+e(guide24[id].goal)+'</p>'+b('Estudar','lesson:'+id)+b('Testar','six:one:'+id)+refsPage6(id)+'</div>').join('')+'</details>').join('')+b('Ver auditoria acadêmica','audit26','block')))
}
function choose6(size){
 const data=familyStats6(),last=new Map(data.map(a=>[QQ[a.id].m+'|'+family26(QQ[a.id]),a]))
 const rank=q=>{const a=last.get(q.m+'|'+family26(q));return !a?1:a.correct?2:0}
 const sort=arr=>shuffle(arr).sort((x,y)=>rank(x)-rank(y))
 const pool=Q.filter(q=>q.m[0]!=='i'&&(!focused24()||guide24[q.m].level!==3))
 const fresh=pool.filter(q=>q.phase6),old=pool.filter(q=>!q.phase6&&!q.audio&&!q.match)
 if(size===18)return sort(Q.filter(q=>q.phase6&&q.m[0]==='i'))
 if(size===12)return sort(fresh.filter(q=>guide24[q.m].level===1)).slice(0,12)
 const result=[],taken=new Set()
 function add(list,n){
  for(const q of sort(list)){
   const k=q.m+'|'+family26(q)
   if(taken.has(k))continue
   taken.add(k);result.push(q)
   if(result.length===n)break
  }
 }
 if(size===30){add(old.filter(x=>x.stim),10);add(fresh,30)}
 else {add(old.filter(x=>x.stim),22);add(old.filter(x=>x.lab23&&x.form23),34);add(fresh,60)}
 return shuffle(result)
}
function sixAction(v){
 const [op,arg]=v.split(':')
 if(op==='home')return sixHome()
 if(op==='pace')return startPacing61(arg)
 if(op==='oral61')return oral61()
 if(op==='audit61')return auditPage61()
 if(op==='science62')return sci62page()
 if(op==='ind63')return ind63Page()
 if(op==='ind63chapter')return ind63Chapter(arg)
 if(op==='print63')return print63Page()
 if(op==='print63open')return print63Open(arg)
 if(op==='science62chapter')return sci62chapter(arg)
 if(op==='history61')return history61()
 if(op==='auditquestion')return start([QQ['audit61-'+arg]],'Practice')
 if(op==='case')return case6(+arg)
 if(op==='one')return start([QQ[prompts6[arg]]],'Deep mission')
 if(op==='team')return start(teams6[+arg][1].split(' ').map(id=>QQ[prompts6[id]]),'Case practice')
 if(op==='delayed')return start(delayed6().due.slice(0,12).map(a=>QQ[a.id]),'Delayed review')
 if(op==='exam'){
  const list=choose6(+arg)
  start(list,'Mock',null,list.length*1.25)
  if(session)session.six=arg==='18'?'English':'Dietetics '+arg
 }
}
function log6(s){
 if(!s.six)return
 if(s.pace61)savePacing61(s)
 S.runs6=[...(S.runs6||[]),{date:dateKey(),name:s.six,total:s.list.length,correct:s.answers.filter(a=>a.correct).length,blank:s.list.length-s.answers.length}].slice(-30)
 save()
}
function summary6(s){
 if(!s.six&&!s.list.some(x=>QQ[x.id].phase6))return ''
 const missed=s.list.filter(x=>!s.answers.some(a=>a.id===x.id&&a.correct))
 const ids=[...new Set(missed.map(x=>QQ[x.id].m))]
 return timingReport61(s)+p('<h2>Revisão da Fase 6</h2><p>'+ (ids.length?'Erros e omissões · tente explicar o ponto decisivo antes de reler.':'Explique a decisão de memória e repita depois de 48 horas.')+'</p>'+ids.slice(0,5).map(id=>b(id.toUpperCase()+' · '+MM[id].title,'lesson:'+id,'block')).join('')+b('Voltar à Fase 6','six:home','block'))
}
function sixAudit(){
 const counts={}
 for(const q of Q)for(const [type] of q.review6?.slice(1)||[])counts[type]=(counts[type]||0)+1
 return auditCard61()+sixPanel()+p('<h2>Escopo da revisão</h2><p>120 capítulos receberam uma seção de aplicação e uma questão inédita. O banco passou de 1.500 para 1.620. As 1.367 questões com comentário-base repetido receberam comparações geradas por regras. O comentário original da chave foi preservado.</p><details><summary>Como interpretar o feedback</summary><p>Nas questões reconstruídas e novas, por alternativa incorreta · '+counts.specific+' justificativas individuais, '+(counts.calculation||0)+' conferências numéricas, '+(counts.parallel||0)+' relações com outras questões, '+(counts.original||0)+' comentários anteriores recuperados e '+(counts.contrast||0)+' comparações guiadas. Os contrastes automáticos destacam diferenças e usam a justificativa da questão. Não equivalem à revisão individual por um professor.</p></details><p>360 endereços de referência nos livros passaram por nova consulta automática. Em 239 foram recuperados trechos acima do limite da triagem. Em 121, o acesso ou o texto foi insuficiente. Confira o resultado por capítulo na Fase 6. Os totais anteriores incluem outros materiais e seguem no histórico.</p><p>O Coach passou a agrupar variações numéricas também na escolha de temas. Acompanhamento de retenção disponível a partir de tentativas separadas por 48 h. O desempenho real ainda depende de sessões de estudo.</p>')+ '<details class="line"><summary>Histórico · V5.8.28</summary>'+audit28()+'</details>'
}

const notesByItem6={"a01": ["A porção de 30 g comparada a 50 g confunde tamanho e concentração.", "A tigela habitual mede a exposição da pessoa, que pode variar entre refeições."], "a02": ["O cadastro de receita pode preceder a troca e não identifica quem recebeu cada bandeja.", "A especificação identifica composição, mas não registra o destino do lote."], "a03": ["Na apresentação final, objetivos e análises já foram definidos.", "Traduzir facilita compreensão sem transferir autoridade sobre o desenho."], "a04": ["Um gráfico agregado pode ser produzido sem identificar indivíduos.", "O calendário não altera quais dados são associados a cada pessoa."], "a05": ["144 exclui também as 16 devolvidas intactas, que chegaram aos usuários.", "180 inclui as 20 refeições que nunca saíram da cozinha."], "a06": ["Os recém-chegados já aparecem entre os participantes da unidade.", "Os visitantes frequentes estão acessíveis e podem até estar super-representados."], "a07": ["Contar verificações mede adesão ao processo e não um prejuízo secundário.", "Evitar incompatibilidades é o benefício pretendido. O indicador de equilíbrio procura efeitos indesejados."], "a08": ["135 minutos ultrapassam a janela de retorno à refrigeração para uso posterior nessa regra.", "O relógio acumula os períodos de exposição. O resfriamento não apaga o tempo anterior."], "a09": ["Partir da bandeja para descobrir o fornecedor reconstrói a origem.", "A receita liga ingrediente e prato sem indicar os destinos posteriores."], "a10": ["Nove são os verdadeiros positivos. Essa distinção ainda não está disponível na triagem.", "99 são os falsos positivos entre 990 sem a condição. Somam-se ainda nove verdadeiros positivos."], "a11": ["As taxas específicas são idênticas entre regiões. Só os pesos populacionais diferem.", "A definição foi explicitamente mantida constante."], "a12": ["120% compara concentrações e ignora a redução da massa total.", "60% é rendimento físico do alimento e não a fração do nutriente preservada."], "a13": ["Cinco por minuto excedem as três que a conferência consegue liberar.", "Seis por minuto é a maior capacidade e não limita o fluxo."], "a14": ["Pode existir quantidade pequena demais para quantificação confiável.", "O limite caracteriza o método e não é uma medição pontual da amostra."], "a15": ["A alegação vegana não certifica controle de alergênicos.", "Um aviso preventivo informa presença acidental possível, não adição intencional."], "a16": ["Registrar leituras durante a operação é monitoramento.", "Demonstrar a capacidade científica do processo antes de adotá-lo é validação."], "a17": ["Discriminar duas amostras não revela preferência.", "Adoção ao longo do tempo exigiria acompanhamento de consumo."], "a18": ["300 usa as 30 metas adicionais previstas. Agora são somente 15.", "200 divide custo por metas do programa original e ignora diferenças entre serviços."], "c01": ["Reformular o objetivo acordado não acrescenta participantes.", "Resumir a agenda continua dentro da conversa consentida."], "c02": ["Lunch pode ocorrer à 1h em um turno noturno. O nome não localiza o início do ciclo.", "A data muda à meia-noite enquanto o mesmo turno pode continuar."], "c03": ["A sugestão de domingo propõe solução antes de reconhecer a ambivalência.", "Focar no preço exclui o cansaço que dificulta a preparação."], "c04": ["Repetir o mesmo cálculo pode ser memória imediata.", "Dizer que entendeu não demonstra aplicação a outro tamanho."], "c05": ["Compreensão verbal não identifica quem assumiu a revisão.", "Someone não define o responsável ou o prazo."], "c06": ["Uma média entre observações não conciliadas cria uma terceira medida sem base.", "O registro profissional pode descrever outra bandeja ou conter erro."], "c07": ["A definição geral não esclarece exceções da ordem individual vigente.", "Permissões de uma internação anterior podem ter sido revogadas."], "c08": ["Registrar sem encaminhar não transfere a solicitação a alguém habilitado.", "Uma sugestão informal muda a prescrição fora do escopo descrito."], "c09": ["O intérprete facilita a conversa. Ele não assume a autoridade do cliente.", "Idade familiar não confere autoridade automática."], "c10": ["20 em mil é a diferença de dois pontos percentuais do grupo A.", "250 em mil representa 25 pontos percentuais. Os 25% aqui são relativos."], "i00": ["Returned é uma forma verbal e não completa o núcleo nominal após gradual.", "Gradually é advérbio e ainda faltaria o substantivo."], "i01": ["Have concordaria com trials. O núcleo da oração principal é each.", "Having não é verbo finito e deixa a oração principal incompleta."], "i02": ["An exige uma unidade contável, como an additional item of information.", "Many pede plural contável, como many additional details."], "i03": ["Has ancora o perfeito no presente. A referência é uma reabertura passada.", "Would exigiria have antes de fallen e mudaria o sentido."], "i04": ["A relativa entre vírgulas descreve o conjunto já identificado.", "All inclui toda a coorte, sem selecionar quem voltou."], "i05": ["55% é a média simples das duas taxas e dá peso igual a grupos de tamanhos diferentes.", "90% mede apenas a região A e exclui B."], "i06": ["Ônibus gratuito não resolve o fechamento antes do fim do turno.", "Estender horários não resolve a impossibilidade de pagar a passagem."], "i07": ["At least fornece um limite inferior. Faltaria também um limite superior de 40.", "Exatamente 40 continua possível. A informação não é contradita."], "i08": ["O texto não traz método de cálculo das taxas.", "Duas intervenções simultâneas impedem isolar o efeito do horário."], "i09": ["A data mudou corretamente, mas a sala quatro foi substituída.", "A sala está certa, porém quinta-feira era a data anterior."], "i10": ["Once the figures are checked indica uma condição ainda pendente.", "Could support deixa aberta a possibilidade de apoio."], "i11": ["A localização contextualiza a história sem mostrar mudança de hábito.", "O dia informa quando ocorreu, mas não o que o falante passou a fazer."], "i12": ["Benefícios gerais não explicam como cobrir uma distância excessiva.", "A preferência por uma bicicleta não resolve o problema do trajeto."], "i13": ["Perform combina com an analysis, mas não forma a colocação pedida.", "Carry out descreve execução de uma tarefa. Aqui o idiomático é draw a distinction."], "i14": ["Ausência de registro impede mensuração e não demonstra efeito nulo.", "Dano também é um resultado e precisaria de evidência."], "i15": ["By já aparece na frase. Repeti-lo excede o limite e duplica a preposição.", "A paráfrase não usa as palavras exigidas pelo enunciado."], "i16": ["O sujeito seria two anomalies, como se as anomalias tivessem analisado a amostra.", "O relatório é produto da análise e não quem a realizou."], "i17": ["Não há observação pareada de todas as pessoas convidadas.", "Quem saiu antes da segunda coleta não fornece as duas medidas."], "d01": ["A queda anterior não informa se houve resposta à mudança de horário.", "A sobreposição original sustenta a hipótese que a pergunta quer desafiar."], "d02": ["16,4 g é a lacuna após interrupções. A pergunta supõe oferta completa.", "12,4 g mede a perda nas três horas. A diferença de composição permanece."], "d03": ["Perda de peso acrescenta outro dado fenotípico.", "Repetir medida muscular aumenta confiança no fenótipo sem demonstrar a etiologia."], "d04": ["A média coincide nas duas séries e pode esconder uma queda.", "A amplitude mede distância entre extremos. Sem o máximo não determina o mínimo."], "d05": ["Retirar gordura sem reposição muda energia e composição simultaneamente.", "Adicionar castanhas muda energia e outros nutrientes sem garantir a substituição."], "d06": ["Seis permaneceria correto se a albumina também caísse pela metade.", "Três corresponderia a reduzir só a albumina mantendo creatinina em dez."], "d07": ["95% descreve sensibilidade e especificidade. O denominador pedido reúne resultados positivos.", "2% é a probabilidade anterior ao teste."], "d08": ["Diâmetro tumoral não mostra se a dor impediu a ingestão na refeição observada.", "O peso de admissão não contém medida após a intervenção."], "d09": ["A cor não identifica composição nem quando o uso começou.", "O consumo atual não documenta o período em torno da concepção."], "d10": ["A diferença de 15 g é por litro. Energia igual exige volumes diferentes.", "A magnitude está correta, mas B fornece 72 g frente aos 81 g de A."], "d11": ["O nome comercial não mede a mudança de fluxo no transporte.", "Classificar a amostra não avalia a segurança de deglutição da pessoa."], "d12": ["Tamanho de roupa estável não exclui instabilidade após restrição.", "Preferências de horário orientam agendamento, depois da avaliação de segurança."], "d13": ["Mantém o déficit original de 300 kcal.", "Amplia o déficit para 730 kcal sem inverter a direção."], "d14": ["Escolher o maior consumo desloca a distribuição para cima.", "Rótulo mostra composição. Falta a ingestão usual de todas as fontes."], "d15": ["O modelo descreve duas ocasiões da mesma pessoa.", "Conversão percentual usa 100. A raiz vem da soma de variâncias."], "d16": ["Produzir enzimas é função pancreática. A alteração descrita é de fluxo biliar.", "Fator intrínseco vem do estômago e participa do transporte de B12."], "d17": ["Sensibilização isolada não prevê a intensidade da próxima reação.", "Detectar IgE não determina a dose que desencadeia sintomas."], "d18": ["O pedido pode ser entregue parcialmente ou recusado.", "A área é um desfecho influenciado também pelo alívio de pressão."], "d19": ["Cardápio e assistência mudam junto com o horário, confundindo a comparação.", "Uma refeição e a prescrição diária não representam intervalos equivalentes."], "d20": ["A variância cai para um quarto. O erro-padrão é sua raiz.", "O óleo é omitido sistematicamente. Mais dias repetem o mesmo viés."], "d21": ["A mudança posterior de peso está na via causal proposta, não antes da exposição.", "Controlar o mediador altera o efeito estimado, além de qualquer mudança na precisão."], "d22": ["INR monitora anticoagulação e não o intervalo entre comprimidos.", "Folhas verdes são relevantes para vitamina K e varfarina, mas não abordam a associação descrita."], "d23": ["400 µg correspondem a dois comprimidos. Foi tomado um.", "114 µg é a média diária incluindo os dias sem uso."], "d24": ["Descontar só uma margem de 100 g ignora o erro possível da outra medida.", "300 g é a diferença central antes de aplicar as margens."], "d25": ["Proteína vegetal não indica o teor de B12.", "Vitamina C na refeição ajuda a interpretar absorção do ferro não heme."], "d26": ["O intermediário fosforilado muscular permanece destinado ao uso local.", "Lactato exporta carbono, mas ainda precisa de conversão hepática."], "d27": ["0,80 × 1,20 resulta em 0,96. Ainda faltariam 4% da massa.", "Reduzir quantidade e carga simultaneamente diminui a massa total."], "d28": ["O saldo de +2 g precede a inclusão da drenagem.", "Somar 3 g ao saldo trata uma saída como entrada."], "d29": ["45 excede a faixa de 30 a 34 e sugere componente respiratório acidótico.", "20 está abaixo do esperado e sugere alcalose respiratória associada."], "d30": ["Acetil-CoA de ácidos graxos pares não gera glicose líquida em humanos.", "ATP fornece energia e não o esqueleto de carbono pedido."], "d31": ["Transferrina transporta ferro já exportado e não substitui a ferroportina.", "Vitamina C alimentar atua principalmente no lúmen intestinal."], "d32": ["A mudança intestinal não determina que a depuração renal dobre.", "A dose do comprimido é fixa. O que muda é a fração biodisponível."], "d33": ["Folato isolado não bloqueia diretamente a mutase dependente de adenosilcobalamina.", "Síntese de hemoglobina não é a via que consome metilmalonil-CoA."], "d34": ["A drenagem não demonstra catabolismo muscular equivalente em minutos.", "Remover ascite não mede mudança de gordura hepática."], "d35": ["A jejunostomia terminal descrita impede a chegada do efluente ao cólon.", "Cirurgia gástrica isolada não demonstra perda de absorção ileal."], "d36": ["0,9 é a queda na balança e coincide numericamente com a taxa por hora.", "Somou a urina. Ela também explica perda de massa e deve ser descontada."], "d37": ["Preferência de sabor afeta adesão, sem demonstrar urgência neurológica.", "Uma dúvida sobre variedade não equivale a vômitos com alteração de marcha."], "d38": ["Excreção nula agravaria retenção com entrada contínua.", "FGF23 elevado tende a reduzir a disponibilidade de calcitriol."], "d39": ["O exame mede concentração circulante, não reserva hepática diretamente.", "A inflamação pode alterar transporte e distribuição."], "d40": ["A diferença imediata após diurese é fortemente influenciada por água.", "Uma medida periférica isolada não identifica massa muscular total."], "d41": ["Seis litros incluem ventilação do espaço morto.", "4,2 L/min corresponde ao padrão de 500 mL e 12 ciclos, diferente do solicitado."], "d42": ["A mesma massa de carboidrato pode chegar à circulação em velocidades distintas.", "O jejum distante não mostra a elevação tardia."], "d43": ["1.275 kcal são da própria dieta enteral.", "1.495 kcal juntam dieta e infusão. A questão isola a segunda."], "d44": ["Aspiração silenciosa pode ocorrer sem tosse.", "Preferência orienta escolhas dentro do plano seguro, sem determinar segurança."], "d45": ["Cancelamento continua sendo uma falha de acesso.", "Atraso também descreve uma barreira anterior ao consumo."], "d46": ["80% resulta de multiplicar probabilidade diretamente pela razão de verossimilhança.", "Odds de um significam chances iguais e não certeza."], "d47": ["Formar acetil-CoA envolve outra reação e outro compartimento.", "Reduzir piruvato não sintetiza tiamina."], "d48": ["Com remoção ativa e produção nula, a concentração cairia.", "Com entrada ativa e remoção nula, a concentração aumentaria."], "d49": ["O desafio dietético para sintomas intestinais não diagnostica alergia mediada por IgE.", "A reintrodução identifica doses toleráveis para evitar exclusão definitiva ampla."], "d50": ["Apetite ajuda a avaliar risco nutricional, sem confirmar baixa massa muscular.", "Hipertensão pode coexistir sem satisfazer o critério muscular."], "d51": ["Ferritina não mede coordenação oral.", "Frequência de refeições familiares descreve contexto, sem observar mastigação."], "d52": ["A confiança na média não incorpora toda a variabilidade entre contextos.", "A amplitude etária descreve participantes, não a distribuição dos efeitos."], "d53": ["A geração de creatinina pode continuar enquanto a excreção cai.", "Uma elevação real também rompe o pressuposto de estabilidade."], "d54": ["Cor do prato não informa a referência temporal.", "O gosto da carga diagnóstica não indica como a refeição foi cronometrada."], "d55": ["Ter um alimento favorito não estabelece prejuízo nutricional ou social.", "Uma preferência isolada não mostra interferência funcional significativa."], "d56": ["Restaurar a enzima aumentaria a conversão em tirosina.", "A proteólise é justamente uma fonte endógena possível durante a doença."], "d57": ["Seis é a variação em kg antes de aplicar o fator.", "114 g é a estimativa total usando o peso final."], "d58": ["GLUT4 indica transporte potencial e não o destino do carbono.", "Insulina é um sinal e não uma medida do estoque formado."], "d59": ["Dose e condição da mucosa também influenciam sintomas.", "Variante herdada não mede dano adquirido."], "d60": ["Repetir a posição da fita melhora a consistência, mas não repõe volume perdido.", "Registrar a data documenta o intervalo sem explicar a circunferência."], "d61": ["O transporte de glicose utiliza o gradiente em vez de mantê-lo.", "Fator intrínseco participa da absorção de B12 e não da bomba de sódio."], "d62": ["25% é a fração perdida. A pergunta pede a remanescente.", "133% usa a razão de volumes em vez da inversa."], "d63": ["A forma ativa é regulada e pode não refletir o substrato disponível.", "PTH responde também ao cálcio e não é uma forma de vitamina D."], "d64": ["280 mg conta duas unidades do segundo produto. Foi usada uma.", "1.550 mg soma a massa do composto inteiro do primeiro produto."], "d65": ["Quatro unidades representam entrada bruta antes do desconto da saída.", "As quatro unidades de saída são compensadas pela entrada."], "d66": ["O utensílio facilita a tarefa sem medir diretamente inflamação sistêmica.", "Folhetos distribuídos medem oferta de material e não autonomia."], "d67": ["Peso agrega vários processos sem localizar quando a ingestão caiu.", "Preferências não indicam a sequência de sintomas e viagens."], "d68": ["Registrar o horário não dilui a amostra.", "Amostra formada reduz a probabilidade de diluição."], "d69": ["Horário de refeições não confirma ovulação.", "Peso não informa se foi possível comer durante o turno."], "d70": ["20 semanas é idade cronológica, sem descontar a antecipação.", "52 semanas é a idade pós-menstrual, somando 32 e 20."], "d71": ["A segunda conta reduz a ingestão e amplia o gasto, invertendo ambos os ajustes.", "O gasto superestimado deveria cair para 650 e não subir para 950."], "d72": ["Cor do líquido não informa o tempo para repor glicogênio.", "Marca do calçado não determina o intervalo entre sessões exigentes."], "d73": ["O total de glicose se mantém. A quantidade por minuto muda.", "Metade da taxa por metade do tempo forneceria apenas um quarto da dose."], "d74": ["O limite inferior é 0,4, abaixo do limiar de três.", "O intervalo exclui zero, embora não esclareça se o benefício supera três."], "d58-b2": ["Km aparente menor implicaria atingir metade da velocidade máxima com menos substrato. A competição faz o contrário.", "Vmax menor com Km preservado descreve inibição não competitiva pura.", "A queda de ambos é compatível com o modelo incompetitivo ideal."], "d60-b3": ["Dois fenótipos não demonstram a causa.", "Duas causas não comprovam um fenótipo.", "Triagem aponta risco e albumina isolada não é critério fenotípico GLIM."], "i09-advanced-3": ["A recepcionista exclui expressamente o número 24.", "O número está certo, mas é Street e não Road.", "River Road pertence à referência anterior e 24 foi descartado."], "practice21-i09-3": ["Oito é a data em que os formulários ficam prontos.", "Quinze é a emissão dos passes, depois do prazo.", "Seis é a abertura do balcão, antes da disponibilidade do formulário."]};

// V6.1 — second audit: official formats, source-specific checks and hidden timing.
const evidence61 = [
 ['d03','GLIM 2025','https://pmc.ncbi.nlm.nih.gov/articles/PMC12053077/','O diagnóstico após triagem exige coexistência de pelo menos um indicador fenotípico e um etiológico. Avalie os cinco critérios quando viável; gravidade não se confunde com causa.'],
 ['d06','KDIGO 2024','https://kdigo.org/wp-content/uploads/2024/03/KDIGO-2024-CKD-Guideline.pdf#page=22','A classificação considera causa, filtração e albuminúria. eGFR entre 45 e 59 é categoria G3a, mas a definição de CKD exige persistência mínima de três meses.'],
 ['d10','AuSPEN 2025','https://pmc.ncbi.nlm.nih.gov/articles/PMC11973624/','Risco não equivale a síndrome de realimentação; o consenso considera aporte significativo, alteração eletrolítica e manifestações após iniciar nutrição. Protocolo local e avaliação clínica continuam essenciais.'],
 ['d54','ADIPS 2025','https://pmc.ncbi.nlm.nih.gov/articles/PMC12318493/','No POGTT de 75 g, os limites inferiores são 5,3 no jejum, 10,6 em uma hora e 9,0 mmol/L em duas horas. Diabetes manifesto segue critérios próprios.'],
 ['a08','FSANZ — cooling and reheating','https://www.foodstandards.gov.au/business/food-safety/cooling-and-reheating-food','Resfriamento padrão de alimento potencialmente perigoso após cocção: 60 a 21 °C em até duas horas; 21 a 5 °C nas quatro horas seguintes. Não confundir com exposição cumulativa fora da refrigeração.'],
 ['a04','NHMRC — ética em QA/evaluation','https://www.nhmrc.gov.au/about-us/publications/ethical-considerations-quality-assurance-and-evaluation-activities','O rótulo melhoria de qualidade não dispensa supervisão ética, privacidade e avaliação de riscos. Documento de 2014 em revisão; conferir orientação institucional atual.'],
 ['c08','Department of Health — transição MBS','https://www.health.gov.au/sites/default/files/2025-08/mymedicare-and-chronic-condition-management-mbs-items-and-patient-case-studies.pdf','O marco da mudança de Chronic Disease Management foi 1 de julho de 2025. Planos anteriores têm regras de transição. Nunca presumir elegibilidade ou cobertura de uma consulta.'],
 ['d69','Monash — PCOS international guideline 2023','https://www.monash.edu/__data/assets/pdf_file/0003/3379521/Evidence-Based-Guidelines-2023.pdf','Intervenções de estilo de vida devem ser individualizadas. Evite estigma de peso e a ideia de que uma dieta única seja universalmente superior.'],
 ['a03','DA — exam preparation','https://dietitiansaustralia.org.au/working-dietetics/skills-recognition-australia/process-overseas-educated-dietitians/exam-preparation','A formação em cultural awareness e a avaliação correspondente são exigências prévias da candidatura DSR. Não confundir estudar a competência com concluir o curso oficial.'],
 ['i05','IELTS — scoring','https://ielts.org/take-a-test/your-results/ielts-scoring-in-detail','Writing Task 1 e Task 2 têm critérios próprios; a segunda tarefa pesa mais. O desempenho em MCQ não substitui correção da produção escrita.'],
 ['i11','IELTS — speaking descriptors','https://ielts.org/cdn/ielts-guides/ielts-speaking-band-descriptors.pdf','Avaliação de fluência e coerência, vocabulário, gramática e pronúncia; todos têm peso igual. Uma transcrição não mede integralmente fluência ou pronúncia.']
];
const notes61 = {
 d03:['Da triagem ao diagnóstico e à gravidade','Um paciente perdeu peso involuntariamente; antes de estabelecer gravidade, documente a trajetória e a validade da medida. Um paciente com edema pode ter grande perda de tecido sem redução proporcional do peso. O GLIM organiza o raciocínio em dois eixos: manifestação mensurável e mecanismo de redução de massa ou ingestão. Quando possível, procure também massa muscular baixa e ingestão/assimilação comprometida; inflamação pode coexistir com ambas. Não use albumina sérica como substituto isolado de massa muscular, nem transforme triagem positiva em diagnóstico. O plano deve tratar a causa modificável (por exemplo, barreira para comer), acompanhar medidas funcionais e reavaliar o aporte efetivamente recebido. Em inglês: â€œThe screening result identifies risk; it does not establish the diagnosis.â€','A patient has a positive nutrition screening result and an unreliable fluid-affected weight. What is the next best step?','Assess phenotype and aetiology using reliable evidence.','Assign severe malnutrition from screening alone.','Diagnosis requires evidence beyond screening.','Screening identifies risk, not severity.'],
 d06:['Cronicidade e interpretação de medidas','Em uma avaliação, a creatinina depende de produção muscular, distribuição e eliminação; eGFR é uma estimativa, não uma medição direta. Compare medidas anteriores, tendência clínica, ACR e fatores que alteram a estimativa. A mesma eGFR pode representar lesão aguda ou doença crônica; pressão arterial, medicamentos e volume também mudam a decisão. Separe concentração sérica de carga ingerida: hipercalemia não prova que fruta foi a causa, pois excreção renal, redistribuição e fármacos influenciam o valor. Em caso de anormalidade potencialmente urgente, comunique a equipe; não espere a consulta nutricional para resolver um risco imediato.','eGFR is 48 on a single test with no prior results. What can be established?','It falls in G3a range; chronicity still needs investigation.','It proves chronic kidney disease of at least three months.','The category and duration are separate findings.','One result cannot establish persistence.'],
 d10:['Distinguir risco, alteração laboratorial e síndrome','O aumento da oferta de carboidrato eleva o estímulo insulínico, o qual desloca eletrólitos para o meio intracelular; fosfato também é utilizado em processos de fosforilação e produção energética. A hipótese clínica depende da sequência temporal e de diagnósticos alternativos, como perdas pela via digestiva, diuréticos ou redistribuição por outras causas. O consenso AuSPEN de 2025 não equivale a uma receita de oferta universal: a equipe deve avaliar risco, suplementação, exames seriados e sintomas, com vigilância adequada. Deterioração clínica ou alterações importantes merecem comunicação médica imediata, mesmo se os critérios diagnósticos ainda não foram estabelecidos.','A patient with recent poor intake develops a substantial electrolyte fall after nutrition starts. What is the best response?','Escalate promptly, assess competing causes and follow the monitored local protocol.','Wait for every formal diagnostic criterion before escalating.','Clinical deterioration takes priority over assigning a label.','Diagnostic uncertainty is not a reason to postpone safety action.'],
 d54:['Diagnóstico versus metas de seguimento','A resistência à insulina cresce com mecanismos hormonais placentários. O resultado de um teste de sobrecarga padronizada não é diretamente comparável ao valor após uma refeição domiciliar, porque estímulo, amostra e tempo são diferentes. Use os critérios ADIPS 2025 indicados no capítulo para a classificação, verificando a adoção local; resultados em faixa de diabetes manifesto levam a avaliação específica. Uma pessoa já diagnosticada necessita plano colaborativo, monitoramento indicado pela equipe e seguimento pós-parto; não se usa o corte diagnóstico como meta glicêmica de automonitoramento.','Why should a diagnostic OGTT threshold not be directly used as a home glucose target?','The test and home measurements answer different clinical questions.','The home target is always identical to the diagnostic threshold.','A diagnostic load is not the same condition as a routine meal.','Different measurement contexts and purposes require appropriate thresholds.'],
 a08:['O histórico térmico como cadeia de evidência','No controle térmico, um termômetro mostra a temperatura no instante e ponto da medição, não todo o histórico. Recipientes profundos podem manter regiões quentes mesmo quando a superfície parece resfriada; valide o processo e registre horários, temperaturas e ações corretivas. Diferencie resfriamento após cocção de alimento previamente frio que permanece fora de controle. A regra de duas/quatro horas considera exposição acumulada na faixa pertinente, e o resfriamento possui etapas próprias. Se não houver evidência suficiente para liberar um lote, isole-o e acione a supervisão conforme procedimento, em vez de presumir segurança pela aparência.','A cooked batch is at 21 °C after 2 hours and 5 °C 4 hours later. Which conclusion fits the standard cooling sequence?','The recorded stages meet the standard time-temperature targets.','It fails because the total cooling time must never exceed 4 hours.','The standard cooling sequence has two distinct stages.','The 2/4-hour exposure rule is not the cooling rule.'],
 a04:['Supervisão ética e desenho da avaliação','Uma comparação antes/depois de intervenção não identifica causa por si só: mudanças na clientela, sazonalidade e mensuração podem competir com a explicação. Especifique numerador, população elegível e perdas de seguimento; documente mudança de procedimento da coleta. QA pode apoiar decisão local sem produzir conhecimento generalizável, mas nenhum desses rótulos remove a responsabilidade de minimizar riscos e respeitar privacidade. Ao planejar nova coleta sensível ou compartilhamento externo, consulte a governança e determine a supervisão exigida antes de realizar o projeto. O NHMRC mantém sua orientação de QA em revisão; a versão de referência e o procedimento da instituição devem ser confirmados.','A service improvement project will collect identifiable sensitive information not normally collected. What is the best next step?','Seek the appropriate governance and ethical review pathway before collection.','Proceed solely because it is described as quality assurance.','Risk and oversight requirements depend on the activity, not just its name.','A QA label does not erase privacy or ethical obligations.'],
 c08:['Percurso do encaminhamento e transição MBS','O sistema australiano exige distinguir credencial profissional, elegibilidade da pessoa, validade do encaminhamento e regras de faturamento. Uma consulta clinicamente indicada não implica pagamento pelo Medicare. Desde julho de 2025, houve transição para GP Chronic Condition Management Plans; planos anteriores podem estar sujeitos a arranjos transitórios, por isso confirme a regra vigente e a documentação na data do atendimento. Antes de prometer valor ou cobertura, verifique a elegibilidade, item aplicável e honorário com a recepção/GP. Documente a informação e explique eventual custo em linguagem simples.','A patient assumes a GP referral guarantees a free dietetic visit. What should the dietitian do?','Clarify eligibility, referral validity and possible fees before promising coverage.','Guarantee bulk billing based only on the referral.','The referral alone does not establish financial entitlement.','A promise without verification creates financial misinformation.'],
 d69:['Fenótipo, preferências e cuidado longitudinal','Na PCOS, hiperandrogenismo e disfunção ovulatória podem coexistir com diferentes perfis metabólicos. Relações entre insulina e produção de andrógenos ajudam a explicar parte dos mecanismos, mas não diagnosticam PCOS isoladamente. Investigue prioridades como ciclo, fertilidade, bem-estar, saúde metabólica e histórico de alimentação; evite atribuir todos os sintomas ao peso. A intervenção deve ser construída com a pessoa e compatível com recursos, cultura e segurança. A diretriz internacional de 2023 não sustenta uma composição alimentar única superior para todos os desfechos. Combine indicadores clínicos e centrados na pessoa; encaminhe aspectos diagnósticos e medicamentosos à equipe competente.','A client with PCOS asks whether only one dietary composition can work. What is the best answer?','Explain that the strategy should be individualised to goals, evidence and feasibility.','Present one composition as universally superior regardless of preferences.','Guidance supports individualized lifestyle care rather than a universal diet.','A universal claim ignores heterogeneity and evidence limits.'],
 a03:['Cultural safety: parceria e responsabilidade','Segurança cultural não é demonstrada apenas pela intenção de um profissional. Identifique quem tem poder de definir necessidades, indicadores e interpretação; consulte a comunidade com respeito aos processos locais e à sua governança. Um dado de baixa adesão pode refletir horário inadequado, barreiras de transporte, experiências de discriminação ou desenho imposto pelo serviço. Para a candidatura DSR, existe requisito formal de formação e avaliação de cultural awareness; a leitura deste capítulo não o substitui. Use o aprendizado para perguntar de modo respeitoso, oferecer intérprete quando apropriado e adaptar a comunicação sem presumir preferências individuais.','A community program has low attendance. What is the most defensible first interpretation?','Explore barriers and priorities with community partners before attributing causes.','Assume lack of interest is the explanation.','Attendance measures use, not the mechanism behind it.','The alternative asserts a cause without evidence or community input.'],
 i05:['Do band 7 para o band 8: revisão por critério','No Writing Task 1, selecione tendências, contrastes e valores que os sustentem. Erros de unidade, comparação ou dados inventados comprometem o cumprimento da tarefa, mesmo com gramática sofisticada. Para avançar, compare uma primeira redação com uma versão corrigida: verifique o overview, relações entre séries, precisão lexical e estrutura frasal. Na Task 2, verifique se a posição responde a todas as partes da pergunta e se exemplos realmente desenvolvem o argumento. Use os descritores oficiais para cada critério; o treino objetivo não gera nota oficial nem substitui a avaliação de texto.','Which change best improves a Task 1 response with accurate data but no overview?','Add a concise synthesis of the main trends and contrasts.','Replace common accurate words with rare synonyms only.','The overview addresses task achievement; vocabulary alone does not fix its absence.','Lexical complexity cannot replace the required synthesis.'],
 i11:['De resposta longa a fala controlada','Para migrar de 7 a 8, não basta aumentar a duração. Grave uma resposta espontânea e marque pausas de busca lexical, reparos, frases abandonadas e trechos que perdem clareza. Repita com o mesmo sentido e novas palavras; em seguida, use uma pergunta inédita para testar transferência. Avalie os quatro critérios separadamente. O sotaque não é um erro por si só; inteligibilidade e controle prosódico são relevantes. Uma transcrição apoia análise de vocabulário e gramática, mas não captura toda a fluência, pronúncia e ritmo. Procure feedback de um falante qualificado ou professor.','A transcript shows accurate grammar. Can it establish an IELTS Speaking band?','No; fluency and pronunciation require evidence from actual speech.','Yes; grammar alone determines the overall Speaking score.','Four equally weighted criteria are assessed in the official test.','A written record omits important features of actual speech.']
};
const moreOptions61={
 d03:[['Use serum albumin to grade severity without further assessment.','Albumin varies with inflammation and other factors; it is not a stand-alone GLIM severity measure.'],['Exclude malnutrition because measured weight has not fallen.','Fluid shifts may conceal tissue loss.']],
 d06:[['Classify the patient as G3b because eGFR is below 60.','G3b is 30–44, not 45–59.'],['Interpret eGFR alone as establishing cause and albuminuria.','Cause and albuminuria require separate evidence.']],
 d10:[['Attribute the fall to dietary intake alone and omit other causes.','Other mechanisms may produce a similar laboratory pattern.'],['Continue without reassessment because feeding has already begun.','The temporal association and clinical risk warrant reassessment.']],
 d54:[['Use the fasting diagnostic threshold as the only post-meal target.','The timing and test condition differ.'],['Interpret the OGTT as a direct measure of usual daily intake.','An oral glucose load is a controlled diagnostic stimulus.']],
 a08:[['Only the final temperature matters; no intermediate record is necessary.','Both stages matter for documenting the standard process.'],['The batch must cool to 5 °C within the first two hours.','The first stage instead targets 21 °C.']],
 a04:[['Collect data first and decide on oversight when reporting.','The risk and authority to collect information must be addressed before collection.'],['Treat staff approval as consent from all affected clients.','Organisational permission is not automatically participant consent.']],
 c08:[['Quote a rebate without checking the current item.','Funding eligibility and the applicable item need to be verified.'],['Assume the referral is invalid because it predates the new plan.','Transition rules may preserve some previous referrals or arrangements.']],
 d69:[['Select a diet solely from serum insulin independent of the person’s goals.','One biomarker does not establish the most appropriate plan.'],['Defer all nutrition support until the person reaches a particular body weight.','Support can be appropriate across weight categories; avoid conditional care.']],
 a03:[['Redesign the program without consulting participants because attendance is low.','This can perpetuate the very barriers affecting attendance.'],['Treat attendance as proof of improved nutritional outcomes.','Attendance is a process indicator, not a clinical or population outcome.']],
 i05:[['Add every individual data point to the introduction.','An introduction is distinct from a meaningful overview; selecting key trends matters.'],['Add a personal explanation for why the trend occurred.','Do not invent causes that are not shown in the task.']],
 i11:[['Convert grammar accuracy directly into a band 8 score.','Grammar is only one assessment criterion.'],['Assess pronunciation from the printed words without audio.','Printed words cannot establish intelligibility, stress or rhythm.']]
};
function applyAcademic61(){
 for(const [id,a] of Object.entries(notes61)){
  const book=DIRL_TEXTBOOKS[id], g=guide24[id], n=book.sections.length;
  // New treatment before the existing transfer section, without replacing its title.
  book.sections.push(['Double check · '+a[0],a[1].replace(/â€œ/g,'“').replace(/â€/g,'”')]);
  if(g.level===1)g.core.push(n+1);
  // IDs remain stable; new questions receive original, individual rationales.
  const q={id:'audit61-'+id,concept:id,m:id,q:a[2],options:[[a[3],a[5]],[a[4],a[6]],...moreOptions61[id]],audit61:true,revised:true};
  q.review6=q.options.map(([_,why],j)=>[j?'specific':'base',why]);
  MM[id].questions.push(q);Q.push(q);QQ[q.id]=q;
  const ev=evidence61.find(x=>x[0]===id);
  if(ev&&!book.sources.some(x=>x[1].split('#')[0]===ev[2].split('#')[0]))book.sources.push([ev[1],ev[2]]);
 }
}
function fullPaper61(){
 // Mixed original paper: 40 stand-alone, 40 case-based, 40 extended matching.
 // Didactic composition, not the official confidential distribution.
 const seen=new Set();
 const key=q=>q.m+'|'+family26(q);
 const pick=(qs,n)=>{const out=[];for(const q of shuffle(qs)){if(seen.has(key(q)))continue;seen.add(key(q));out.push(q);if(out.length===n)break}return out};
 const grouped=[];
 for(const [g,n] of [['C',4],['F',3],['P',3]]){
  const groups=shuffle([...new Set(Q.filter(q=>q.match?.startsWith(g)).map(q=>q.match))]).slice(0,n);
  for(const x of groups){const items=Q.filter(q=>q.match===x);grouped.push(items);for(const q of items)seen.add(key(q));}
 }
 const pool=Q.filter(q=>!q.match&&!q.audio&&!q.m.startsWith('i'));
 function lane(q){
  if(q.m.startsWith('a'))return ['a02','a05','a08','a09','a12','a13','a14','a15','a16','a17'].includes(q.m)?'F':'P';
  return 'C';
 }
 const portions=[['C',22],['F',9],['P',9]];
 const independent=[],cases=[];
 for(const [g,n] of portions){
  independent.push(...pick(pool.filter(q=>!q.stim&&lane(q)===g),n));
  cases.push(...pick(pool.filter(q=>q.stim&&lane(q)===g),n));
 }
 for(const [list,test] of [[independent,q=>!q.stim],[cases,q=>!!q.stim]])if(list.length<40)list.push(...pick(pool.filter(test),40-list.length));
 return [...shuffle(independent),...shuffle(cases),...shuffle(grouped).flat()];
}
function pacingCard61(){
 const last=Array.isArray(S.pacing61)?S.pacing61.at(-1):null;
 return p('<h2>Treino anterior · protocolo de tempo V6.x</h2><p>O novo simulado reservado está na Fase 7.</p>'+b('Avaliações V7','seven:hub','primary block')+'<p><b>Primeira vez:</b> observe o tempo total, sem consultar. <b>Segunda vez:</b> analise o ritmo questão por questão. O cronômetro de cada item funciona nos bastidores nas duas tentativas: só o relógio geral fica visível. Veja os tempos individuais, erros e lentidão no relatório final.</p><p>120 questões / 150 minutos. Use uma nova seleção para testar transferência, não apenas memorização. Meta média de 75 segundos, não um limite por questão. Sem consulta, como no MCQ oficial.</p>'+b('1ª tentativa · cronômetro geral','six:pace:1','primary block')+b('2ª tentativa · análise individual oculta','six:pace:2','block')+(last?'<p>Último treino: '+e(last.date)+' · '+Number(last.answered)+'/'+Number(last.total)+' respondidas · '+fmt61(last.elapsed)+' no total.</p>'+b('Histórico de tempos','six:history61','block'):'')+'<p><small>Composição didática: 40 independentes, 40 baseadas em casos, 40 de associação. A distribuição real não é publicada. O teste é autoral, não uma prova oficial.</small></p>');
}
function history61(){
 const runs=Array.isArray(S.pacing61)?S.pacing61:[];
 page25('<h1>Histórico de simulados · tempo oculto</h1>'+p('Os últimos 12 simulados completos ou encerrados ficam salvos neste navegador. Exporte o progresso para backup.')+runs.slice().reverse().map(r=>p('<h3>'+e(r.date)+' · tentativa '+Number(r.mode)+'</h3><p>'+fmt61(r.elapsed)+' · '+Number(r.correct)+'/'+Number(r.total)+' acertos · '+Number(r.answered)+' respondidas</p><details><summary>Tempos por questão</summary>'+r.items.map(y=>'<p>'+Number(y.index)+'. '+fmt61(y.seconds)+' · '+(y.correct?'correta':'incorreta')+' · '+e(QQ[y.id]?.q||y.id)+'</p>').join('')+'</details>')).join('')+b('Voltar aos simulados','six:home','block'));
}
function startPacing61(mode){
 const list=fullPaper61();
 if(list.length!==120){page25(p('Não foi possível montar um simulado completo. Não inicie uma prova incompleta.'));return;}
 start(list,'Mock',null,150);
 session.six='Dietetics 120 · '+(mode==='2'?'análise individual':'tempo geral');
 session.pace61={mode:mode==='2'?2:1,start:Date.now(),entryStart:Date.now(),items:[]};
}
const fmt61=sec=>{sec=Math.max(0,Math.round(Number(sec)||0));return Math.floor(sec/60)+'m '+String(sec%60).padStart(2,'0')+'s'};
function capture61(q,choice){
 const x=session?.pace61;if(!x)return;
 x.items.push({id:q.id,seconds:Math.max(0,(Math.min(Date.now(),session.end)-x.entryStart)/1000),correct:choice===0,index:session.i+1});
}
function next61(){if(session?.pace61)session.pace61.entryStart=Date.now();}
function savePacing61(s){
 const x=s.pace61,end=Math.min(Date.now(),s.end);
 const elapsed=Math.max(0,(end-x.start)/1000);
 const last=x.items.at(-1);if(s.chosen===null&&s.i<s.list.length)x.unansweredSeconds=Math.max(0,(end-x.entryStart)/1000);
 x.elapsed=elapsed;
 const row={date:dateKey(),mode:x.mode,elapsed,total:s.list.length,answered:x.items.length,correct:x.items.filter(y=>y.correct).length,items:x.items.map(y=>({...y,seconds:Math.round(y.seconds)}))};
 S.pacing61=[...(Array.isArray(S.pacing61)?S.pacing61:[]),row].slice(-12);
}
function timingReport61(s){
 const x=s.pace61;if(!x)return '';
 const a=x.items, avg=a.length?a.reduce((t,y)=>t+y.seconds,0)/a.length:0, slow=a.filter(y=>y.seconds>75);
 const previous=(S.pacing61||[]).slice(0,-1).filter(y=>y.mode===1).at(-1);
 const slowest=[...a].sort((m,n)=>n.seconds-m.seconds).slice(0,10);
 return p('<h2>Relatório de tempo oculto</h2><div class="grid">'+metric('Tempo total',fmt61(x.elapsed))+metric('Média por item',a.length?fmt61(avg):'—')+metric('Acima de 75 s',slow.length+'/'+a.length)+metric('Não respondidas',s.list.length-a.length)+'</div><p>Tempo individual = da apresentação da questão até confirmar a resposta. Tempo geral também inclui transições. Interrupções e troca de aba contam como tempo de prova.</p>'+(x.unansweredSeconds?'<p>Último item não respondido: '+fmt61(x.unansweredSeconds)+' acumulados sem resposta.</p>':'')+(previous&&x.mode===2?'<p>Comparação com a 1ª tentativa: '+fmt61(previous.elapsed)+' → '+fmt61(x.elapsed)+'; '+previous.correct+'/'+previous.total+' → '+a.filter(y=>y.correct).length+'/'+s.list.length+' acertos. As provas são diferentes: compare ritmo e tópicos, não uma equivalência oficial.</p>':'')+'<h3>10 questões mais demoradas</h3>'+slowest.map(y=>'<p><b>'+y.index+'. '+fmt61(y.seconds)+'</b> · '+(y.correct?'correta':'incorreta')+' · '+e(MM[QQ[y.id].m].title)+'</p>').join('')+'<details><summary>Todos os tempos individuais ('+a.length+')</summary>'+a.map(y=>'<div class="line"><b>'+y.index+'. '+fmt61(y.seconds)+' · '+(y.correct?'correta':'incorreta')+'</b><p>'+e(QQ[y.id].q)+'</p></div>').join('')+'</details><p><small>Não existe nota de aprovação prevista: a DA ajusta a nota de corte à dificuldade da versão oficial.</small></p>');
}
function auditCard61(){return p('<h2>Validação científica V6.2</h2><p>Rastreio de cada módulo, seções e questões; verificação focal de fontes externas e atualizações clínicas e regulatórias. Parecer humano independente ainda pendente.</p>'+b('Matriz de validação científica','six:science62','block'))+p('<h2>Double check V6.1 · 20/12/2026</h2><p>11 pontos críticos confrontados com fontes e 11 novos exercícios. Validação estrutural completa não equivale a revisão clínica independente de todos os capítulos. Prioridades pedagógicas não são frequências oficiais.</p>'+b('Abrir revisão de evidências','six:audit61','block')+b('Treinar oral por estação','six:oral61','block')+pacingCard61());}
function auditPage61(){
 const rows=rows26();
 page25('<h1>Auditoria ampliada · V6.1</h1>'+p('<h2>Escopo e limites</h2><p>'+rows.length+' módulos · '+rows.reduce((s,r)=>s+r.n,0)+' seções · '+Q.length+' questões. A estrutura e o histórico foram revisados. As fontes abaixo apoiam afirmações específicas, não são certificação da obra inteira.</p><p>O MCQ oficial tem 120 itens em 150 minutos, com três formatos. O oral tem três cenários separados. Os 55 critérios DA são mapeados, mas cobertura curricular não comprova competência individual.</p>'+link25(examSources.mc,'MCQ oficial')+' · '+link25(examSources.oral,'Oral oficial')+' · '+link25('https://dietitiansaustralia.org.au/working-dietetics/standards-and-scope/national-competency-standards-dietitians','Competências oficiais'))+
 p('<h2>Conferência de evidência</h2>'+evidence61.map(([id,name,url,claim])=>'<details class="line"><summary>'+e(id.toUpperCase()+' · '+name)+'</summary><p>'+e(claim)+'</p>'+link25(url,'Abrir fonte consultada')+b('Estudar capítulo','lesson:'+id,'block')+'</details>').join(''))+
 p('<h2>O que é indispensável?</h2><p>Priorize decisão segura, avaliação, intervenção, acompanhamento, prática australiana, gestão de serviços, saúde pública e comunicação. Bioquímica molecular e formulação avançada são aprofundamentos úteis; não presuma que especialidades estejam fora da prova. Use o mapa de prioridade como estratégia de tempo, não como exclusão. Não usamos relatos confidenciais nem inferimos percentuais de incidência.</p>')+
 pacingCard61()+b('Treinar oral por estação','six:oral61','block')+b('Auditoria completa anterior','audit26','block'));
}
const oralCases61=[
 ['Task 1 · Nutrition assessment',20,'A client referred for reduced intake after recent dental treatment reports dizziness, fatigue and a change in body weight. They live alone, have limited transport and are worried about cost.','Open the consultation, confirm consent and the client’s priorities. Gather dietary, medical, medication, weight timeline, functional and social information; identify immediate safety concerns and a defensible nutrition diagnosis. Do not provide the intervention during this station.','Evidence: open questions; severity/timeline; usual intake and barriers; information gaps; safety escalation if indicated; client-centred summary and nutrition diagnosis.'],
 ['Task 2 · Education and counselling',30,'A client with confirmed type 2 diabetes has been advised to improve meal structure. They work irregular shifts, skip meals and say previous advice was impossible to follow. Assessment information is available; they can return in one month.','Explore the client’s understanding, explain the relevant diet–disease relationship, negotiate a realistic change that fits work and preferences, check understanding and agree on a follow-up measure.','Evidence: empathy; accurate plain-language explanation; practical collaborative options; teach-back; measurable agreed goal; plan for review and referral as appropriate.'],
 ['Task 3 · Interprofessional practice',10,'A patient with documented texture-modified needs receives a meal that does not match the agreed order. A ward staff member says it is too late to replace the tray. You call the relevant colleague.','Introduce yourself and confirm the situation. State the safety issue, ask for a corrective action, negotiate an interim plan within scope and confirm responsibility and closed-loop follow-up.','Evidence: identification; concise facts; urgency; respectful advocacy; agreed action, responsible person and confirmation.']
];
function oral61(){
 page25('<h1>Oral · simulação por competência</h1>'+p('<p>Três situações autorais e independentes. Prepare-se com 30 min de antecedência; treine em inglês com parceiro ou gravação. Os tempos das tarefas são 20, 30 e 10 min, dentro de uma sessão oficial de 120 min com outras etapas. Para aprovação, é necessário demonstrar competência em todas as tarefas.</p>'+link25(examSources.oral,'Consultar formato oficial'))+oralCases61.map(([name,min,stem,task,rubric],i)=>p('<h2>'+e(name)+'</h2><p>'+min+' minutos · role-play</p><p lang="en-AU">'+e(stem)+'</p><p lang="en-AU">'+e(task)+'</p><details><summary>Critérios de revisão (abra depois de responder)</summary><p>'+e(rubric)+'</p></details>')).join('')+b('Mais consultas práticas e cronômetros existentes','tab:Oral Exam','block'));
}
