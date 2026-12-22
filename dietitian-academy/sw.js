const RELEASE="16.0.1",CACHE="dirl-app-"+RELEASE;
const ASSETS=["./","./index.html","./ielts.js","./clinical.js","./dietetics.js","./deep-lessons.js","./deep-questions.js","./expanded-modules.js","./calculation-variants.js","./case-bank.js","./language-support.js","./ielts-pt-feedback.js","./grammar-foundations.js","./advanced-ielts.js","./advanced-clinical.js","./advanced-dietetics.js","./advanced-practice.js","./advanced-passages.js","./rephrased-lessons.js","./study-notebook.js","./academic-reading.js","./academic-mastery-modules.js","./metabolic-foundations.js","./clinical-science-mastery.js","./specialty-mastery.js","./integrated-case-bank.js","./physiology-mastery.js","./advanced-therapy-mastery.js","./epidemiology-mastery.js","./advanced-therapy-cases.js","./lifecycle-metabolic-mastery.js","./food-service-language-mastery.js","./research-reading-mastery.js","./lifecycle-cases-language.js","./renal-maternal-metabolic-mastery.js","./biomedical-food-law-mastery.js","./genetics-assessment-mastery.js","./anatomy-nutrient-mastery.js","./specialty-lifespan-mastery.js","./sports-support-systems-mastery.js","./textbook-physiology-biochemistry.js","./textbook-lipids-protein.js","./textbook-nutrition-assessment.js","./textbook-food-research.js","./textbook-population-management.js","./textbook-endocrine-lifespan.js","./textbook-inflammation-iron-evidence.js","./textbook-minerals-gut-intake.js","./textbook-coeliac-allergy-labels.js","./textbook-digestion-vitamins.js","./textbook-liver-support-handover.js","./textbook-cell-sports.js","./textbook-research-writing.js","./textbook-english-grammar.js","./textbook-english-literacy.js","./textbook-english-oral.js","./textbook-english-consultation.js","./textbook-english-practice.js","./textbook-clinical-care.js","./textbook-specialist-care.js","./textbook-applied-support.js","./textbook-applied-function.js","./textbook-applied-meds.js","./textbook-applied-child.js","./textbook-applied-science.js","./textbook-applied-food.js","./textbook-applied-practice.js","./textbook-applied-public.js","./read-aloud.js","./level-tests.js?v=700","./integrated-study.js","./exam-cases.js?v=700","./question-revision.js","./applied-study.js","./metabolic-lab.js","./clinical-lab.js","./exam-focus.js","./applied-25.js?v=600","./audit-26.js?v=600","./review-28.js","./phase6-bank.js?v=600","./phase6.js?v=700","./validation-62.js?v=630","./evidence-63.js?v=630","./validation-63.js?v=630","./print-63.js?v=900","./phase7-bank.js?v=701","./phase7.js?v=701","./atlas10-data.js?v=101","./atlas10-render.js?v=101","./atlas10-ui.js?v=101","./phase14-core.js?v=1601","./phase14-ui.js?v=1601","./editorial15.js?v=1600","./phase16-data.js?v=1600","./phase16-ui.js?v=1600","./app14.js?v=1600","./manifest.webmanifest","./dirl-icon.svg"];

const ROOT=new URL('./',self.location.href).href,urls=ASSETS.map(x=>new URL(x,ROOT).href);
const absolute=new Set(urls);
self.addEventListener('install',ev=>{ev.waitUntil((async()=>{const cache=await caches.open(CACHE);
 // Precache every required dependency. An incomplete release never becomes active.
 try{await cache.addAll(urls.map(url=>new Request(url,{cache:'reload'})));
 const page=await cache.match(ROOT);
 if(!page||!(await page.text()).includes('data-release="'+RELEASE+'"'))throw Error('Release marker mismatch');
 const checks=await Promise.all(urls.map(url=>cache.match(url)));if(checks.some(r=>!r||!r.ok))throw Error('Incomplete cache');
 // Activate only after the complete new release is cached; no page reload or progress deletion.
 await self.skipWaiting();
 }catch(e){await caches.delete(CACHE);throw e}})())});
self.addEventListener('activate',ev=>ev.waitUntil((async()=>{for(const name of await caches.keys())if(name.startsWith('dirl-app-')&&name!==CACHE)await caches.delete(name);await self.clients.claim()})()));
self.addEventListener('fetch',ev=>{
 const r=ev.request;if(r.method!=='GET')return;const url=new URL(r.url);if(url.origin!==self.location.origin)return;
 let match=url.href;
 if(r.mode==='navigate'&&(url.pathname===new URL(ROOT).pathname||url.pathname===new URL('./index.html',ROOT).pathname))match=ROOT;
 if(!absolute.has(match))return;
 ev.respondWith((async()=>{const cache=await caches.open(CACHE);const local=await cache.match(match);if(local)return local;
 // In case the browser evicted files, go to the network without injecting an unverified asset into an old cache.
 try{return await fetch(r)}catch(e){return new Response('Material offline incompleto. Reconecte-se à internet para carregar o aplicativo.',{status:503,headers:{'Content-Type':'text/plain; charset=utf-8'}})}})())
});
self.addEventListener('message',ev=>{if(ev.data?.type!=='P14_STATUS'||!ev.ports[0])return;ev.waitUntil((async()=>{let cache=await caches.open(CACHE),all=await Promise.all(urls.map(url=>cache.match(url)));let cached=all.filter(r=>r&&r.ok).length;ev.ports[0].postMessage({version:RELEASE,cached,total:urls.length,ready:cached===urls.length})})())});
