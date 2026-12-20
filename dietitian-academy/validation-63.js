// V6.3 individual evidence ledger; automated structural and mathematical checks
// do not certify clinical recommendations, distractor correctness or individual statements.
const ind63Num=s=>String(s).match(/-?\d+(?:\.\d+)?/g)?.map(Number)||[];
function ind63Calc(q){
 const n=ind63Num(q.q),[a,b,c,d]=n;
 let f=null,rule='';
 if(q.id.startsWith('round23-')){
  const k=+q.id.split('-')[1];
  const formulas=[
   [(a-b)/a*100,'(usual − current) / usual × 100'],
   [(b-a)/a*100,'(target − current) / current × 100'],
   [(a-b)/((c/100)**2),'dry kg / m²'],
   [a*(b-c),'rate × active hours'],
   [a*b,'delivered formula × energy density'],
   [a*b*c/1000,'protein density × rate × hours / 1000'],
   [a*b/100+c*d,'formula water + flushes'],
   [(a-d)*b*c,'planned less actual hours × rate × density'],
   [a/d-b-c,'protein / 6.25 − urinary − other losses'],
   [(a-b)/c,'delivered protein / dry mass'],
   [a*1000/(b*60*c),'glucose mg / delivery minutes / kg'],
   [a*b+c*d,'dextrose energy + amino acid energy'],
   [b*1000/a,'CO₂ mL/min / oxygen mL/min'],
   [(3.941*a+1.106*b)*1.44,'Weir equation, mL/min converted to L/min'],
   [(a-b)*c/1000,'(tidal − dead space) × respiratory rate / 1000'],
   [a-c-d,'Na − Cl − bicarbonate'],
   [a*b+c-d,'urine volume × ammonium + titratable acid − bicarbonate'],
   [a/b,'albumin / creatinine'],
   [a/b*100,'serum iron / binding capacity × 100'],
   [a*c*.75/b,'sodium per reference quantity × portion mass'],
   [a*b/1000/(c/100),'portions × cooked kg / yield fraction'],
   [a/(b-c),'ingredients cost / meals served'],
   [c*(d-b),'actual volume × price difference'],
   [c/(a-b)*100,'plate waste / served weight × 100'],
   [a/(a+c)*100,'TP / (TP+FN) × 100'],
   [a/(a+b)*100,'TP / (TP+FP) × 100'],
   [c/a*100,'attended / eligible × 100'],
   [c/b*100,'completed / started × 100']
  ];
  [f,rule]=formulas[k-1]||[];
 }else if(q.id==='d02-1'||q.id.startsWith('d02-calc-wt'))[f,rule]=[(a-b)/a*100,'(usual − current) / usual × 100'];
 else if(q.id==='d02-2'||q.id.startsWith('d02-calc-feed')||q.id.startsWith('d02-calc-pro'))[f,rule]=[a*b,'specified density or target × quantity'];
 else if(q.id.startsWith('d02-calc-label'))[f,rule]=[a*c/b,'label amount × portion / reference amount'];
 else if(q.id.startsWith('d02-calc-delivery'))[f,rule]=[b/a*100,'actual / planned × 100'];
 if(f===null){
  const other={
   'd03-case-1':[5/70*100,'(70 − 65) / 70 × 100, from vignette'],
   'd10-deep-1':[a*b,'delivered volume × density'],
   'a01-1':[a*c/b,'label amount × portion / reference'],
   'd13-2':[a*4+b*4+c*9,'carbohydrate × 4 + protein × 4 + fat × 9'],
   'd21-1':[a-b,'absolute difference in percentage points'],
   'a05-2':[a*b/100,'purchase mass × edible yield'],
   'a08-10':[a+b+c,'sum exposure minutes'],
   'a09-12':[b*1000/a,'yield in grams / portion'],
   'd27-b3':[a-b,'total cholesterol − HDL-C'],
   'd28-b1':[a/b,'protein / nitrogen conversion factor'],
   'd29-b1':[a-b+c,'filtration − reabsorption + secretion'],
   'd36-b1':[(a+b-c)/(d/60),'weight loss + fluid intake − urine / hours'],
   'd38-b3':[a*c/b,'calcium density × volume'],
   'd40-b1':[a*b/1000,'heart rate × stroke volume / 1000'],
   'd42-b1':[a*c/b,'carbohydrate density × portion'],
   'd43-b1':[a*b*c,'energy density × rate × hours'],
   'd43-b2':[a*c/b,'protein density × delivered volume'],
   'd46-b1':[a-b,'absolute risk difference'],
   'a11-b1':[a/b*100,'attended / eligible × 100'],
   'd47-b2':[a+b+c,'total supplemental B6'],
   'd51-b2':[b/a*100,'delivered / prescribed × 100'],
   'd52-b1':[b/Math.sqrt(c),'SD / sqrt(n)'],
   'd58-b1':[a*b/(1+b),'Vmax × S / (Km+S)'],
   'a14-b2':[a*b,'concentration × daily mass'],
   'a15-b1':[a*c/b,'sodium density × portion'],
   'd60-b1':[(a-b)/a*100,'weight loss / usual weight × 100'],
   'd64-b1':[1600/1000*2.54,'mg sodium to g × molecular ratio'],
   'd70-b1':[b/a,'volume / mass'],
   'd72-b1':[a*b,'stated target × mass'],
   'd73-b1':[180*3.4+80*4+400,'dextrose + amino acid + lipid energy'],
   'i05-1':[b-a,'new minus old rate, percentage points']
  };
  if(other[q.id])[f,rule]=other[q.id]
 }
 if(f===null||f===undefined)return null;
 const key=q.options[0][0].match(/^-?\d+(?:\.\d+)?/);
 if(!key||!Number.isFinite(f))return {pass:false,rule,value:f,expected:key?.[0]};
 const eps=0.5*10**(-(key[0].split('.')[1]||'').length)+1e-8;
 return {pass:Math.abs(Number(key[0])-f)<=eps,rule,value:f,expected:key[0]};
}
function ind63Units(text){
 // Preserve decimals and abbreviations as far as practical; these are review units rather than proven atomic claims.
 return String(text).split(/\n\s*\n|(?<=[.!?])\s+(?=[A-ZÁÀÉÊÍÓÔÚÇ]|[“"])/u).map(t=>t.trim()).filter(Boolean);
}
function ind63Question(q){
 const clean=s=>String(s||'').trim().toLocaleLowerCase().replace(/\s+/g,' ');
 const distinct=new Set(q.options.map(o=>clean(o[0]))).size===q.options.length;
 const correct=q.options[0],calc=ind63Calc(q);
 const checks={stem:Boolean(q.q?.trim()),module:Boolean(MM[q.m]),optionCount:q.options.length>=3&&q.options.length<=5,distinct,allOptions:q.options.every(o=>Boolean(o[0]?.trim())),rationale:Boolean(correct?.[1]?.trim())};
 return {id:q.id,ok:Object.values(checks).every(Boolean),checks,calc,flags:sci62flags([q.stim,q.q,...q.options.flat()].join(' ')),evidence:ind63Evidence[q.id]||null,sourceStatus:'Validação semântica e confronto da justificativa ainda pendentes'};
}
function ind63Report(){
 const questions=Q.map(ind63Question),sections=Object.entries(DIRL_TEXTBOOKS).flatMap(([id,book])=>book.sections.map(([title,t],i)=>({id,i,title,units:ind63Units(t).map((text,j)=>({j,text,flags:sci62flags(text)}))})));
 const calcs=questions.filter(q=>q.calc);
 return {questions,sections,units:sections.reduce((s,r)=>s+r.units.length,0),calcs,pass:calcs.filter(q=>q.calc.pass).length,issues:questions.filter(q=>!q.ok||q.calc&&!q.calc.pass)};
}
function ind63Page(){
 const r=ind63Report();
 page25('<h1>Validação individual · V6.3</h1>'+p('<h2>Auditoria rastreável</h2><div class="grid">'+metric('Seções',r.sections.length)+metric('Unidades de revisão',r.units)+metric('Questões verificadas estruturalmente',r.questions.length)+metric('Cálculos recalculados',r.pass+'/'+r.calcs.length)+metric('Gabaritos com confronto de fonte',r.questions.filter(q=>q.evidence).length)+'</div><p>120 módulos têm confronto focal externo documentado. Cada questão passou por verificação de estrutura: enunciado, módulo, número de alternativas, alternativas distintas, preenchimento e justificativa. '+r.issues.length+' alerta(s) estrutural(is) ou de cálculo. Isso não estabelece a validade científica de cada resposta.</p><p>O texto foi dividido em unidades rastreáveis; as proposições ainda precisam de revisão semântica individual com fonte e população. A segmentação automática não equivale a uma afirmação atômica. O gabarito quantitativo foi recalculado para as 28 famílias de variações, exercícios de cálculo d02 e outros itens explicitamente selecionados. Os gabaritos confrontados com fonte estão identificados separadamente; a validação integral dos distratores ainda está pendente.</p>')+
 p('<h2>Ficha individual de cada capítulo</h2>'+rows26().map(x=>'<div class="line"><b>'+e(x.id.toUpperCase()+' · '+x.title)+'</b><p>'+r.sections.filter(s=>s.id===x.id).reduce((n,s)=>n+s.units.length,0)+' unidades · '+r.questions.filter(q=>QQ[q.id].m===x.id).length+' questões</p>'+b('Ver afirmações e questões','six:ind63chapter:'+x.id,'block')+'</div>').join(''))+b('Matriz focal e referências','six:science62','block'))
}
function ind63Chapter(id){
 const book=DIRL_TEXTBOOKS[id],r=ind63Report(),anchor=sci62anchors[id];
 const sections=r.sections.filter(s=>s.id===id).map(s=>{
  const units=s.units.map(u=>'<div class="line"><b>'+e(id+'-'+(s.i+1)+'.'+(u.j+1))+'</b><p>'+e(u.text)+'</p><small>'+e(u.flags.join(' · ')||'Sem sinalizador automático')+' · validação semântica pendente</small></div>').join('');
  return '<details class="line"><summary>'+e(s.title)+' · '+s.units.length+' unidades</summary>'+units+'</details>'
 }).join('');
 const questions=r.questions.filter(x=>QQ[x.id].m===id).map(x=>{
  const q=QQ[x.id],calc=x.calc;
  const details=q.options.slice(1).map(o=>'<p>Distrator: '+e(o[0])+' — '+e(o[1]||'justificativa não registrada')+'</p>').join('');
  const source=x.evidence?'<div class="note"><b>Confronto externo do gabarito:</b> '+e(x.evidence[1])+' · '+link25(ind63EvidenceURL(q.id),'Fonte consultada')+'</div>':'';
  const math=calc?'<p>Recomputação: '+e(calc.rule)+' → '+e(Number(calc.value.toFixed(8)))+'; chave '+e(calc.expected)+'</p>':'';
  return '<details class="line"><summary>'+e(q.id+' · '+(x.ok?'Estrutura OK':'Revisar estrutura')+(calc?' · '+(calc.pass?'Recalculado':'Divergência'):''))+'</summary><p>'+e(q.stim||'')+'</p><p>'+e(q.q)+'</p><p><b>Gabarito registrado:</b> '+e(q.options[0][0])+'</p><p>'+e(q.options[0][1])+'</p>'+details+math+source+'<small>Conferência científica da justificativa e dos distratores pendente.</small></details>'
 }).join('');
 page25('<h1>'+e(id.toUpperCase()+' · '+book.title)+'</h1>'+p('<h2>Conferência focal</h2><p>'+e(anchor[2])+'</p>'+link25(sci62url(id,anchor[1]),'Fonte externa')+'<p>O restante do capítulo requer correspondência individual das proposições com a evidência. Não há assinatura humana independente.</p>')+
 p('<h2>Unidades textuais</h2>'+sections)+p('<h2>Banco de questões</h2>'+questions)+p('<h2>Referências disponíveis para a conferência</h2>'+book.sources.map(([t,u])=>'<p>'+link25(u,t)+'</p>').join(''))+b('Voltar à revisão individual','six:ind63','block')+b('Estudar capítulo','lesson:'+id,'block'))
}
// Exact question-level evidence reconciliation. This confirms the keyed proposition only;
// it does not imply all distractors or clinical context are independently certified.
const ind63Evidence={
 'd07-1':['d07','The diagnostic pathway should be coordinated before gluten restriction; the source explicitly addresses testing while eating gluten.'],
 'd07-case-2':['d07','Dietary gluten restriction can compromise test interpretation; the keyed explanation is aligned with the diagnostic advice.'],
 'em-C06-1':['d07','Maintaining gluten exposure until the coordinated testing pathway is completed protects diagnostic interpretation.'],
 'd10-1':['d10','AuSPEN explicitly conditions initiation on risk assessment with close clinical/electrolyte monitoring; the key does not prescribe a universal rate.'],
 'd43-b5':['d10','AuSPEN 2025 distinguishes monitored initiation and risk assessment, supporting the selected option.'],
 'd11-2':['d11','The IDDSI framework provides common terminology for food texture and liquid thickness.'],
 'd12-1':['d12','NICE calls for assessment and coordinated treatment, rejecting a single-measure approach. The keyed option does not assign a diagnosis.'],
 'd25-10':['d25','Healthdirect identifies reliable vitamin B12 sources and supplementation in plant-based nutrition, supporting verification of adequacy.'],
 'd33-b5':['d33','WHO recognizes that inflammation changes ferritin interpretation; a normal or elevated value is not sufficient reassurance.'],
 'd49-b2':['d49','Monash specifies structured reintroduction following restriction and individual personalization.'],
 'transfer6-d49':['d49','The reintroduction phase aims to identify tolerance patterns rather than continuing universal restriction.'],
 'd50-b1':['d50','The cited consensus framework identifies low strength and low muscle mass as components of sarcopenia, not a synonym for malnutrition.'],
 'd54-b1':['d54','ADIPS 2025: given fasting 5.2, one hour 10.8 and two hours 8.4, the one-hour value crosses 10.6 mmol/L. No overt diabetes threshold is present in the specified values.'],
 'd54-b3':['d54','The diagnostic thresholds apply to standardized OGTT samples, not capillary monitoring targets after usual meals.'],
 'audit61-d54':['d54','The OGTT diagnostic context is separate from glycemic monitoring.'],
 'd69-b1':['d69','The international guideline does not support one superior dietary composition for all outcomes; lifestyle care is individualized.'],
 'audit61-d69':['d69','The guideline explicitly rejects a universally superior dietary composition.'],
 'c09-deep-2':['a03','AIHW defines cultural safety with reference to lived experience of recipients of care.'],
 'a08-11':['a08','Additional source: FSANZ cooling guidance specifies 60→21 °C in two hours and 21→5 °C in four hours.','cool'],
 'a08-13':['a08','The FSANZ cumulative time rule requires disposal after four hours; 4h15 is beyond the limit.'],
 'a15-b4':['a17','FSANZ directly distinguishes use-by safety from best-before quality.'],
 'a16-b1':['a16','The first cooling stage exceeds its own two-hour limit; a short second phase does not compensate.','cool'],
 'a16-b3':['a16','HACCP validation establishes that the control can achieve its purpose; monitoring measures operation.'],
 'em-F07-1':['a16','Establishing the adequacy of a control before implementation is validation, not routine monitoring.'],
 'd04-2':['d04','The ADA source recommends reevaluation after recurrent clinically significant lows. The key calls for coordinated follow-up rather than unsupervised medication adjustment.'],
 'd47-b5':['d47','TGA recognizes possible neuropathy caused by B6 supplements; prior bariatric surgery creates additional differential considerations. The key calls for assessment rather than assuming a single cause.'],
 'd22-1':['d22','TGA highlights difficulty assessing cumulative B6 exposure across multiple supplements. Reconciliation is coherent with the safety alert.'],
 'd24-11':['d24','The RCH slow weight gain guidance relies on serial growth measures; a single unexpected reading should be checked and compared.'],
 'd42-b1':['d42','NDSS carbohydrate counting provides the basis for estimating carbohydrate in portions; the keyed calculation independently follows 45 × 80/100.'],
 'i01-1':['i01','The singular head noun number determines has, not the plural noun referrals.'],
 'i02-1':['i02','Evidence in this sense is uncountable; substantial evidence is a natural phrase.']
};
function ind63EvidenceURL(qid){
 const [id,,key]=ind63Evidence[qid]||[];
 if(!id)return '';
 return key?sci62url(id,key):sci62url(id,sci62anchors[id][1])
}
