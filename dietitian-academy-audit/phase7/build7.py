import json,collections, pathlib, re, statistics
bank={}
for f in 'abdp':
    groups=[]
    lines=iter(pathlib.Path(f'p7{f}.txt').read_text().splitlines())
    for line in lines:
        if not line.strip() or line.startswith('#'):continue
        header=line.split('|')
        assert header[0] in ('@','%'),line
        if header[0]=='@':
            _,gid,area,mod,kind,stim=header
            size=1 if kind=='single' else 4
            common=[]
        else:
            _,gid,area,mod,stim=header
            kind='matching'; size=4
            common=[next(lines).split(';',1) for _ in range(9)]
            assert all(len(x)==2 for x in common)
        items=[]
        for i in range(size):
            fields=next(lines).split('|')
            if kind=='matching':
                level,stem,key,reason=fields
                opts=[x[0] for x in common]; answer=int(key)-1
                details=[x[1] for x in common]
            else:
                level,stem,*opts,reason=fields
                assert len(opts)==4,fields
                answer=0; details=None
            assert 1<=int(level)<=5 and len(set(opts))==len(opts) and 0<=answer<len(opts)
            items.append(dict(id=f'{gid}-{i+1}',level=int(level),stem=stem,options=opts,answer=answer,why=reason,details=details))
        groups.append(dict(id=gid,area=area,mod=mod,kind=kind,stim=stim,items=items))
    bank[f]=groups
overrides=dict((l.split('|')[0],l.split('|')[1:]) for l in pathlib.Path('p7-refine.txt').read_text().splitlines() if l.strip())
for groups in bank.values():
    for g in groups:
        for q in g['items']:
            if q['id'] in overrides:
                opts=overrides.pop(q['id']); assert len(opts)==3 and q['answer']==0 and g['kind']!='matching'
                q['options']=[q['options'][0],*opts]
assert not overrides,overrides
keys=dict(l.split("|",1) for l in pathlib.Path("p7-keys.txt").read_text().splitlines() if l.strip())
for groups in bank.values():
    for g in groups:
        for q in g["items"]:
            if q["id"] in keys: q["options"][q["answer"]]=keys.pop(q["id"])
assert not keys,keys
ch={l.split("|")[0]:l.split("|")[1:] for l in pathlib.Path("p7-challenges.txt").read_text().splitlines() if l.strip()}
for groups in bank.values():
    for g in groups:
        for q in g["items"]:
            if q["id"] in ch:
                level,stem,*opts,why=ch.pop(q["id"])
                assert len(opts)==4 and q["answer"]==0
                q.update(level=int(level),stem=stem,options=opts,why=why)
assert not ch,ch
balance={l.split("|")[0]:l.split("|")[1:] for l in pathlib.Path("p7-balance.txt").read_text().splitlines() if l.strip()}
# Choose between editorially reviewed distractor phrasings to minimise simple length cues.
import random
fns=[len,lambda x:-len(x),lambda x:len(x.split()),lambda x:-len(x.split()),lambda x:len(re.findall(r'\band\b',x.lower())),lambda x:-len(re.findall(r'\b(only|alone|sole|solely|all|always|never|irrespective|regardless|without|permanently|automatically)\b',x.lower()))]
def heur(opts,key):
    v=[]
    for fn in fns:
        scores=list(map(fn,opts));top=max(scores)
        v.append((1/scores.count(top)) if scores[key]==top else 0)
    return v
for form in 'ab':
    qs=[q for g in bank[form] if g['kind']!='matching' for q in g['items']]
    choices=[]
    base=[sum(heur(q['options'],q['answer'])[i] for q in qs) for i in range(len(fns))]
    for q in qs:
        if q['id'] in balance:
            old=q['options'];new=[old[0],*balance.pop(q['id'])]
            dif=[b-a for a,b in zip(heur(old,0),heur(new,0))]
            choices.append((q,new,dif))
    target=len(qs)/4
    def loss(v):return sum((k-target)**2 for k in v[:4])+0.5*sum((k-target)**2 for k in v[4:])
    rng=random.Random(700+ord(form));best=(loss(base),[False]*len(choices))
    for restart in range(60):
        v=base[:];bits=[False]*len(choices)
        for _ in range(4):
            inds=list(range(len(choices)));rng.shuffle(inds)
            for i in inds:
                dif=choices[i][2]
                n=[x+(-1 if bits[i] else 1)*d for x,d in zip(v,dif)]
                if loss(n)<loss(v) or rng.random()<0.035:
                    bits[i]=not bits[i];v=n
            if loss(v)<best[0]:best=(loss(v),bits[:])
    for take,(q,new,dif) in zip(best[1],choices):
        if take:q['options']=new
assert not balance,balance
for groups in bank.values():
    for g in groups:
        for q in g['items']:q['id']='v7-'+q['id']
allitems=[(g,q) for groups in bank.values() for g in groups for q in g['items']]
assert len(allitems)==294
assert len(set(q['id'] for g,q in allitems))==294
for f, groups in bank.items():
    print(f,collections.Counter(g['area'] for g in groups for q in g['items']),collections.Counter(g['kind'] for g in groups for q in g['items']),collections.Counter(q['level'] for g in groups for q in g['items']))
# Detect length cue in original authored four-option items, compare random baseline
items=[q for g,q in allitems if g['kind']!='matching']
def heuristic(fn):
    return sum((1/len(s) if q['answer'] in s else 0) for q in items for s in [[i for i,o in enumerate(q['options']) if fn(o)==max(map(fn,q['options']))]])/len(items)
print('longest tokens accuracy',heuristic(lambda a:len(a.split())),'longest chars',heuristic(len),'baseline',0.25)
for q in sorted(items,key=lambda q:len(q['options'][0].split())-statistics.mean(len(d.split()) for d in q['options'][1:]),reverse=True)[:30]:
    print(q['id'],*[len(o.split()) for o in q['options']],q['options'][0])
pathlib.Path('phase7-bank.js').write_text('// Original fictional items, editorial difficulty, no official item reconstruction.\nconst PHASE7_BANK='+json.dumps(bank,ensure_ascii=False,separators=(',',':'))+';\n')
