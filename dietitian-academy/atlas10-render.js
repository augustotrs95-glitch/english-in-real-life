/* Original schematic plates; coordinate system 840 × 480. No external images. */
function A10_RENDER(p,c,P=globalThis.Path2D,showLabels=false){
const teal='#287d79',mint='#bce3d3',blue='#457dab',sky='#d9eaf7',red='#bc5260',rose='#f4b8b3',gold='#ba823c',sand='#f3dfac',vio='#7560a6',lilac='#e1d9ef',ink='#183e49',slate='#5a6d76';
const rect=(x,y,w,h,f,s=null,r=14)=>{c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=f;c.fill();if(s){c.strokeStyle=s;c.lineWidth=2;c.stroke()}};
const ellipse=(x,y,a,b,f,s=null,w=2)=>{c.beginPath();c.ellipse(x,y,a,b,0,0,Math.PI*2);c.fillStyle=f;c.fill();if(s){c.strokeStyle=s;c.lineWidth=w;c.stroke()}};
const path=(d,f,s=null,w=3)=>{let q=new P(d);if(f){c.fillStyle=f;c.fill(q)}if(s){c.strokeStyle=s;c.lineWidth=w;c.lineCap='round';c.lineJoin='round';c.stroke(q)}};
const line=(a,b,s=ink,w=3,dash=[])=>{c.save();c.setLineDash(dash);path('M'+a.join(' ')+' L'+b.join(' '),null,s,w);c.restore()};
const arrow=(a,b,s=teal,w=3,type='')=>{line(a,b,s,w,type==='feedback'||type==='context'?[8,7]:[]);let theta=Math.atan2(b[1]-a[1],b[0]-a[0]),z=11;if(type==='inhibit'){line([b[0]-z*Math.sin(theta),b[1]+z*Math.cos(theta)],[b[0]+z*Math.sin(theta),b[1]-z*Math.cos(theta)],s,4);return}path('M'+b.join(' ')+' L'+[b[0]-z*Math.cos(theta-.5),b[1]-z*Math.sin(theta-.5)].join(' ')+' L'+[b[0]-z*Math.cos(theta+.5),b[1]-z*Math.sin(theta+.5)].join(' ')+' Z',s)};
const txt=(t,x,y,size=18,col=slate,align='center',weight=600)=>{c.font=(weight>=600?'bold ':'')+size+'px Arial';c.textAlign=align;c.textBaseline='middle';c.fillStyle=col;c.fillText(t,x,y)};
const tube=(d,s,w,inner='#faf7e8')=>{path(d,null,s,w+5);path(d,null,inner,w)};
const dots=(x,y,n,a,b,color,rad=4)=>{for(let i=0;i<n;i++){let t=i*2.39996,r=Math.sqrt((i+.5)/n);ellipse(x+a*r*Math.cos(t),y+b*r*Math.sin(t),rad,rad,color)}};
const marker=(l,i)=>{ellipse(l.x,l.y,17,17,ink,'#fff',3);txt(String(i+1),l.x,l.y+1,19,'white','center',750)};
c.clearRect(0,0,840,480);rect(0,0,840,480,'#fbfdfc',null,0);
switch(p.id){
case'digest':
tube('M425 25 L425 120 Q428 149 463 151',gold,24);
path('M151 104 Q195 48 335 67 Q395 65 421 117 Q408 169 363 198 Q302 215 198 191 Q145 169 151 104 Z', '#ce8170','#84443e');
path('M466 117 Q527 103 583 124 Q648 148 608 207 Q580 239 515 229 Q460 226 457 196 Q447 152 466 117 Z',rose,red,4);
tube('M590 220 Q630 237 615 272 Q595 286 554 264 Q497 254 470 280',gold,29);
path('M410 249 Q448 221 489 239 Q532 220 589 249 Q561 272 519 263 Q468 283 410 249 Z',sand,gold);
ellipse(357,205,20,34,mint,teal);path('M357 228 Q371 255 438 257 L470 271',null,teal,8);
tube('M230 400 L230 309 Q230 280 265 280 L600 280 Q620 280 620 310 L620 391 Q620 420 580 420 L467 420 L467 447', '#b9645e',47,'#e9a596');
tube('M467 290 C300 284 300 325 499 325 S540 365 356 365 S289 401 505 402',gold,23,'#f8dea9');break;
case'villus':
path('M240 420 L240 245 C240 157 282 45 402 45 C525 45 571 163 571 271 Q571 336 600 385 Q629 337 660 335 L700 420 Z','#f4d8ce',red,4);
for(let i=0;i<20;i++){let t=Math.PI+i*Math.PI/19,x=405+164*Math.cos(t),y=248+200*Math.sin(t);ellipse(x,y,11,16,rose,red,1.5)}
for(let y=270;y<=384;y+=30){ellipse(252,y,13,14,rose,red);ellipse(566,y,13,14,rose,red)}
tube('M337 416 C308 310 325 200 366 136 Q410 102 427 159 C440 212 377 283 390 415',red,11,'#e99391');
tube('M469 414 L469 185 Q469 166 458 160',teal,24,mint);
for(let i=0;i<13;i++){let x=340+i*10;line([x,63-Math.sin(i/12*Math.PI)*17],[x,49-Math.sin(i/12*Math.PI)*17],red,2)}
arrow([165,178],[253,178],teal);arrow([282,202],[345,252],red);arrow([301,212],[468,248],teal);
txt('Nutrientes',155,210,17);break;
case'biliary':
path('M155 70 Q235 20 380 49 Q472 80 426 150 Q374 182 279 163 L158 135 Z','#cd8470','#884b44');
path('M241 162 Q210 205 226 237 Q250 270 276 235 Q294 203 241 162 Z',mint,teal);
tube('M271 80 L335 110 L385 159 L385 302 Q385 333 411 344',teal,12,mint);tube('M389 69 L335 110',teal,10,mint);tube('M260 224 L385 188',teal,10,mint);
path('M457 212 Q496 184 545 206 Q591 194 704 223 Q725 242 681 268 Q631 284 602 269 Q536 284 489 262 Q447 265 457 212 Z',sand,gold);
tube('M696 244 Q535 240 469 257 L410 344',gold,10,'#fff1cb');
tube('M437 111 Q496 142 452 188 L437 275 Q438 326 413 346 Q376 371 412 382 L573 382',red,38,'#f7c5a9');arrow([384,280],[410,330],teal,4);break;
case'lobule': {
path('M220 75 L420 35 L620 75 L708 245 L620 405 L420 447 L220 405 L132 245 Z','#fbede0',gold,3);
for(let k=0;k<12;k++){let t=k*Math.PI/6;for(let r=55;r<182;r+=31){let x=420+r*Math.cos(t),y=240+r*Math.sin(t);ellipse(x,y,15,11,'#eeb59b',gold,1);ellipse(x,y,4,4,vio)}let a=t+.22;arrow([420+196*Math.cos(a),240+196*Math.sin(a)],[420+30*Math.cos(a),240+30*Math.sin(a)],blue,3);let z=t-.17;arrow([420+40*Math.cos(z),240+40*Math.sin(z)],[420+185*Math.cos(z),240+185*Math.sin(z)],teal,2)}
for(let [x,y] of [[220,105],[620,105],[620,380],[220,380]]){ellipse(x-25,y,23,22,sky,blue);ellipse(x+27,y,16,16,rose,red);ellipse(x,y+48,17,17,mint,teal)}ellipse(420,240,29,31,sky,blue,4);break}
case'pancreas':
for(let [x,y] of [[155,150],[220,175],[250,104],[146,260],[238,284],[170,355]]){ellipse(x,y,45,45,sand,gold);for(let i=0;i<7;i++){let t=i*2*Math.PI/7;ellipse(x+26*Math.cos(t),y+26*Math.sin(t),13,13,'#e8bf7a',gold)}ellipse(x,y,12,12,'white',gold)}
tube('M175 245 L344 244 L412 244',gold,23,'#fff4d9');tube('M220 175 L270 244 M238 284 L280 244 M170 355 L310 245',gold,8,'#fff4d9');
ellipse(611,245,142,172,lilac,vio,3);for(let i=0;i<28;i++){let t=i*2.4,r=Math.sqrt((i+.5)/28);ellipse(610+108*r*Math.cos(t),245+133*r*Math.sin(t),21,18,i%4===0?rose:mint,i%4===0?red:teal,1)}
ellipse(550,145,22,20,mint,teal);ellipse(675,148,22,20,rose,red);
tube('M495 360 Q480 210 565 213 T615 250 Q676 278 712 120',red,12,'#f3a9a0');txt('Exócrino',220,44);txt('Endócrino',615,44);break;
case'nephron':
rect(46,53,750,177,'#e9f3ec',null,10);rect(46,230,750,214,'#e8edf8',null,10);txt('CÓRTEX',380,75,14,slate,'left');txt('MEDULA',65,255,14,slate,'left');
ellipse(132,125,58,54,sand,gold,4);dots(132,125,24,40,38,red,10);tube('M70 115 L95 116 M152 94 L198 75',red,16,rose);
tube('M177 145 Q217 156 229 118 Q244 85 270 135 T326 145 T312 195 L312 370 Q312 423 388 423 Q465 423 465 370 L465 178 Q465 110 501 135 T565 135 T620 135 Q665 100 710 146 L710 440',gold,18,'#fff3d5');arrow([312,285],[255,285],blue);arrow([465,320],[522,320],teal);arrow([710,310],[770,310],blue);break;
case'glomerulus':
path('M70 50 L760 50 L760 208 L70 208 Z',rose);for(let x=110;x<760;x+=105)ellipse(x,120,30,15,'#d96368',red);
for(let x=80;x<770;x+=65)rect(x,189,49,24,'#e59c9f',red,7);rect(70,229,690,27,lilac,vio,6);
for(let x=85;x<770;x+=62){rect(x,266,42,25,sky,blue,7);path('M'+(x+20)+' 266 L'+(x+20)+' 258',null,blue,4)}rect(70,299,690,118,sky,null,10);
for(let x of [250,450,650])arrow([x,159],[x,341],teal,3);break;
case'heart':
path('M420 118 C360 52 250 75 232 169 C214 296 341 401 420 448 C515 403 637 294 620 163 C596 74 492 77 420 118 Z', '#e8a596',red,5);
path('M268 130 Q333 100 397 136 L395 214 Q318 227 271 197 Z',sky,blue,3);path('M269 233 Q331 218 395 242 L413 399 Q319 374 269 233 Z',sky,blue,3);
path('M439 134 Q505 101 578 134 L576 201 Q511 231 439 208 Z',rose,red,3);path('M446 243 Q518 216 575 234 Q556 346 435 409 Z',rose,red,5);
tube('M370 255 Q392 187 391 120 Q386 67 270 67 L175 67',blue,30,sky);tube('M512 258 Q552 202 551 65 Q551 32 605 42 L663 66',red,35,rose);
tube('M335 133 L335 35',blue,22,sky);tube('M508 158 L660 168 M520 160 L639 132',red,22,rose);arrow([335,174],[345,270],blue);arrow([508,174],[515,283],red);break;
case'alveolus':
path('M381 33 L381 83 Q270 72 210 139 Q162 208 254 251 Q354 288 420 260 Q492 279 574 250 Q675 220 641 147 Q593 74 459 83 L459 33 Z','#e8f2f4',teal,5);
path('M208 266 Q314 300 420 275 Q515 297 641 258',null,teal,12);ellipse(542,224,24,20,sand,gold);
tube('M117 333 Q320 395 420 327 Q545 283 723 345',red,63,rose);
for(let [x,y] of [[185,346],[256,359],[413,337],[520,326],[626,342],[700,351]])ellipse(x,y,22,12,'#d46470',red);
arrow([368,176],[368,321],blue,4);arrow([460,326],[460,176],red,4);txt('O₂',344,190,17,blue);txt('CO₂',489,190,17,red);break;
case'sarcomere':
rect(130,105,580,222,'#f9ebdd',null,4);rect(130,105,108,222,'#e5eef8',null,2);rect(602,105,108,222,'#e5eef8',null,2);
for(let y of [145,164,205,224,265,285]){line([130,y],[370,y],blue,5);line([710,y],[470,y],blue,5);for(let x=145;x<370;x+=16)ellipse(x,y,4,4,blue);for(let x=470;x<710;x+=16)ellipse(x,y,4,4,blue)}
for(let y of [186,224,263]){line([240,y],[600,y],red,11);for(let x=259;x<592;x+=22){line([x,y],[x+(x<420?-15:15),y-13],red,3);line([x,y],[x+(x<420?-15:15),y+13],red,3)}}
for(let x of [130,710])line([x,105],[x,327],ink,8);line([420,105],[420,327],vio,3,[6,6]);for(let [x1,x2] of [[130,238],[240,600],[602,710]]){line([x1,358],[x2,358],slate,3);line([x1,346],[x1,370],slate);line([x2,346],[x2,370],slate)}break;
case'bone':
path('M64 247 L164 247 Q239 327 321 247 L776 247 L776 432 L64 432 Z',sand,gold,3);
path('M164 247 Q238 324 321 247',null,red,9);
path('M155 183 Q196 122 240 135 Q289 145 312 190 Q303 249 275 255 Q234 274 194 240 Z',rose,red,3);for(let x=188;x<289;x+=26)ellipse(x,186,11,9,vio);
for(let x=396;x<750;x+=38){rect(x,208,33,41,mint,teal,9);ellipse(x+16,230,6,7,vio)}
rect(390,251,367,45,'#f5c9a3',gold,4);
for(let [x,y] of [[420,350],[595,366],[715,386]]){ellipse(x,y,16,11,vio);for(let i=0;i<8;i++){let t=i*Math.PI/4;line([x,y],[x+30*Math.cos(t),y+23*Math.sin(t)],vio,2)}}
dots(350,379,32,235,38,'#cbb077',2);break;
case'placenta':
rect(65,58,710,365,'#f9d6d4',red,18);rect(65,58,710,50,rose,red,10);
for(let x of [340,510]){path('M'+(x-65)+' 80 Q'+(x-105)+' 194 '+(x-34)+' 265 Q'+(x+12)+' 327 '+(x+58)+' 256 Q'+(x+93)+' 189 '+(x+65)+' 80 Z',sand,gold,4);}
tube('M755 127 L660 127 Q600 80 540 91 L365 91 M365 91 Q294 136 340 265 M540 91 Q472 151 510 265',blue,15,sky);
tube('M340 265 Q384 235 371 145 Q372 107 405 108 L575 108 Q600 108 585 181 Q575 245 510 265 M405 108 Q650 51 674 192 L674 340 L755 340',red,15,rose);for(let x=120;x<260;x+=45)ellipse(x,200+(x%80),18,11,red);arrow([640,127],[560,122],blue,5);arrow([640,340],[720,340],red,5);break;
case'cell':
ellipse(420,240,300,202,'#e0f3e9',teal,5);ellipse(396,235,106,100,lilac,vio,3);ellipse(396,235,37,35,'#b6a6d8',vio);for(let y=104;y<200;y+=23){path('M175 '+y+' Q245 '+(y-28)+' 326 '+y+' L310 '+(y+7)+' Q245 '+(y-10)+' 185 '+(y+12),null,blue,8);for(let x=185;x<318;x+=19)ellipse(x,y-6,3.5,3.5,ink)}
for(let y=116;y<207;y+=18)path('M545 '+y+' Q600 '+(y+45)+' 664 '+y,null,gold,10);
ellipse(235,333,64,36,rose,red,3);path('M187 333 Q196 300 211 333 T235 333 T259 333 T283 333',null,red,5);
ellipse(592,338,34,29,sand,gold);dots(592,338,14,22,20,gold,3);break;
case'membrane':
rect(60,60,195,365,'#eaf4f8');rect(255,60,330,365,'#e9f4e9');rect(585,60,195,365,'#fae6e2');
txt('LÚMEN',151,82);txt('ENTERÓCITO',420,82);txt('SANGUE',688,82);
for(let x of [255,585])for(let y=108;y<418;y+=18){ellipse(x-8,y,7,7,teal);ellipse(x+8,y,7,7,teal);line([x-3,y],[x+3,y],teal,2)}
for(let [x,y,col] of [[255,174,blue],[255,301,vio],[585,174,teal],[585,310,red]])rect(x-21,y-34,42,68,col,null,10);
arrow([145,174],[420,174],blue,4);arrow([420,174],[690,174],teal,4);arrow([145,301],[410,301],vio,4);arrow([544,298],[687,298],red,3);arrow([687,326],[544,326],blue,3);txt('Na⁺ + glicose',148,141,15,blue);txt('Frutose',148,269,15,vio);txt('ATP',610,373,16,red);break;
case'mito':
ellipse(420,237,320,186,rose,red,4);ellipse(420,237,292,158,'#ffece2',red,3);
path('M140 232 C180 120 257 135 277 200 L277 282 Q306 317 329 275 L329 174 Q355 125 383 178 L383 278 Q410 320 435 279 L435 173 Q462 128 490 178 L490 279 Q518 320 545 279 L545 179 Q575 130 606 182 L606 260 Q637 284 686 232',null,red,12);
for(let x of [465,495,525])rect(x-10,185,20,36,vio,null,5);ellipse(625,205,18,23,teal,ink);line([625,225],[625,247],teal,8);ellipse(625,254,15,11,teal);dots(310,113,8,118,15,red,4);arrow([495,260],[495,128],blue);arrow([625,130],[625,265],teal);txt('H⁺',571,113,17,red);txt('ATP',650,277,16,teal);break;
case'fluids':
rect(65,65,200,350,rose,red,20);rect(265,65,280,350,sky,blue,0);rect(545,65,231,350,mint,teal,95);
for(let y=98;y<393;y+=29){ellipse(265,y,9,13,red);ellipse(545,y,9,13,teal)}
for(let i=0;i<8;i++)ellipse(120+(i%2)*75,150+Math.floor(i/2)*62,22,11,red);dots(405,260,34,102,115,blue,4);dots(685,245,27,72,120,teal,4);arrow([201,240],[338,240],blue);arrow([338,265],[201,265],blue);arrow([482,240],[603,240],teal);arrow([603,265],[482,265],teal);break;
case'coeliac':
for(let i=0;i<2;i++){let x=45+i*405;rect(x,45,350,390,'#fff8f1',gold,12);txt(i?'LESÃO ILUSTRATIVA':'MUCOSA PRESERVADA',x+175,68,16,ink)}
path('M65 400 L65 300 Q77 260 89 157 Q100 96 125 153 L157 300 Q180 348 200 288 L221 126 Q237 77 260 137 L282 302 Q306 351 325 300 L349 143 Q373 96 385 160 L385 400 Z',rose,red,4);
path('M470 400 L470 223 Q505 162 542 212 Q570 249 589 191 Q611 150 641 194 Q665 235 685 195 Q724 157 755 218 L775 400 Z',rose,red,4);
for(let x of [510,638,737])tube('M'+x+' 222 Q'+(x-28)+' 360 '+x+' 385 Q'+(x+28)+' 366 '+x+' 245',red,14,'#fff2e8');
dots(635,254,39,130,39,vio,4);break;
case'bypass':
rect(46,37,350,408,'#fff8f2',null);rect(445,37,350,408,'#edf7f2',null);txt('ANATOMIA USUAL',220,54,15);txt('ROUX-EN-Y',620,54,15);
tube('M200 67 L200 105',gold,21);path('M195 107 Q260 68 280 146 Q293 213 230 219 Q170 210 170 170 Z',rose,red,4);tube('M238 218 Q325 248 230 284 Q145 288 198 329 Q330 345 246 387 L210 414',gold,24);
tube('M530 67 L530 85',gold,20);ellipse(530,90,24,23,rose,red);path('M633 96 Q704 58 735 120 Q756 213 686 215 Q631 207 633 96 Z','#edcfcc',red,3);
tube('M530 111 L530 260 Q530 328 615 358 L615 431',teal,27,mint);tube('M700 214 L700 270 Q704 335 615 358',gold,24,sand);arrow([530,224],[530,290],teal);arrow([700,238],[700,301],gold);arrow([615,380],[615,429],teal);break;
case'swallow':
path('M238 51 Q387 12 451 74 L489 114 Q520 170 508 247 L549 421 L337 421 L358 285 Q289 256 246 217 L194 164 L236 140 L209 117 Z','#f7d6c8',red,4);
path('M237 113 Q346 83 427 126 L465 198 L438 222 Q390 153 237 166 Z','#fff9ef',gold,3);ellipse(330,151,68,20,rose,red);
tube('M465 200 L465 245 Q505 277 535 310 L535 421',gold,24,'#fff2cc');tube('M425 248 Q390 280 390 421',blue,31,sky);path('M400 244 Q393 206 414 213 Q438 222 435 244 Z',mint,teal,3);
arrow([355,125],[455,180],gold);arrow([482,245],[532,348],gold);break;
default:
if(p.graph){
const x=110,y=400,x2=770,y2=65;
if(p.graph==='ckd'){for(let r=0;r<4;r++)for(let s=0;s<4;s++){let palette=['#d8eee1','#e9edd0','#fae0b6','#efb9b2','#d88c91','#bd6b79','#a94c62'];rect(235+s*126,70+r*82,122,78,palette[Math.min(s+r,6)],null,3)}arrow([190,390],[190,68],ink);arrow([235,420],[770,420],ink);txt('eGFR',135,240,16);txt('Albuminúria →',493,451,15);txt('Risco qualitativo (não é tabela KDIGO)',473,48,15);break}
for(let yy of [100,175,250,325,400])line([x,yy],[x2,yy],'#dce5e5',1);arrow([x,y],[x,y2],ink,2);arrow([x,y],[x2,y],ink,2);
if(p.graph==='cool'){
for(let [val,yy] of [[60,80],[21,304],[5,396]]){txt(val+'°',84,yy,16,ink);line([110,yy],[770,yy],'#aebbbc',1,[6,5])}
for(let [t,xx] of [['0 h',123],['2 h',350],['6 h',750]]){line([xx,400],[xx,409],ink);txt(t,xx,435,16,ink)}
line([350,80],[350,400],slate,1,[6,5]);path('M123 80 Q235 196 350 304 Q546 363 750 396',null,teal,5);path('M123 80 Q220 149 350 249 Q500 284 750 396',null,red,5);break}
txt('Magnitude relativa',130,45,16,slate,'left');txt('Tempo →',720,450,16);
if(p.graph==='fed'){path('M130 250 C200 250 230 107 305 107 S400 151 485 195 S625 250 704 250 L770 250',null,blue,5);path('M130 310 C250 310 272 145 350 154 S420 190 460 220 S560 294 770 300',null,teal,5);path('M130 230 C260 234 310 340 440 327 S560 265 595 252 S710 231 770 230',null,gold,5)}
if(p.graph==='glucose'){line([185,400],[185,135],slate,2,[5,5]);path('M130 315 L185 315 C245 310 270 235 345 235 S464 285 510 300 S665 315 770 315',null,teal,5);path('M130 315 L185 315 C253 301 286 100 395 100 S541 203 657 220 S727 254 770 280',null,red,5)}
if(p.graph==='weight'){let d='M155 190 C260 180 331 135 420 165 S610 101 675 106 L770 96 L770 294 L675 277 Q420 250 155 190 Z';path(d,sky);path('M155 190 C260 180 331 135 420 165 S610 101 675 106 L770 96',null,blue,5);path('M155 190 Q420 250 675 277 L770 294',null,teal,5)}
break
}
if(p.flow){if(p.id==='fatty'){path('M423 35 H820 V453 H210 V267 H423 Z','#e8f1f2');txt('MATRIZ MITOCONDRIAL',435,49,13,slate,'left')}else for(let [label,x,y,w,h] of p.zones||[]){rect(x,y,w,h,'#e8f1f2',null,18);txt(label,x+12,p.id==='insulin'&&label.startsWith('CITOPLASMA')?424:y+15,13,slate,'left')}if(p.id==='insulin'){rect(28,138,784,20,'#bdddd3',null,5)}
let cols=[[sky,blue],[mint,teal],[sand,gold],[lilac,vio],[rose,red],[sky,blue]];
for(let [i,j,kind] of p.flow){let a=p.labels[i],b=p.labels[j],dx=b.x-a.x,dy=b.y-a.y,l=Math.hypot(dx,dy),start=[a.x+dx*46/l,a.y+dy*46/l],end=[b.x-dx*52/l,b.y-dy*52/l];arrow(start,end,kind==='inhibit'?red:kind==='feedback'?gold:kind==='context'?slate:teal,3,kind);if(kind==='both')arrow(end,start,teal,2)}
p.labels.forEach((l,i)=>{let [f,s]=cols[i%cols.length];ellipse(l.x,l.y,45,36,f,s,2.5);ellipse(l.x,l.y,34,26,'#ffffff',s,1)});
if(p.flow.some(e=>e[2]==='inhibit')){line([35,447],[73,447],red,3);line([73,437],[73,457],red,3);txt('Inibição',82,447,14,red,'left')}
if(p.flow.some(e=>e[2]==='feedback'||e[2]==='context')){line([35,462],[72,462],gold,3,[5,5]);txt('Relação regulatória / contextual',82,462,14,slate,'left')}
}
}
p.labels.forEach(marker);
if(showLabels&&p.flow){for(let l of p.labels){let words=l.en.split(' '),lines=[],cur='';c.font='bold 17px Arial';for(let word of words){if(c.measureText(cur+' '+word).width>162&&cur){lines.push(cur);cur=word}else cur=(cur+' '+word).trim()}if(cur)lines.push(cur);let yy=l.y+47;for(let j=0;j<lines.length;j++){let y=yy+j*18;const width=c.measureText(lines[j]).width+9;rect(l.x-width/2,y-9,width,18,'#fbfdfc',null,3);txt(lines[j],l.x,y,17,ink)}}}
}
if(typeof module!=='undefined')module.exports={A10_RENDER};
