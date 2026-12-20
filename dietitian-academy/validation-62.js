// V6.2 • External evidence cross-check and transparent review ledger.
// A focal claim cross-check is not independent human review of a module.
const sci62sources={
 adg:'https://www.nhmrc.gov.au/health-advice/nutrition/australian-dietary-guidelines-review/communication-and-consultation',
 b6:'https://www.tga.gov.au/news/safety-updates/medicines-containing-vitamin-b6-pyridoxine-pyridoxal-or-pyridoxamine',
 peal:'https://www.foodstandards.gov.au/consumer/labelling/allergen-labelling',
 cool:'https://www.foodstandards.gov.au/business/food-safety/cooling-and-reheating-food',
 aki:'https://kdigo.org/guidelines/acute-kidney-injury/',
 gdm:'https://www.mja.com.au/journal/2025/223/3/australasian-diabetes-pregnancy-society-adips-2025-consensus-recommendations',
 two:'https://www.foodstandards.gov.au/business/food-safety/2-hour-4-hour-rule',
 nrvs:'https://www.eatforhealth.gov.au/nutrient-reference-values/about-nutrient-reference-values',
 glim:'https://pmc.ncbi.nlm.nih.gov/articles/PMC12053077/',
 ck:'https://kdigo.org/wp-content/uploads/2024/03/KDIGO-2024-CKD-Guideline.pdf',
 cancer:'https://www.espen.org/files/ESPEN-Guidelines/ESPEN-practical-guideline-clinical-nutrition-in-cancer.pdf',
 iu:'https://espen.org/files/ESPEN-Guidelines/ESPEN_practical_and_partially_revised_guideline_Clinical_nutrition_in_the_intensive_care_unit.pdf',
 whoiron:'https://www.who.int/publications/i/item/9789240000124',
 ieltsR:'https://ielts.org/take-a-test/test-types/ielts-academic-test/ielts-academic-format-reading',
 ieltsL:'https://ielts.org/take-a-test/test-types/ielts-academic-test/ielts-academic-format-listening',
 ieltsS:'https://ielts.org/take-a-test/test-types/ielts-academic-test/ielts-academic-format-speaking',
 ieltsW:'https://ielts.org/take-a-test/your-results/ielts-scoring-in-detail',
 reds:'https://bjsm.bmj.com/content/57/17/1073',
 fao:'https://www.fao.org/good-hygiene-practices-haccp-toolbox/haccp/step-8/en',
};
const sci62update=[
 ['a01',0,'NHMRC: as diretrizes australianas de 2013 continuam sendo a referência final publicada; a minuta revisada está em consulta de 3/12/2026 a 18/02/2027. Não ensinar propostas como recomendações finais.','adg'],
 ['a02',1,'O período de escoamento de embalagens anteriores às regras PEAL encerrou-se em 25/02/2026. Para os rótulos abrangidos, conferir nomes prescritos, destaque em negrito e declaração resumida; observar as exceções específicas do Code.','peal'],
 ['a08',2,'FSANZ: para resfriamento de alimento cozido potencialmente perigoso, 60→21 °C em até duas horas e 21→5 °C em até quatro horas. Não confundir com a regra cumulativa 2/4 para exposição fora de controle térmico.','cool'],
 ['a11',0,'Na data desta revisão (20/12/2026), a revisão das Australian Dietary Guidelines está em consulta pública. Use o documento final de 2013 como referência vigente e sinalize a minuta como proposta.','adg'],
 ['a15',1,'A transição PEAL para alimentos embalados e rotulados antes de 25/02/2024 terminou em 25/02/2026. Não presumir dispensa de rotulagem; conferir os requisitos e exceções aplicáveis.','peal'],
 ['a16',0,'A regra de tempo cumulativo fora de refrigeração e o resfriamento pós-cocção são controles diferentes; para este último, a referência FSANZ é 60→21 °C em até 2 h, depois 21→5 °C em até 4 h.','cool'],
 ['d22',0,'Atualização TGA (7/04/2026): a mudança de classificação de preparações orais de B6 acima de 50 até 200 mg/dia entra em vigor em 1/06/2027 (Pharmacist Only); acima de 200 mg/dia permanece sob prescrição. Risco de neuropatia também existe abaixo de 50 mg/dia. Limites de venda não significam limites de segurança ou recomendação de dose.','b6'],
 ['d32',0,'A TGA alerta para neuropatia por vitamina B6 e para a exposição somada de múltiplos suplementos. Em 1/06/2027 entra em vigor a classificação Pharmacist Only para preparações orais acima de 50 até 200 mg/dia. Não antecipar a vigência nem tratar doses inferiores como necessariamente seguras.','b6'],
 ['d47',3,'Segurança clínica: a TGA alerta que a neuropatia associada a B6 não pode ser excluída abaixo de 50 mg/dia; verificar exposição total e sintomas. Classificação futura em 1/06/2027: >50–200 mg/dia em preparações orais, Pharmacist Only; >200 mg/dia, prescrição. Isso não é recomendação de consumo.','b6'],
 ['d53',0,'KDIGO informa que a atualização de AKI/AKD esteve em consulta pública e está em preparação para publicação. Não substituir a diretriz final de AKI de 2012 por uma minuta, nem confundir os novos critérios propostos com os vigentes.','aki'],
 ['d54',2,'Consenso ADIPS 2025: para GDM, OGTT 75 g com pelo menos um resultado que atinja o limiar de 5,3 (jejum), 10,6 (1 h) ou 9,0 (2 h) mmol/L, observando a categoria de diabetes manifesto e protocolo local. Não aplicar esses números como metas de controle capilar.','gdm']
];
// Externally checked focal anchors with source links. Numeric thresholds are contextual.
const sci62anchors={
 a01:['Vigência das diretrizes','adg','O texto revisado ainda é minuta em consulta, não uma diretriz final.'],
 a02:['PEAL','peal','A transição terminou em fevereiro de 2026.'],
 a04:['Ética de avaliação','@','Pesquisa e atividades de melhoria de qualidade devem avaliar riscos e necessidade de supervisão ética; o rótulo QA não basta.'],
 a05:['Melhoria de qualidade','@','O Model for Improvement usa objetivos, medidas, mudanças e ciclos PDSA.'],
 a06:['Insegurança alimentar','@','ABS estimou 13,2% dos domicílios australianos em insegurança alimentar em 2023; não equivale à prevalência individual.'],
 a08:['Tempo-temperatura','two','Somar o tempo acumulado entre 5 e 60 °C; não reiniciar o relógio após refrigeração.'],
 a11:['Versão normativa','adg','Separar a diretriz final de 2013 da minuta em consulta.'],
 a12:['Resfriamento','cool','Resfriamento em duas etapas tem limites próprios, diferentes da regra 2/4.'],
 a14:['Avaliação de exposição','@','Relaciona concentração da substância à quantidade de alimento consumida; risco não é inferido apenas pela presença.'],
 a15:['Rotulagem','peal','A tolerância transitória PEAL terminou em 25/02/2026.'],
 a16:['Validação HACCP','fao','Justificar cientificamente limites críticos não é o mesmo que verificar que o processo os cumpre.'],
 a17:['Prazo de validade','https://www.foodstandards.gov.au/consumer/labelling/dates','Use-by é uma questão de segurança; best-before caracteriza qualidade, com condições apropriadas.'],
 c02:['Intérprete','@','Queensland Health reconhece o direito de acesso a intérprete; não confiar automaticamente em familiares.'],
 c04:['Compreensão','@','Teach-back verifica se nossa explicação foi compreendida, não testa ou culpa o paciente.'],
 c09:['Direito a intérprete','@','Oferecer acesso a intérprete adequado ao atendimento, respeitando consentimento e privacidade.'],
 d03:['GLIM','glim','Diagnóstico GLIM requer ao menos um critério fenotípico e um etiológico, após rastreio.'],
 d06:['DRC','ck','A cronicidade deve ser demonstrada por pelo menos três meses; não classificar DRC com uma medida isolada sem contexto.'],
 d07:['Doença celíaca','@','A investigação deve ocorrer enquanto há exposição adequada a glúten, sob orientação clínica; não iniciar exclusão por conta própria antes da avaliação.'],
 d08:['Oncologia','cancer','25–30 kcal/kg/dia é estimativa inicial geral quando gasto não foi medido, não prescrição universal.'],
 d14:['Valores de referência','nrvs','EAR, RDI, AI e UL têm propósitos diferentes; UL não é meta de ingestão.'],
 d17:['Alergia IgE','@','História e testes de sensibilização orientam a avaliação; provocação oral, quando indicada, requer supervisão apropriada.'],
 d20:['Composição dos alimentos','@','A AFCD documenta origem dos valores; composição medida, calculada ou estimada não é intercambiável sem incerteza.'],
 d21:['Epidemiologia','@','Incidência e prevalência utilizam denominadores diferentes; risco não equivale a taxa de pessoa-tempo.'],
 d22:['Segurança B6','b6','TGA: neuropatia pode ocorrer abaixo de 50 mg/dia; alteração de classificação entra em vigor em 2027.'],
 d24:['Crescimento','@','A avaliação de ganho ponderal lento depende da trajetória e de medidas seriadas, não de um percentil isolado.'],
 d26:['Glicólise','@','Glicólise ocorre no citosol e gera piruvato, ATP e equivalentes redutores; não exige diretamente oxigênio.'],
 d32:['Farmacovigilância','b6','Reconciliação deve agregar múltiplas fontes de B6; limites regulatórios não são doses seguras.'],
 d33:['Ferritina','whoiron','Inflamação modifica interpretação da ferritina; os pontos de corte dependem da população e do contexto.'],
 d34:['Cirrose','https://www.espen.org/files/ESPEN-Guidelines/ESPEN-practical-guideline-clinical-nutrition-in-liver-disease.pdf','Evitar jejum prolongado e considerar refeição noturna na cirrose conforme avaliação.'],
 d36:['REDs','reds','Baixa disponibilidade energética problemática é contextual; não há um único limiar diagnóstico universal.'],
 d41:['DPOC','https://copdx.org.au/copd-x-plan/o-optimise-function/o6-non-pharmacological-interventions/o610-nutrition/','Nutrição e composição corporal fazem parte da avaliação multidisciplinar; peso isolado não caracteriza todos os déficits.'],
 d43:['UTI','iu','Atrasar o início da nutrição enteral quando choque não está controlado; reavaliar estabilidade e perfusão.'],
 d47:['B6','b6','A solubilidade em água não protege contra toxicidade, inclusive neuropatia por suplementação.'],
 d49:['Low FODMAP','@','A estratégia Monash tem restrição temporária, reintrodução e personalização; não é exclusão permanente generalizada.'],
 d52:['Síntese de evidência','@','Combinar estudos exige examinar comparabilidade, heterogeneidade e modelo; cálculo não substitui julgamento.'],
 d53:['Vigência AKI','aki','A atualização AKI/AKD permanece em preparação; distinguir rascunho e diretriz final.'],
 d54:['Diagnóstico GDM','gdm','ADIPS 2025 alterou os limiares de OGTT, distintos das metas de monitoramento.'],
 d58:['Enzimas','@','Enzimas diminuem energia de ativação e não alteram o equilíbrio termodinâmico da reação.'],
 d59:['MCM6/LCT','@','Variantes regulatórias em MCM6 podem modificar persistência da atividade da lactase via expressão de LCT.'],
 d61:['Absorção','@','Intestino delgado é o principal local de absorção de nutrientes; mecanismos diferem por molécula e segmento.'],
 d65:['Estado metabólico','@','Estado alimentado e jejum alteram fluxos de armazenamento, mobilização e oxidação, não são interruptores absolutos.'],
 d68:['Insuficiência pancreática exócrina','@','A avaliação de elastase fecal depende da consistência da amostra; testes e contexto orientam avaliação, não resposta empírica isolada.'],
 d71:['Atletas jovens','reds','REDs requer avaliação contextual, sem diagnóstico por um único ponto de corte de disponibilidade energética.'],
 d74:['Meta-análise','@','Heterogeneidade, modelo de síntese e intervalos de confiança precisam ser interpretados conjuntamente.'],
 i05:['Writing','ieltsW','Task Achievement, Coherence and Cohesion, Lexical Resource e Grammatical Range and Accuracy compõem a avaliação de Task 1.'],
 i06:['Writing','ieltsW','Task 2 tem peso maior que Task 1 e usa Task Response, coesão, léxico e gramática.'],
 i07:['Reading','ieltsR','Not Given indica ausência de informação suficiente, não contradição.'],
 i08:['Reading','ieltsR','Matching headings exige ideia principal do trecho, e não correspondência de palavras isoladas.'],
 i09:['Listening','ieltsL','Seguir o limite de palavras e a informação final da gravação.'],
 i10:['Listening','ieltsL','A prova inclui compreensão de opiniões, atitudes e finalidade.'],
 i11:['Speaking','ieltsS','Part 2 inclui preparação e fala estendida a partir de um cartão de tarefa.'],
 i12:['Speaking','ieltsS','Part 3 explora questões gerais e abstratas relacionadas ao tema de Part 2.'],
 i13:['Colocação lexical','@','Colocações são combinações convencionais de palavras, não equivalência literal entre línguas.'],
 i15:['Reading','ieltsR','A instrução de limite de palavras varia e deve ser seguida item a item.'],
 i17:['Reading','ieltsR','A avaliação oficial distingue compreensão de detalhes, argumento, inferência e outras habilidades.']
};
Object.assign(sci62anchors,{
 d04:['Hipoglicemia · ADA 2026','https://diabetesjournals.org/care/article-pdf/49/Supplement_1/S132/848848/dc26s006.pdf#page=8','Nível 1: glicose abaixo de 3,9 e pelo menos 3,0 mmol/L; nível 2: abaixo de 3,0; nível 3: evento grave que exige assistência, independentemente do valor.'],
 d10:['Realimentação · AuSPEN 2025','https://static1.squarespace.com/static/5a963e1a1137a60b45455f0c/t/68366c5a6b553145a61b8c85/1748397150638/AuSPEN%2BConsensus%2Bstatements%2Bon%2Brefeeding%2Bsyndrome.pdf#page=12','A recomendação de início com pelo menos 50% dos requerimentos estimados é condicionada a monitoramento clínico e eletrolítico estreito e reposição necessária; não generalizar a todos os pacientes nem a pediatria.'],
 d11:['Classificação de textura','https://elht.nhs.uk/application/files/4315/4832/8442/IDDSI_Framework_-_Testing_Methods.pdf','O teste de fluxo classifica líquidos por comportamento de escoamento; a consistência deve corresponder ao nível determinado pela equipe clínica.'],
 d19:['Nutrição na DPOC','https://copdx.org.au/copd-x-plan/o-optimise-function/o6-non-pharmacological-interventions/o610-nutrition/','DPOC pode coexistir com desnutrição ou obesidade; massa livre de gordura reduzida não é identificada adequadamente só pelo peso.'],
 d69:['Diretriz internacional PCOS 2023','https://monash.edu/__data/assets/pdf_file/0003/3371133/PCOS-Guideline-Summary-2023.pdf#page=20','A evidência não sustenta superioridade de uma composição dietética específica para todos os desfechos em PCOS/PMOS.'],
 d73:['Nutrição parenteral domiciliar','https://espen.org/files/ESPEN-Guidelines/ESPEN_practical_guideline_Home_parenteral_nutrition.pdf#page=5','Treinamento individualizado em cuidado do cateter, bomba e reconhecimento de complicações integra o plano de HPN.']
});
const sci62focus={
 a03:'Cultural safety: avaliação pelo receptor do cuidado; representação e contexto local.',
 a07:'Governança: responsabilidades, incidentes, ações corretivas e política local.',
 a09:'Processo: rastrear substituições, identificação de bandeja e controle de alergênicos.',
 a10:'Rastreio: benefício, falso positivo, sobretratamento e seguimento.',
 a13:'Compras: segurança, perdas, rendimento, custo e indicadores de qualidade.',
 a18:'Economia da saúde: custos incrementais, perspectiva, oportunidade e equidade.',
 c01:'Consentimento: capacidade, autonomia, voluntariedade e documentação.',
 c03:'Entrevista motivacional: reflexões, autonomia, evitar confronto.',
 c05:'ISBAR: escalada, risco imediato, responsabilidade e confirmação.',
 c06:'Registros: distinguir relato, observação, interpretação e ação.',
 c07:'Vocabulário: confirmar significado em contexto e variação australiana.',
 c08:'Escopo: funções profissionais, encaminhamento e financiamento.',
 c10:'Decisão compartilhada: frequência absoluta, incerteza e preferências.',
 d01:'PES: diagnóstico nutricional não equivale a diagnóstico médico; vínculo etiologia–intervenção.',
 d02:'Cálculos: denominador, unidades, precisão, peso de referência, limites e arredondamento.',
 d04:'Diabetes: diferenciar diagnóstico, metas individualizadas, hipoglicemia e urgência.',
 d05:'Cardiovascular: distinguir substituição de nutrientes, padrão alimentar e desfechos clínicos.',
 d09:'Pediatria e maternidade: dose, fase de desenvolvimento e situação de risco.',
 d10:'Realimentação: população do consenso, risco versus diagnóstico, monitoramento, via e protocolo.',
 d11:'IDDSI: nível prescrito, testes da textura e avaliação da deglutição.',
 d12:'Transtornos alimentares: estabilidade, risco e cuidado sem estigma.',
 d13:'Energia: método de estimativa, peso utilizado, mudança de necessidades e medição.',
 d15:'Bioquímica: unidade, hidratação e interpretação em contexto de urgência.',
 d16:'Fígado/pâncreas: mecanismos, gravidade, etiologia e manejo dietético.',
 d18:'Feridas: diferenciar necessidade estimada, evidência e condições de cicatrização.',
 d19:'Respiratório/neurológico: deglutição, ventilação, força e coordenação.',
 d23:'Gestação/lactação: diferenciação entre NRV, suplementação e indicação médica.',
 d25:'Dietas vegetais: adequação, biodisponibilidade, B12 e planejamento por fase.',
 d27:'Lipídios: transporte, síntese e oxidação; associação não implica causalidade.',
 d28:'Proteína: turnover, balanço de nitrogênio, método e estado inflamatório.',
 d29:'Rim: eGFR, eletrólitos, acidose e efeito de estado não estacionário.',
 d30:'Endócrino: sinalização, feedback e efeitos dependentes do tecido.',
 d31:'Inflamação: mecanismo versus marcador e risco de atribuir causalidade.',
 d35:'DII/falência intestinal: atividade, anatomia, absorção e indicação de via.',
 d37:'Bariátrica: tipo de cirurgia, monitoramento de deficiências e sintomas urgentes.',
 d38:'Osso: cálcio total versus ionizado; vitamina D e eixo PTH.',
 d39:'Micronutrientes: deficiência, toxicidade, absorção e interações.',
 d40:'Insuficiência cardíaca: congestão, diurético, peso seco e indicação individual.',
 d42:'Diabetes tipo 1: carboidratos, padrão glicêmico, segurança e equipe de diabetes.',
 d44:'AVC: triagem de disfagia, equipe responsável e nível IDDSI.',
 d45:'Cachexia: inflamação e catabolismo; evitar redução à baixa ingestão.',
 d46:'Acurácia: sensibilidade/especificidade, prevalência, likelihood ratios e viés.',
 d48:'Obesidade: mecanismos, variabilidade, linguagem e avaliação individual.',
 d50:'Sarcopenia: força, massa e função; diferenciar frailty e malnutrição.',
 d51:'Alimentação infantil: domínios do distúrbio alimentar, aspiração e contexto.',
 d55:'ARFID: diferenciação diagnóstica, estabilidade e equipe multidisciplinar.',
 d56:'Erros inatos: variante, classificação, limites de segurança e manejo especializado.',
 d57:'Trauma/queimaduras: fase do estresse, gasto medido, via e tolerância.',
 d60:'NFPA: técnica, confiabilidade, edema, interpretação e contexto.',
 d62:'Patologia: associação entre agente, inflamação e desfecho; gravidade e diagnóstico.',
 d63:'Vitaminas lipossolúveis: formas químicas, via, toxidade e deficiência.',
 d64:'Minerais: compartimentos, nível sérico, ingestão, perdas e função renal.',
 d66:'Autoimunidade: desfechos clínicos, força de evidência e não substituir terapias.',
 d67:'Infecções: fase clínica, interações, risco nutricional e exposição.',
 d69:'PCOS/PMOS: nomenclatura, critérios e recomendações por população.',
 d70:'Neonatal: idade corrigida, prematuridade, unidade, prescrição especializada.',
 d72:'Esporte: modalidade, carga, disponibilidade e generalização de ensaios.',
 d73:'PN: compatibilidade, osmolaridade, via, assepsia e supervisão farmacêutica.',
 i00:'Classe gramatical depende da função contextual.',
 i01:'Concordância com núcleo do sujeito, inclusive sujeito complexo.',
 i02:'Contáveis, incontáveis, artigo e significado contextual.',
 i03:'Tempo/aspecto, condição real/hipotética e referência temporal.',
 i04:'Subordinação, relativo, pontuação e coerência.',
 i14:'Voz passiva, modalidade, escopo e precisão.',
 i16:'Argumentação, registro, estrutura de oração e parcimônia causal.'
};
function sci62url(id,key){return key==='@'?DIRL_TEXTBOOKS[id].sources[0][1]:(sci62sources[key]||key)}
function applyScience62(){
 for(const [id,j,claim,key] of sci62update){
  const book=DIRL_TEXTBOOKS[id],url=sci62sources[key];
  book.sections[j][1]+='\n\nAtualização científica V6.2 (20/12/2026): '+claim;
  if(!book.sources.some(x=>x[1]===url))book.sources.push(['Atualização V6.2 · '+new URL(url).hostname,url]);
 }
}
const sci62patterns=[
 ['Limiar / unidade',/\b\d+(?:[,.]\d+)?\s*(?:mg\/d(?:ia)?|g\/kg|kcal\/kg|mmol\/L|mg\/dL|mL\/kg|µg|mcg|mEq|%|°C|horas?|minutos?)(?![\w/])/i],
 ['Segurança / escalada',/\b(?:urgên|urgenc|hipoglic|hypoglyc|anafil|anaphyl|aspira|refeeding|realimenta|critical|choque|shock|toxici|contraindic|risco vital|emergenc)/i],
 ['Norma / temporalidade',/\b(?:FSANZ|NHMRC|TGA|KDIGO|ADIPS|ESPEN|AuSPEN|IDDSI|diretriz|guideline|protocol|legisla|regulament|standard|IELTS)\b/i],
 ['Causalidade / força de evidência',/\b(?:caus[ae]|causes|reduz|aumenta|preven|prov[ao]|comprov|associa|evid[eê]ncia|randomi[sz]|meta.an[aá]lise|systematic review)\w*/i]
];
function sci62flags(t){return sci62patterns.filter(x=>x[1].test(t)).map(x=>x[0])}
function sci62ledger(){
 return rows26().map(r=>{
  const book=DIRL_TEXTBOOKS[r.id],qs=Q.filter(q=>q.m===r.id);
  return {...r,anchor:sci62anchors[r.id],focus:sci62focus[r.id], sections:book.sections.map(([title,body],i)=>({i,title,flags:sci62flags(body)})),questions:qs.map(q=>({id:q.id,flags:sci62flags(q.q+' '+q.options.map(x=>x.join(' ')).join(' '))}))}
 })
}
function sci62Summary(){
 const rs=sci62ledger(),ss=rs.flatMap(r=>r.sections),qs=rs.flatMap(r=>r.questions);
 return {rs,ss,qs,anchors:rs.filter(r=>r.anchor).length,markedS:ss.filter(s=>s.flags.length).length,markedQ:qs.filter(q=>q.flags.length).length};
}
function sci62chapter(id){
 const r=sci62ledger().find(x=>x.id===id),a=r.anchor;
 page25('<h1>Revisão científica · '+e(id.toUpperCase()+' · '+r.title)+'</h1>'+p('<h2>'+(a?'Ponto focal confrontado com fonte externa':'Triagem editorial · confirmação focal pendente')+'</h2>'+(a?'<p><b>'+e(a[0])+'</b> · '+e(a[2])+'</p>'+link25(sci62url(id,a[1]),'Fonte da afirmação'):'<p>'+e(r.focus)+'</p>')+'<p>Não é validação de todas as afirmações nem parecer de revisor humano independente. Os marcadores a seguir são sinalizadores automáticos, não erros confirmados.</p>')+
 p('<h2>Seções · '+r.sections.length+'</h2>'+r.sections.map(s=>'<div class="line"><b>'+e(s.title)+'</b><p>'+e(s.flags.join(' · ')||'Leitura sem marcador automático; revisão ainda necessária')+'</p>'+b('Abrir seção','jump24:'+id+'-'+s.i,'block')+'</div>').join(''))+
 p('<h2>Questões · '+r.questions.length+'</h2><p>'+r.questions.filter(q=>q.flags.length).length+' questões priorizadas por termos clínicos, normativos, quantitativos ou causais. Gabarito e justificativa requerem verificação individual da fonte.</p><details><summary>Identificadores auditáveis</summary>'+r.questions.map(q=>'<p>'+e(q.id+' · '+(q.flags.join(', ')||'Revisão pendente'))+'</p>').join('')+'</details>')+
 p('<h2>Bibliografia do capítulo</h2>'+DIRL_TEXTBOOKS[id].sources.map(([t,u])=>'<p>'+link25(u,t)+'</p>').join(''))+b('Voltar à matriz','six:science62','block')+b('Estudar capítulo','lesson:'+id,'block'))
}
function sci62page(){
 const {rs,ss,qs,anchors,markedS,markedQ}=sci62Summary();
 page25('<h1>Validação científica · V6.3</h1>'+b('Validação individual · V6.3','six:ind63','primary block')+p('<h2>Escopo e limites · 20/12/2026</h2><div class="grid">'+metric('Módulos rastreados',rs.length)+metric('Seções triadas',ss.length)+metric('Questões triadas',qs.length)+metric('Módulos com ponto focal',anchors)+'</div><p>'+markedS+' seções e '+markedQ+' questões têm pelo menos um sinalizador de revisão. '+(rs.length-anchors)+' módulos ainda aguardam uma confirmação focal. Nenhum recebeu certificação integral ou parecer humano independente.</p><p>Metodologia: fontes externas institucionais, diretrizes, consensos, revisões e manuais oficiais; confronto de pontos selecionados, registro de vigência e triagem textual de todas as seções e questões. Sinalizador indica prioridade de leitura, não erro. Uma fonte listada não comprova o texto completo.</p>')+
 p('<h2>Atualizações aplicadas no próprio conteúdo</h2>'+sci62update.map(([id,j,t,k])=>'<div class="line"><b>'+e(id.toUpperCase())+'</b><p>'+e(t)+'</p>'+link25(sci62sources[k],'Fonte externa')+b('Abrir seção','jump24:'+id+'-'+j,'block')+'</div>').join(''))+
 p('<h2>Matriz de revisão · todos os módulos</h2>'+['a','c','d','i'].map(prefix=>'<details open class="line"><summary>'+({a:'Serviço, saúde pública e prática australiana',c:'Comunicação clínica',d:'Ciência e dietética',i:'IELTS e inglês'}[prefix])+'</summary>'+rs.filter(r=>r.id[0]===prefix).map(r=>'<div class="line"><b>'+e(r.id.toUpperCase()+' · '+r.title)+'</b><p>'+e(r.anchor?'Ponto focal confrontado: '+r.anchor[0]:'Confirmação focal pendente: '+r.focus)+'</p><small>'+r.sections.length+' seções · '+r.questions.length+' questões · '+r.sections.filter(s=>s.flags.length).length+' seções sinalizadas</small>'+b('Ver ficha e fontes','six:science62chapter:'+r.id,'block')+'</div>').join('')+'</details>').join(''))+
 p('<h2>Protocolo para validação independente real</h2><p>1. Revisores humanos independentes por área: APD clínico, especialistas renal/metabólico, pediátrico, suporte nutricional, segurança alimentar, saúde pública e pesquisador de métodos; revisão de inglês por examinador/docente habilitado.</p><p>2. Para cada afirmação: transcrever a proposição, registrar seção/questão, população, intervenção, comparador, desfecho, fonte/edição/página, força e certeza (GRADE quando aplicável), aplicabilidade australiana e vigência.</p><p>3. Classificar: corroborada, parcialmente corroborada, divergente, não sustentada, ou não aplicável. Resolver divergências e registrar alteração, revisor, data e conflito de interesses.</p><p>4. Conferir separadamente gabaritos, distratores, cálculos, casos, feedbacks, adequação ao exame e linguagem; revisar toda mudança antes de publicação. Qualquer capítulo não assinado permanece pendente.</p><p><b>Status: não realizado por especialistas humanos.</b> Esta obra é material de estudo autoral, não protocolo assistencial ou promessa de aprovação.</p>')+b('Auditoria V6.1','six:audit61','block'))
}
