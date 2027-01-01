const VOICE="14763256221100004862442223211111110000000000049742152422752443211575354135204643114232004776543410341123210000000001834541108414653303652111000003661034333442153222212211110000000000037424762045310134232565123122242453222444431000245765211522028333321111000231344321332123542111100000";const GX={};
{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],V={lv:0,en:1,ru:2},still=matchMedia('(prefers-reduced-motion:reduce)').matches,wait=ms=>new Promise(r=>setTimeout(r,ms));
const store=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch{}};
const lang=document.documentElement.lang;let run=0,keep={c:{},pg:null,s:0,per:'m',dn:store('gudrex-dn')||'n',tx:store('gudrex-tx')||'s',t:0,k:{},pan:null};
const t=(...a)=>a[V[lang]],eur=n=>String(Math.round(n)).replace(/\B(?=(\d{3})+$)/g,t('\u00a0',',','\u00a0'))+'\u00a0€';
// "Hear a call": plays the example call, the ball moves with the voice (VOICE = loudness, 20 steps a second)
let au,raf;function hush(){if(au){au.pause();au.currentTime=0}cancelAnimationFrame(raf);GX.wave?.(0);const b=$('[data-hear]');if(!b)return;$('span',b).textContent=b.dataset.a;$('.cap').textContent='';$$('.warm .up').forEach(e=>e.style.transform='')}
function hear(b){if(au&&!au.paused)return hush();au=au||new Audio('/assets/gx/garage.mp3');au.onended=hush;au.play().then(()=>{$('span',b).textContent=b.dataset.b;const c=$('.cap');c.textContent=c.dataset.x;let v=0;const f=()=>{GX.wave?.(au.currentTime/(au.duration||14));v+=((+VOICE[Math.floor(au.currentTime*20)]||0)-v)*.3;if(!still)$$('.warm .up').forEach(e=>e.style.transform=`translateY(${(-v*1.5).toFixed(2)}px)`);raf=requestAnimationFrame(f)};f()}).catch(hush)}
// trades: the next photo slides up over the last one like a card, then the messages arrive one by one
let tr=0;async function trade(n,go){const me=++tr,v=$('.tv'),was=$('[data-im].on'),im=$(`[data-im="${n}"]`);keep.t=n;$$('[data-t]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.t===n));if(!$('[data-job]').value)field($(`[data-t="${n}"]`).closest('.ni'));
  const show=()=>{$$('[data-im]').forEach(f=>{f.classList.toggle('on',f===im);f.classList.toggle('was',go&&f===was&&f!==im)});$$('[data-tv]').forEach(f=>f.hidden=+f.dataset.tv!==n)};if(im.decode)im.loading='eager';if(!go||still||im===was)return show();
  v.classList.remove('go');await Promise.race([im.decode?.().catch(()=>0),wait(1500)]);if(me!==tr)return;show();void v.offsetWidth;v.classList.add('go')}
// the fields: one is open at a time; typing a job shows every match in all fields
function field(d){$$('.ni').forEach(x=>{x.classList.toggle('open',x===d);$('.nb',x).setAttribute('aria-expanded',x===d)})}
function job(v){const w=plain(v).split(/\s+/).filter(Boolean),hit=[];$$('.ni').forEach(d=>{let n=0;$$('[data-t]',d).forEach(b=>{const x=plain(b.dataset.k),ok=w.every(q=>x.includes(q));b.hidden=!ok;if(ok){n++;hit.push(b)}});d.hidden=!n;if(w.length)d.classList.toggle('open',n>0)});$('.jl').classList.toggle('typing',w.length>0);$('.jn').classList.toggle('no',!hit.length);if(!w.length)field($(`[data-t="${keep.t}"]`).closest('.ni'));const own=b=>{const x=plain(b.dataset.k.split('|')[0]);return w.every(q=>x.includes(q))};return hit.filter(own).concat(hit.filter(b=>!own(b)))}
// prices
const tbs=()=>$$('.tb'),shown=()=>$('.pg:not([hidden]) .tb');
function glide(b){const h=$('.base th.on',b);if(!h||!h.offsetWidth)return;b.style.setProperty('--l',h.offsetLeft+'px');b.style.setProperty('--rt',$('.base',b).clientWidth-h.offsetLeft-h.offsetWidth+'px')}
const fit=new ResizeObserver(x=>x.forEach(({target:b})=>{b.classList.add('now');glide(b);void b.offsetWidth;b.classList.remove('now')}));
function choose(c,go){const n=$(`.base th[data-c="${c}"]`);if(!n)return;const b=n.closest('.tb'),o=$('.base th.on',b);keep.c[b.dataset.k]=c;if(go)page(b.dataset.k,go);
  $$('[data-c]',b).forEach(e=>{if(e.tagName!=='BUTTON')e.classList.toggle('on',e.dataset.c===c)});$$('.pick button',b.previousElementSibling).forEach(e=>e.setAttribute('aria-pressed',e.dataset.c===c));glide(b);said();
  if(go&&!still&&o&&o!==n&&innerWidth<760){const d=n.cellIndex>o.cellIndex?1:-1;$$('.base .on>*:not(.pr),.base tbody .on',b).forEach((e,q)=>e.animate([{opacity:0,transform:`translateX(${d*22}px)`},{opacity:1,transform:'none'}],{duration:420,delay:Math.min(q*22,220),easing:'cubic-bezier(.2,.8,.2,1)',fill:'backwards'}));roll([[$('.pr',n),+$('.pr',o).dataset[keep.per],+$('.pr',n).dataset[keep.per]]],520)}}
function said(){const b=shown(),x=$('.chosen');if(!b||!x)return;const h=$('.base th.on',b);if(!h)return;x.textContent=(b.dataset.nm?b.dataset.nm+', ':'')+$('.cn',h).textContent+', '+eur(+$('.pr',h).dataset.m)+' '+$('.pn',h).dataset.m}
// small or large companies: the block slides over and its height follows
function page(g,go){const w=$('.pgw'),n=$(`.pg[data-g="${g}"]`),o=$('.pg:not([hidden])');if(!w)return;keep.pg=g;$$('[data-px]').forEach(x=>x.hidden=x.dataset.px!==g);$$('[data-pg]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.pg===g));if(!n||n===o)return;const a=w.offsetHeight;o.hidden=true;n.hidden=false;said();if(!go||still)return;const d=g==='b'?1:-1;
  w.style.overflow='clip';w.animate([{height:a+'px'},{height:w.offsetHeight+'px'}],{duration:560,easing:'cubic-bezier(.3,.8,.2,1)'}).onfinish=()=>w.style.overflow='';[...n.children].forEach((e,q)=>e.animate([{opacity:0,transform:`translateX(${d*46}px)`},{opacity:1,transform:'none'}],{duration:560,delay:q*45,easing:'cubic-bezier(.2,.8,.2,1)',fill:'backwards'}))}
// numbers roll from the old price to the new one
let np=0;function roll(a,ms){const me=++np,s=performance.now(),end=()=>me===np&&a.forEach(([e,,b])=>e.textContent=eur(b)),f=x=>{const d=Math.min(1,Math.max(0,(x-s)/ms)),q=1-(1-d)**4;if(me!==np)return;if(d===1)return end();a.forEach(([e,o,b])=>e.textContent=eur(o+(b-o)*q));requestAnimationFrame(f)};requestAnimationFrame(f);setTimeout(end,ms+120)}
// the black pill in every switch slides to the chosen button
function pill(s){const a=$('[aria-pressed=true]',s);if(!a||!a.offsetWidth)return;s.style.setProperty('--x',a.offsetLeft+'px');s.style.setProperty('--w',a.offsetWidth+'px')}
const segs=new ResizeObserver(x=>x.forEach(({target:s})=>{s.classList.add('now');pill(s);void s.offsetWidth;s.classList.remove('now')}));
new MutationObserver(x=>new Set(x.map(m=>m.target.closest('.seg')).filter(Boolean)).forEach(pill)).observe(document.body,{subtree:true,attributes:true,attributeFilter:['aria-pressed']});
// the four products: the chosen photo opens, its facts fade in below
function stage(n){keep.s=n;$$('[data-s]').forEach(b=>{if(b.classList.contains('pa'))b.setAttribute('aria-expanded',+b.dataset.s===n)});$$('[data-sd]').forEach(a=>{const y=+a.dataset.sd===n;a.classList.toggle('act',y);a.inert=!y})}
function period(p,go){keep.per=p;$$('[data-per]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.per===p));$$('.tb .pn').forEach(e=>{const x=e.dataset[p];if(e.textContent===x)return;e.textContent=x;if(go&&!still)e.animate([{opacity:0,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:380,easing:'ease-out'})});const a=$$('.tb .pr').map(e=>[e,+e.dataset[p==='m'?'y':'m'],+e.dataset[p]]);if(!go||still)a.forEach(([e,,b])=>e.textContent=eur(b));else roll(a,620)}
function calc(){$$('.ca').forEach(one)}function one(c){const i=$$('input',c);i.forEach(e=>{keep.k[e.dataset.k]=e.value;e.style.setProperty('--p',(e.value-e.min)/(e.max-e.min)*100+'%');e.previousElementSibling.textContent='ve'.includes(e.dataset.k)?eur(+e.value):e.dataset.k==='h'?String(+e.value).replace('.',t(',','.',','))+t('\u00a0h','\u00a0h','\u00a0ч'):e.value});if(c.dataset.mode==='b'||c.parentNode.dataset.mode==='b'){const {m,h,e}=keep.k;$('[data-res]',c).textContent=eur(m*h*e);const d=Math.ceil(390/e);$('[data-pay]',c).textContent=t(`Plāns par 390 € atmaksājas, ja mēnesī ietaupa ${d} h tukšas vietas.`,`The 390 € plan pays off once it saves ${d} empty ${d===1?'hour':'hours'} a month.`,`План за 390 € окупается, если сберечь ${d} ч простоя в месяц.`);return}const {z,v,k}=keep.k,s=z*52/12*v*k/10,d=Math.ceil(99/v);$('[data-res]',c).textContent=eur(s<100?Math.round(s/5)*5:Math.round(s/10)*10);
  $('[data-pay]',c).textContent=t(`Asistents 99 € mēnesī atmaksājas ar ${d===1?'vienu noķertu darbu':d+' noķertiem darbiem'}.`,`The assistant at 99 € a month pays off with ${d===1?'one caught job':d+' caught jobs'}.`,`Ассистент за 99 € в месяц окупается, если поймать ${d===1?'одну работу':d<5?d+' работы':d+' работ'}.`).replace('99 €','99\u00a0€')}
// day or night: the whole page, and on the small companies page the photo too
function daynight(d,go){keep.dn=d;const h=$('.ph');if(h&&go&&!still)$('.deck',h).classList.add('go');document.body.classList.toggle('dark',d==='n');document.documentElement.classList.toggle('nt',d==='n');if(h)h.dataset.dn=d;$$('button[data-dn]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.dn===d))}
function size(x){keep.tx=x;document.documentElement.classList.toggle('big',x==='l');$$('[data-tx]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.tx===x))}
// the small glass sidebar
const plain=x=>x.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
function pan(k,quiet){keep.pan=k;$$('.pan').forEach(p=>{p.hidden=p.id!=='pan-'+k;p.classList.toggle('still',!!quiet)});$$('[data-pan]').forEach(b=>b.setAttribute('aria-expanded',b.dataset.pan===k));if(k==='find'&&!quiet&&matchMedia('(hover:hover)').matches)$('[data-find]').focus()}
function find(v){const w=plain(v).split(/\s+/).filter(Boolean);let n=0;$$('#pan-find li').forEach(l=>{const x=plain(l.textContent+' '+l.dataset.k),ok=w.length?w.every(q=>x.includes(q)):'f'in l.dataset;l.hidden=!ok;n+=ok});$('.none').hidden=n>0}
// go to a place on this page by its name: a product, a trade (t3), a question (q2) or a section
function go(h,quick){const b={behavior:quick||still?'instant':'smooth',block:'start'};let e,x;if((h==='small'||h==='big')&&$('.pgw')){page(h[0]);e=$('#prices')}else if(['sms','ai','eng'].includes(h)&&$('.tb')){page('s');choose(h,!quick);e=$('#prices')}else if(/^t\d+$/.test(h)&&$(`[data-t="${h.slice(1)}"]`)){$('[data-job]').value='';job('');trade(+h.slice(1),!quick);e=$('#trades')}else e=document.getElementById(h);if(!e)return;if(x=e.closest('[data-px]'))page(x.dataset.px);if(e.tagName==='DETAILS'){e.open=true;b.block='center'}e.scrollIntoView(b);return 1}
// the shift: tap a person, three phones ring, the first yes takes the seat
let turn=0,sh=0;async function sick(b){const s=b.closest('.shift');if(s.classList.contains('busy'))return;s.classList.add('busy','ring');const me=++sh,ok=()=>me===sh&&s.isConnected,W=s.dataset.s.split('|'),pool=s.dataset.pool.split('|'),c=$('.calls',s),w=still?0:1;
  b.classList.add('out');$('small',b).textContent=W[5];const p=[0,1,2].map(x=>pool[(turn+x)%pool.length]),yes=turn%3===0?2:turn%3===1?0:1;turn++;c.innerHTML='';await wait(450*w);if(!ok())return;
  const el=p.map((n,x)=>{const e=document.createElement('p');e.style.animationDelay=x*90+'ms';e.append(n);const m=document.createElement('small');m.textContent=W[0]+'…';e.append(m);c.append(e);return e});await wait(1500*w);if(!ok())return;
  const o=[0,1,2].filter(x=>x!==yes);$('small',el[o[0]]).textContent=W[1];await wait(900*w);if(!ok())return;$('small',el[yes]).textContent=W[3];el[yes].classList.add('yes');$('small',el[o[1]]).textContent=W[4];s.classList.remove('ring');await wait(700*w);if(!ok())return;
  b.classList.remove('out');b.classList.add('new');$('span',b).textContent=p[yes];$('small',b).textContent=W[3];await wait(600*w);if(!ok())return;const m=document.createElement('p');m.className='boss';const l=document.createElement('small');l.textContent=s.dataset.boss;m.append(l,s.dataset.done.replace('{n}',p[yes]));el[o[0]].remove();c.append(m);$('[data-reset]',s).hidden=false}
const seat=$('.shift')?.cloneNode(true);function reset(){sh++;$('.shift').replaceWith(seat.cloneNode(true))}
function start(){if($('[data-tv]'))trade(keep.t);if($('.pa'))stage(keep.s);tbs().forEach(b=>{choose(b.dataset.on);fit.observe(b)});period(keep.per);$$('.seg').forEach(x=>segs.observe(x));calc();partner();daynight(keep.dn);size(keep.tx)}
// partner page: plus and minus at every product, then the sum
const EURO=n=>{const x=n.toFixed(2).replace(/\.00$/,'');return t(x.replace('.',','),x,x.replace('.',','))+'\u00a0€'};
function partner(b){const r=$$('[data-prod]');if(!r.length)return;let m=0;r.forEach(e=>{const o=$('output',e);let n=+o.textContent;if(b&&e.contains(b))n=Math.max(0,Math.min(50,n+(+b.dataset.step)));o.textContent=n;$('[data-step="-1"]',e).disabled=!n;m+=n*e.dataset.prod*.2});$('[data-pm]').textContent=EURO(m);$('[data-py]').textContent=EURO(m*12)}
async function copy(b){const x=$('#msg').textContent,s=$('span',b);try{await navigator.clipboard.writeText(x)}catch{const r=document.createRange();r.selectNodeContents($('#msg'));getSelection().removeAllRanges();getSelection().addRange(r);if(!document.execCommand('copy'))return}s.textContent=b.dataset.b;setTimeout(()=>s.textContent=b.dataset.a,1900)}
document.addEventListener('click',e=>{const q=s=>e.target.closest(s);let b;
  if((b=q('a[href^="#"]'))&&go(b.getAttribute('href').slice(1)))e.preventDefault();
  if(b=q('[data-pan]')){pan(keep.pan===b.dataset.pan?null:b.dataset.pan);return}
  if(keep.pan&&(!q('.pan')||q('.pan a')))pan(null);
 
  if(b=q('[data-l]')){store('gudrex-lang',b.dataset.l);try{sessionStorage.setItem('gudrex-y',scrollY)}catch{}}
  else if(b=q('[data-step]'))partner(b);else if(b=q('[data-copy]'))copy(b);
  else if(b=q('.burger')){const o=document.body.classList.toggle('menu');b.setAttribute('aria-expanded',o)}
  else if(b=q('[data-t]')){trade(+b.dataset.t,1);if(innerWidth<760)$('.tv').scrollIntoView({block:'start',behavior:still?'instant':'smooth'})}else if(b=q('.nb')){const d=b.closest('.ni');if(!d.classList.contains('open'))trade(+$('[data-t]',d).dataset.t,1)}else if(b=q('[data-per]'))period(b.dataset.per,1);else if(b=q('button[data-dn]')){daynight(b.dataset.dn,1);store('gudrex-dn',b.dataset.dn)}else if(b=q('[data-tx]')){size(b.dataset.tx);store('gudrex-tx',b.dataset.tx)}else if(b=q('[data-hear]'))hear(b);
  else if(b=q('[data-more]')){const o=b.getAttribute('aria-expanded')!=='true';b.setAttribute('aria-expanded',o);b.textContent=o?b.dataset.b:b.dataset.a;$$('.more',b.closest('.pg')).forEach((r,q)=>{r.hidden=!o;if(o&&!still)r.animate([{opacity:0},{opacity:1}],{duration:420,delay:q%6*50,fill:'backwards'})})}else if(b=q('[data-pg]'))page(b.dataset.pg,1);else if(b=q('.pa'))stage(+b.dataset.s);
  if(b=q('[data-shot]'))shot(+b.dataset.shot,1);
  if(b=q('[data-reset]'))reset();else if(b=q('[data-p]'))sick(b);
  else if(b=q('.pick [data-c],thead [data-c]'))choose(b.dataset.c,1);
  if(q('.top nav a')||(document.body.classList.contains('menu')&&!q('.top'))){document.body.classList.remove('menu');$('.burger').setAttribute('aria-expanded',false)}});
document.addEventListener('input',e=>{if(e.target.dataset.k)calc();if('find'in e.target.dataset)find(e.target.value);if('job'in e.target.dataset){const h=job(e.target.value);if(e.target.value.trim()&&h[0]&&!h.includes($('[data-t][aria-pressed=true]')))trade(+h[0].dataset.t,1)}});
// forms go to Formspree and from there to the inbox; on any other address than the real one nothing is sent
const REAL=/(^|\.)(gudrex|2folddigital)\.com$/.test(location.hostname),SUBJECT={home:'Ziņa no gudrex.com',all:'Pieteikums, gudrex.com/pakalpojumi',partner:'Partneris, gudrex.com/partneri',order:'Īpašais pasūtījums, gudrex.com'};
document.addEventListener('submit',async e=>{e.preventDefault();const f=e.target,s=$('.said',f),btn=$('button.b',f),bad=$$('[required]',f).filter(x=>{const n=!x.value.trim()||!x.checkValidity();x.classList.toggle('bad',n);return n});if(bad.length){s.textContent=s.dataset.need;return bad[0].focus()}
  const d={};for(const [k,v] of new FormData(f))if(v)d[k]=d[k]?d[k]+', '+v:v;if(d._gotcha||btn.disabled)return;btn.disabled=true;s.textContent=s.dataset.wait;const c=$('.chosen',f);
  try{if(REAL){const r=await fetch('https://formspree.io/f/meaqzjra',{method:'POST',headers:{Accept:'application/json','Content-Type':'application/json'},body:JSON.stringify({_subject:SUBJECT[f.dataset.form],...d,...(c?{plan:c.textContent}:{}),language:lang})});if(!r.ok)throw 0}else await wait(500);f.reset();s.textContent=s.dataset.ok+(REAL?'':' (test)')}catch{s.textContent=s.dataset.err}btn.disabled=false});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&keep.pan){const k=keep.pan;pan(null);$(`[data-pan=${k}]`).focus()}if(e.key==='Enter'&&'job'in e.target.dataset&&innerWidth<760){e.target.blur();$('.tv').scrollIntoView({block:'start',behavior:'smooth'})}if(e.key==='Enter'&&'find'in e.target.dataset){const a=$('#pan-find li:not([hidden]) a');if(a)a.click()}if(e.key==='Escape'&&document.body.classList.contains('menu')){document.body.classList.remove('menu');$('.burger').focus()}});
// his eye follows the pointer
if(!still&&matchMedia('(hover:hover)').matches)addEventListener('pointermove',e=>{for(const g of $$('.alive')){const r=g.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight||!r.width)continue;const x=e.clientX-r.left-r.width*.46,y=e.clientY-r.top-r.height*.36,d=Math.hypot(x,y)||1,k=Math.min(1,d/220);$('.look',g).style.transform=`translate(${(x/d*15*k-6*(x<0?-1:0)).toFixed(1)}px,${(y/d*17*k).toFixed(1)}px)`}},{passive:true});
// start screen: the photo changes slowly, the side bar waits until the photo has been scrolled past
let sn=0,st=0;async function shot(n,by){clearTimeout(st);const a=$$('.ims img'),im=a[n];if(a.length<2)return;if(!im.src)im.src=im.dataset.src;try{await im.decode()}catch{}sn=n;a.forEach(x=>x.classList.toggle('on',x===im));$$('[data-sm]').forEach(x=>x.classList.toggle('on',+x.dataset.sm===n));$$('[data-shot]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.shot===n));$('.who').style.setProperty('--d',by?'12s':'6.5s');if(!still)st=setTimeout(()=>shot((sn+1)%a.length),by?12000:6500)}
if($('.who')&&!still)st=setTimeout(()=>shot(1),6500);
if($('#start')){document.body.classList.add('athero');new IntersectionObserver(([e])=>document.body.classList.toggle('athero',e.isIntersecting),{rootMargin:'-55% 0px 0px 0px'}).observe($('#start'))}
start();const hs=location.hash.slice(1);if(hs)setTimeout(()=>go(hs,1),80);else try{const y=sessionStorage.getItem('gudrex-y');sessionStorage.removeItem('gudrex-y');if(y)scrollTo({top:+y,behavior:'instant'})}catch{}
}

{
// ---------- 1 Jan 2027: order of movement, living numbers, light under the pointer. Nothing here is needed to read or use the page.
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],still=matchMedia('(prefers-reduced-motion:reduce)').matches,EASE='cubic-bezier(.2,.8,.2,1)';
$$('.jump a').forEach((a,n)=>a.style.setProperty('--n',n));

// a number counts up to what is already written there
const counting=new WeakSet;
function count(e,ms=1100,from=0){const x=e.textContent,m=x.match(/\d+/);if(still||!m||/\d[.,]\d/.test(x)||counting.has(e))return;counting.add(e);const to=+m[0],s=performance.now(),w=n=>x.replace(/\d+/,n);e.textContent=w(from);const end=()=>{if(!counting.has(e))return;counting.delete(e);e.textContent=x};
  const f=now=>{if(!counting.has(e))return;const d=Math.min(1,Math.max(0,(now-s)/ms));if(d===1)return end();e.textContent=w(Math.round(from+(to-from)*(1-(1-d)**4)));requestAnimationFrame(f)};requestAnimationFrame(f);setTimeout(end,ms+300)}
function stat(s){const n=$('strong',s),d=$('.dots .lit',s);if(n)count(n);if(d&&!still)d.animate([{clipPath:'inset(0 100% 0 0)'},{clipPath:'inset(0)'}],{duration:1300,easing:EASE})}
// the small Pults screen: bars grow, rows arrive, the numbers count, the empty place gets filled
function screen(m){if(still||m.dataset.on)return;m.dataset.on=1;const r=$$('li',m),b=$$('.hrs i,.crew i',m);b.forEach((e,n)=>e.animate([{transform:e.parentNode.className==='hrs'?'scaleY(0)':'scale(0)'},{transform:'none'}],{duration:620,delay:120+n*55,easing:EASE,fill:'backwards'}));
  r.forEach((l,n)=>{const d=420+n*190;l.animate([{opacity:0,transform:'translateY(10px)'},{opacity:1,transform:'none'}],{duration:520,delay:d,easing:EASE,fill:'backwards'});setTimeout(()=>{const v=$('b',l);if(/^\d+$/.test(v.textContent))count(v,800)},d)});
  const w=$('.w[data-then]',m);if(w)setTimeout(()=>{const v=$('b',w);v.animate([{opacity:0},{opacity:1}],{duration:400});v.textContent=w.dataset.then;w.classList.add('done');$('.crew',m)?.classList.add('full')},3400)}
function ticks(r){if(!still)$$('.ck path',r).forEach((p,n)=>p.animate([{strokeDasharray:'24 24',strokeDashoffset:24},{strokeDasharray:'24 24',strokeDashoffset:0}],{duration:420,delay:180+n*70,easing:'ease-out',fill:'backwards'}))}
// one call: the ball visits the four moments, later it follows the pointer
const tl=$('.tl2');let ball;
function to(l){ball.style.transform=`translateY(${l.offsetTop+parseFloat(getComputedStyle(l).paddingTop)+7}px)`}
if(tl){ball=document.createElement('i');ball.className='run';ball.setAttribute('aria-hidden','true');tl.append(ball);to($('li',tl));if(!still)tl.classList.add('wait');addEventListener('resize',()=>to($('li.here',tl)||$('li',tl)));tl.addEventListener('pointerover',e=>{const l=e.target.closest('li');if(l&&!tl.classList.contains('wait'))to(l)})}
function call(){const a=$$('li',tl);a.forEach((l,n)=>setTimeout(()=>{a.forEach(x=>x.classList.remove('here'));l.classList.add('seen','here');to(l);if(n===a.length-1)setTimeout(()=>tl.classList.remove('wait'),600)},n*820))}
// the real loudness of the example call, drawn as bars
const hear=$('[data-hear]');if(hear){const w=document.createElement('span');w.className='wave';w.setAttribute('aria-hidden','true');const N=48,k=VOICE.length/N;for(let n=0;n<N;n++){const a=[...VOICE.slice(Math.floor(n*k),Math.floor((n+1)*k))].map(Number),v=Math.max(...a)*.6+a.reduce((x,y)=>x+y,0)/a.length*.4,i=document.createElement('i');i.style.setProperty('--h',(.08+.92*Math.min(1,v/7)).toFixed(2));w.append(i)}hear.after(w);const b=[...w.children];GX.wave=p=>b.forEach((e,n)=>e.classList.toggle('p',n/N<p))}
// the calculator's big number rolls like a meter: every digit is its own wheel, the ones move first and the rest follow.
// The idea comes from "Rolling counter" on bencho.dev (MIT); the code here is our own. The lamp bar shows the price of the plan next to it
$$('[data-res]').forEach(r=>{const o=$('strong',r.parentNode),c=$('.cmp',r.parentNode),price=r.closest('#calcb')?390:99,num=()=>+r.textContent.replace(/\D/g,''),sep=document.documentElement.lang==='en'?',':'\u00a0',now=()=>performance.now();
  const wheel='<i class="odo-mw">'+[...'01234567890'].map(d=>'<b>'+d+'</b>').join('')+'</i>';o.classList.add('odo-mt');o.innerHTML='<i class="odo-ma"></i>'+[5,4,3,2,1,0].map(n=>'<i class="odo-mc">'+wheel+'</i>'+(n===3?'<i class="odo-mp">'+sep+'</i>':'')).join('')+'<i class="odo-ma"></i>';
  const [L,R]=$$('.odo-ma',o),P=$('.odo-mp',o),W=$$('.odo-mc',o).reverse().map(el=>({el,w:el.firstChild,pos:0,vel:0,goal:0,next:0,due:0}));let raf=0;const size=()=>{const w=W[0].w.offsetWidth;if(w)o.style.setProperty("--cw",(w/parseFloat(getComputedStyle(o).fontSize)).toFixed(4)+"em")};size();document.fonts&&document.fonts.ready.then(size);
  const paint=()=>W.forEach(x=>{x.w.style.transform='translateY('+(-(((x.pos%10)+10)%10)/11*100).toFixed(3)+'%)'});
  const run=()=>{if(raf)return;let was=0;const f=t=>{const dt=was?Math.min(2.5,Math.max(0,(t-was)/16.67)):1;was=t;let busy=0;for(const x of W){if(x.due){if(x.due<=now()){x.goal=x.next;x.due=0}else busy=1}
      const gap=x.goal-x.pos;if(Math.abs(gap)>14)x.pos+=Math.trunc((gap-Math.sign(gap)*5)/10)*10; // whole turns nobody would see
      x.vel=(x.vel+(x.goal-x.pos)*.1*dt)*.62**dt;x.pos+=x.vel*dt;if(Math.abs(x.goal-x.pos)<.004&&Math.abs(x.vel)<.004){x.pos=x.goal;x.vel=0}else busy=1}paint();raf=busy?requestAnimationFrame(f):0};raf=requestAnimationFrame(f)};
  const go=at=>{const v=num(),s=r.textContent,len=String(v).length;c.style.setProperty('--v',Math.min(100,price/Math.max(v,1)*100)+'%');L.textContent=s.match(/^\D*/)[0];R.textContent=s.match(/\D*$/)[0];P.classList.toggle('odo-on',len>3);
    W.forEach((x,n)=>{x.el.classList.toggle('odo-on',n<len);const to=Math.floor(v/10**n);if(at===0||still){x.pos=x.goal=x.next=to;x.vel=x.due=0}else if(x.next!==to){x.next=to;x.due=x.due||now()+n*38}});at===0||still?paint():run()};
  o.wake=()=>{if(still)return;W.forEach((x,n)=>{x.pos=x.goal=x.vel=0;x.due=now()+260+n*80});paint();run()};go(0);new MutationObserver(go).observe(r,{childList:true,characterData:true,subtree:true})});

// ---------- arrival: what comes into view arrives one after another, never all at once
if(!still&&'IntersectionObserver'in window){const LIST='section:not(.shot) h2,.hd .lead,.say,.ab1 .lead,.ab .lead,.ol .lead,.ht>.lead,.ht>.cta,.why h3,.st,.cp,.cl2 .cta,.pick2 a,.facts,.show .pans,.dets,.jl .fi,.nl,.tv,.pgs,.bar,.tb,.pu,.ca label,.res,.steps li,.shift,.morn>div,.rl dl,.deckx,.trio figure,.ol li,.of,.anp,.tl4,.d24-o,.d24-s,.jh .lead,.ask details,.wr>p,.wr form,.num>*,.ptb,.ps,.ms';
  let free=0;const H=innerHeight,all=$$(LIST).filter(e=>!e.closest('.doc')&&!e.closest('.dets')||e.matches('.dets')).filter(e=>!e.parentElement.closest(LIST)),soon=new Set(all.filter(e=>{const r=e.getBoundingClientRect();return !r.height||r.top>H*.92}));soon.forEach(e=>e.style.opacity=0);
  const lead=e=>{e.matches('.st')&&stat(e);e.matches('.pu')&&screen($('.mini',e));e.matches('.res')&&$('.odo-mt',e)?.wake();if(e.matches('.dets')){const a=$('.act',e);if($('.st',a))stat($('.st',a));if($('.mini',a))screen($('.mini',a))}e.matches('.tb')&&ticks($('.inv',e).offsetWidth?$('.inv',e):$('.base .on',e));
    e.matches('.steps li')&&e.animate([{clipPath:'inset(48% 0 48% 0 round 3px)'},{}],{duration:800,easing:EASE,pseudoElement:'::before'});if(e.matches('.facts,.rl dl'))[...e.children].forEach((x,n)=>x.animate([{opacity:0,transform:'translateY(12px)'},{opacity:1,transform:'none'}],{duration:600,delay:160+n*85,easing:EASE,fill:'backwards'}));e.matches('.num>strong')&&0};
  const show=(e,now)=>{io.unobserve(e);if(!soon.delete(e))return;if(now){e.style.opacity='';return}const t=performance.now(),at=Math.min(Math.max(free,t),t+420);free=at+95;setTimeout(()=>{e.style.opacity='';if(e.tagName==='H2'){e.classList.add('wipe');e.addEventListener('animationend',()=>e.classList.remove('wipe'),{once:true})}else e.animate([{opacity:0,transform:`translateY(${e.matches('.pick2 a,.pans,.tb,.of,.shift,.cp,.tv')?34:20}px)`},{opacity:1,transform:'none'}],{duration:850,easing:EASE});lead(e)},at-t)};
  const io=new IntersectionObserver(x=>x.sort((a,b)=>a.boundingClientRect.top-b.boundingClientRect.top||a.boundingClientRect.left-b.boundingClientRect.left).forEach(({target:e,isIntersecting:y,boundingClientRect:r})=>{if(y)show(e);else if(r.height&&r.bottom<0)show(e,1)})||past(),{rootMargin:'0px 0px -9% 0px'});const past=()=>soon.forEach(e=>{const r=e.getBoundingClientRect();if(r.height&&r.bottom<0)show(e,1)});soon.forEach(e=>io.observe(e));let tm=0;addEventListener('scroll',()=>{clearTimeout(tm);if(soon.size)tm=setTimeout(past,160)},{passive:true});
  all.filter(e=>!soon.has(e)).forEach(lead);
  addEventListener('beforeprint',()=>soon.forEach(e=>show(e,1)));document.addEventListener('focusin',e=>{const s=e.target.closest?.(LIST);for(let p=s;p;p=p.parentElement?.closest(LIST))show(p,1)});
  if(tl){const o=new IntersectionObserver(([e])=>{if(e.isIntersecting||e.boundingClientRect.bottom<0){o.disconnect();call()}},{rootMargin:'0px 0px -30% 0px'});o.observe(tl)}
  // the shift example plays by itself once, unless the visitor already touched it
  const s0=$('.shift');if(s0){let touched=0,tm;document.addEventListener('click',e=>{if(e.target.closest('.shift'))touched=1},true);const o=new IntersectionObserver(([e])=>{clearTimeout(tm);if(e.isIntersecting)tm=setTimeout(()=>{if(touched)return o.disconnect();o.disconnect();$('.shift [data-p="1"]')?.click()},2200)},{threshold:.6});o.observe(s0)}}
// the chosen product brings its own number and its own screen
document.addEventListener('click',e=>{const p=e.target.closest('.pa');if(p&&!p.dataset.cur){$$('.pa').forEach(x=>delete x.dataset.cur);p.dataset.cur=1;const a=$(`[data-sd="${p.dataset.s}"]`);setTimeout(()=>{if($('.st',a))stat($('.st',a));if($('.mini',a))screen($('.mini',a))},260)}const c=e.target.closest('.base [data-c]');if(c)ticks($$(`.inv td[data-c="${c.dataset.c}"]`).length?{querySelectorAll:s=>$$(`.inv td[data-c="${c.dataset.c}"] ${s}`,c.closest('.tb'))}:document.createElement('i'))});
const p0=$('.pa[aria-expanded=true]');if(p0)p0.dataset.cur=1;

// ---------- pointer: only with a real mouse or trackpad
if(!still&&matchMedia('(hover:hover) and (pointer:fine)').matches){
  const lt=document.createElement('i');lt.className='lt';lt.setAttribute('aria-hidden','true');lt.innerHTML='<b></b>';const spot=lt.firstChild,ON='.facts,.rl dl,.pu,.morn>div,.shift,.of,.ms,.ps,.pick2 a,.pa,.deck,.cp,details[open]',MOVE='.pick2 a,.cp';
  const dark=$$('.warm').map(s=>{const l=document.createElement('i');l.className='hl';l.setAttribute('aria-hidden','true');const im=$('.ims',s);im?im.after(l):s.prepend(l);return{s,l,t:$('.num strong',s),im,x:0,y:0,on:0}});
  let host=null,btn=null,cx=0,cy=0,x=0,y=0,run=0;
  const frame=()=>{run=0;let more=0;const near=(a,b,k)=>{const d=b-a;if(Math.abs(d)>.4)more=1;return a+d*k};
    if(host){const r=host.getBoundingClientRect(),z=r.width/host.offsetWidth||1,tx=(cx-r.left)/z,ty=(cy-r.top)/z;if(lt.fresh){x=tx;y=ty;lt.fresh=0}x=near(x,tx,.2);y=near(y,ty,.2);spot.style.transform=`translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`}
    for(const d of dark)if(d.on){const r=d.s.getBoundingClientRect();if(d.fresh){d.x=cx-r.left;d.y=cy-r.top;d.fresh=0}d.x=near(d.x,cx-r.left,.11);d.y=near(d.y,cy-r.top,.11);d.l.style.transform=`translate(${d.x.toFixed(1)}px,${d.y.toFixed(1)}px)`;if(d.t){const q=d.t.getBoundingClientRect();d.t.style.setProperty('--hx',(d.x+r.left-q.left).toFixed(0)+'px');d.t.style.setProperty('--hy',(d.y+r.top-q.top).toFixed(0)+'px')}if(d.im)d.im.style.translate=`${(-(d.x/r.width-.5)*18).toFixed(1)}px ${(-(d.y/r.height-.5)*14).toFixed(1)}px`}
    if(more)ask()};
  const ask=()=>{if(!run)run=requestAnimationFrame(frame)};
  addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;cx=e.clientX;cy=e.clientY;const q=e.target.closest?.bind(e.target);if(!q)return;
    const h=q(ON);if(h!==host){host=h;if(h){h.prepend(lt);lt.fresh=1;void lt.offsetWidth;lt.classList.add('on')}else lt.classList.remove('on')}
    const m=h&&h.matches(MOVE)?h:null;if(m){const r=m.getBoundingClientRect();m.style.setProperty('--px',((cx-r.left)/r.width*2-1).toFixed(3));m.style.setProperty('--py',((cy-r.top)/r.height*2-1).toFixed(3))}
    for(const d of dark){const on=d.s.contains(e.target);if(on&&!d.on)d.fresh=!d.was,d.was=1;if(on!==!!d.on){d.on=on;d.l.classList.toggle('on',on)}}
    // buttons lean a few pixels towards the pointer
    const b=q('.b');if(b!==btn){if(btn)btn.style.translate='';btn=b}if(b&&!b.disabled){const r=b.getBoundingClientRect(),k=b.offsetWidth>420?0:1,o=b.style.translate.split(' ').map(parseFloat),ox=cx-r.left-r.width/2,oy=cy-r.top-r.height/2;b.style.setProperty('--mx',(cx-r.left)+'px');b.style.setProperty('--my',(cy-r.top)+'px');if(k)b.style.translate=`${(ox/r.width*12).toFixed(1)}px ${(oy/r.height*7).toFixed(1)}px`}
    ask()},{passive:true});
  document.documentElement.addEventListener('pointerleave',()=>{lt.classList.remove('on');host=null;if(btn)btn.style.translate='';btn=null;dark.forEach(d=>{d.on=0;d.l.classList.remove('on')})});
}
}

{
// ---------- the picture of the brand: the edge of a dark planet and one silver ribbon, both drawn live. A still picture (CSS) stands in where WebGL is missing.
const VQ='attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
const FQ=`precision highp float;uniform vec2 r;uniform float t;uniform vec4 o;uniform vec3 ac;uniform vec2 m;uniform float lo;uniform float pw;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){vec2 q=(gl_FragCoord.xy*2.-r)/r.y,c=o.xy,p=q-c;float d=length(p),e=d-o.z,an=atan(p.y,p.x),k=cos(an-o.w-m.x*.16-.1*sin(t*.23));k=max(k,0.);float rim=pow(k,7.),wide=pow(k,2.2);
vec3 hot=mix(ac,vec3(1.),.72),col=vec3(.012,.012,.016);
float out_=step(0.,e);
col+=out_*(ac*(exp(-e*3.2)*.34*rim+exp(-e*11.)*.62*rim)+hot*exp(-e*60.)*.6*rim);
float s=-e/o.z,g=n(p*26.)*.5+n(p*61.)*.3+n(p*130.)*.2;
col+=(1.-out_)*(mix(ac,vec3(.75,.78,.85),.45)*exp(-s*15.)*.5*wide*(.55+.75*g)+ac*exp(-s*55.)*.8*rim);
col+=hot*(1.-smoothstep(0.,2.6/r.y+.0016,abs(e)))*(wide*.25+rim*1.1);
// a thin far orbit
vec2 p2=q-c-vec2(-.34,.16);float e2=abs(length(p2)-o.z*.93);float k2=max(cos(atan(p2.y,p2.x)-o.w-.5),0.);col+=mix(ac,vec3(.8),.4)*(1.-smoothstep(0.,2./r.y+.001,e2))*pow(k2,5.)*.34*lo;
col+=(h(gl_FragCoord.xy+fract(t))-.5)*.013;gl_FragColor=vec4(col*pw,1.);}`;
const VR=`attribute vec2 a;uniform float t,asp,fl;uniform vec4 P[7];uniform float W[7];uniform vec2 m;varying vec3 N;varying vec2 U;varying vec3 Q;
vec4 cp(int i){for(int k=0;k<7;k++)if(k==i)return P[k];return P[6];}float cw(int i){for(int k=0;k<7;k++)if(k==i)return W[k];return W[6];}
vec4 cr(vec4 a,vec4 b,vec4 c,vec4 d,float x){return .5*((2.*b)+(c-a)*x+(2.*a-5.*b+4.*c-d)*x*x+(3.*b-a-3.*c+d)*x*x*x);}
vec4 C(float u){float s=clamp(u,0.,.9999)*4.;int i=int(floor(s));return cr(cp(i),cp(i+1),cp(i+2),cp(i+3),fract(s));}
float WW(float u){float s=clamp(u,0.,.9999)*4.,f=fract(s);int i=int(floor(s));vec4 z=cr(vec4(cw(i)),vec4(cw(i+1)),vec4(cw(i+2)),vec4(cw(i+3)),f);return z.x;}
vec3 S(float u,float v){vec4 c=C(u),c2=C(u+.004),c0=C(u-.004);vec3 T=normalize(c2.xyz-c0.xyz);vec3 n=normalize(vec3(-T.y,T.x,0.));vec3 b=cross(T,n);float w=c.w+fl*(.22*sin(u*5.+t*.42)+.12*sin(u*9.-t*.3))+m.y*.12;vec3 D=n*cos(w)+b*sin(w);vec3 bow=(b*cos(w)-n*sin(w))*(1.-v*v)*.22;float ww=WW(u);return c.xyz+(D*v+bow)*ww+vec3(0.,.018*fl*sin(u*7.+t*.5),0.);}
void main(){float u=a.x,v=a.y;vec3 p=S(u,v),du=S(u+.003,v)-S(u-.003,v),dv=S(u,v+.02)-S(u,v-.02);N=normalize(cross(du,dv));U=a;Q=p;float z=1./(1.-p.z*.16);gl_Position=vec4(p.x*z/asp,p.y*z,-p.z*.3,1.);}`;
const FR=`precision highp float;varying vec3 N;varying vec2 U;varying vec3 Q;uniform vec3 ac;uniform vec2 m;uniform float t,pw,ry;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
void main(){vec3 n=normalize(N);float side=1.-step(0.,n.z);if(n.z<0.)n=-n;vec3 L=normalize(vec3(-.55+m.x*.45,.62+m.y*.3,.55)),H=normalize(L+vec3(0.,0.,1.));
float d=max(dot(n,L),0.),sp=pow(max(dot(n,H),0.),22.),fr=pow(1.-n.z,2.4);
float st=.93+.07*sin(U.y*46.+sin(U.x*9.)*3.);
vec3 silver=mix(vec3(.018,.019,.026),vec3(.46,.48,.54),pow(d,2.6))*st+vec3(.95,.97,1.)*sp*.42+ac*fr*.42;
vec3 deep=mix(vec3(.006,.007,.014),ac*.36,pow(d,2.4))*st+mix(ac,vec3(1.),.35)*sp*.3+ac*fr*.5;
vec3 c=mix(deep,silver,side);float e=1.-abs(U.y);float ed=1.-smoothstep(0.,.035,e);c+=mix(mix(ac,vec3(1.),.62),vec3(.95,.97,1.),side*.6)*ed*(.25+.9*d+.5*fr);c+=mix(ac,vec3(.9),.3)*exp(-e*16.)*.22*(.3+d);
float sw=exp(-pow((U.x-fract(t*.035)*1.5+.25)*9.,2.));c+=mix(ac,vec3(1.),.6)*sw*(ed*1.2+.10);
float f=smoothstep(0.,.14,U.x)*smoothstep(1.,.86,U.x);c+=(h(gl_FragCoord.xy)-.5)*.014;gl_FragColor=vec4(c*pw,1.)*f;}`;
// shapes: o = planet [x from right edge, y, radius, angle of the light], p = points of the ribbon [x from right edge, y, depth, twist], w = its width. n = for narrow screens
const SH={
 home:{o:[.42,-1.28,1.78,2.28],lo:1,p:[[.9,1.7,0,.2],[.28,1.16,0,.5],[-.5,.62,.1,1.25],[-.98,-.06,.25,2.2],[-.62,-.66,.5,3.3],[.1,-.62,.2,4.2],[.8,-.1,0,4.6]],w:[.3,.3,.25,.19,.27,.36,.4],
  n:{o:[.5,-2.05,1.62,1.95],lo:1,p:[[.9,1.3,0,.2],[.42,.62,0,.6],[-.1,.1,.1,1.25],[-.55,-.34,.25,2.2],[-.3,-.78,.5,3.3],[.3,-.72,.2,4.2],[.9,-.3,0,4.6]],w:[.2,.2,.16,.13,.18,.24,.3]}},
 low:{o:[.1,-3.5,3.75,1.86],lo:.6,p:[[1.3,1.9,0,.3],[.65,1.3,0,.6],[-.05,.5,.1,1.5],[-.72,.18,.3,2.6],[-1.4,-.42,.2,3.6],[-2.1,-1.25,0,4.3],[-2.8,-2,0,4.6]],w:[.5,.48,.4,.24,.34,.46,.5],
  n:{o:[.3,-2.72,2.05,1.95],lo:.4,p:[[.9,1.9,0,.2],[.5,1.35,0,.5],[.12,.86,.1,1.3],[-.12,.42,.3,2.3],[.12,.0,.5,3.3],[.5,.06,.2,4.2],[1,.4,0,4.6]],w:[.22,.22,.17,.12,.17,.22,.26]}},
 band:{o:[.42,-3.4,3.75,1.98],lo:.5,p:[[1.3,1.9,0,.2],[.45,1.3,0,.5],[-.25,.55,.1,1.3],[-.62,-.2,.3,2.3],[-.2,-.82,.5,3.3],[.5,-.7,.2,4.2],[1.2,-.1,0,4.6]],w:[.4,.4,.34,.25,.36,.46,.5],
  n:{o:[.3,-2.62,2.1,1.9],lo:.4,p:[[1.2,1.2,0,.2],[.62,.55,0,.5],[.16,.02,.1,1.3],[-.1,-.42,.3,2.3],[.14,-.82,.5,3.3],[.5,-.7,.2,4.2],[1,-.3,0,4.6]],w:[.2,.2,.16,.12,.17,.22,.26]}}};
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
document.querySelectorAll('canvas[data-rb]').forEach(cv=>{const gl=cv.getContext('webgl',{antialias:true,alpha:false,depth:true,powerPreference:'low-power'});if(!gl)return;
  const sh=(ty,s)=>{const x=gl.createShader(ty);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(x));return x},pr=(v,f)=>{const p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,v));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,f));gl.bindAttribLocation(p,0,'a');gl.linkProgram(p);const c={},u=k=>c[k]??=gl.getUniformLocation(p,k);return{p,u}};
  let A,B;try{A=pr(VQ,FQ);B=pr(VR,FR)}catch(e){console.warn('ribbon',e.message);return}
  const NU=260,NV=26,vs=[],ix=[];for(let i=0;i<=NU;i++)for(let j=0;j<=NV;j++)vs.push(i/NU,j/NV*2-1);for(let i=0;i<NU;i++)for(let j=0;j<NV;j++){const k=i*(NV+1)+j;ix.push(k,k+1,k+NV+1,k+1,k+NV+2,k+NV+1)}
  const q=gl.createBuffer(),b=gl.createBuffer(),x=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,q);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(vs),gl.STATIC_DRAW);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,x);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(ix),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.clearColor(0,0,0,1);
  let seen=false,raf=0,last=0,mx=0,my=0,tx=0,ty=0,ac=[.44,.61,1],t0=Math.random()*20,T=t0,shown=0;
  const colour=()=>{const c=getComputedStyle(cv).getPropertyValue('--ac').trim().match(/[\da-f]{2}/gi);if(c)ac=c.slice(0,3).map(h=>(parseInt(h,16)/255)**1.25)};colour();
  const size=()=>{const d=Math.min(devicePixelRatio||1,innerWidth<760?2:1.5),w=Math.round(cv.clientWidth*d),h=Math.round(cv.clientHeight*d);if(w&&h&&(cv.width!==w||cv.height!==h)){cv.width=w;cv.height=h}};
  const draw=()=>{size();const w=cv.width,h=cv.height,asp=w/h,base=SH[cv.dataset.rb],s=asp<1.02?base.n:base,pw=still?1:Math.min(1,shown);gl.viewport(0,0,w,h);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
    gl.useProgram(A.p);gl.disable(gl.DEPTH_TEST);gl.disable(gl.BLEND);gl.bindBuffer(gl.ARRAY_BUFFER,q);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);gl.uniform2f(A.u('r'),w,h);gl.uniform1f(A.u('t'),T);gl.uniform4f(A.u('o'),asp+s.o[0],s.o[1],s.o[2],s.o[3]);gl.uniform3fv(A.u('ac'),ac);gl.uniform2f(A.u('m'),mx,my);gl.uniform1f(A.u('lo'),s.lo);gl.uniform1f(A.u('pw'),pw);gl.drawArrays(gl.TRIANGLES,0,3);
    gl.useProgram(B.p);gl.enable(gl.DEPTH_TEST);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);gl.uniform1f(B.u('t'),T);gl.uniform1f(B.u('asp'),asp);gl.uniform1f(B.u('fl'),1);gl.uniform2f(B.u('m'),mx,my);gl.uniform3fv(B.u('ac'),ac);gl.uniform1f(B.u('pw'),pw);gl.uniform4fv(B.u('P'),s.p.flatMap(p=>[asp+p[0],p[1],p[2],p[3]]));gl.uniform1fv(B.u('W'),s.w);gl.drawElements(gl.TRIANGLES,ix.length,gl.UNSIGNED_SHORT,0)};
  const loop=n=>{raf=0;if(!seen||document.hidden||cv.dataset.off)return;if(n-last>31){const d=Math.min(.05,(n-last)/1000);last=n;T+=d;shown+=d/1.4;mx+=(tx-mx)*.05;my+=(ty-my)*.05;draw()}raf=requestAnimationFrame(loop)},go=()=>{if(still)return draw();if(!raf){last=performance.now();raf=requestAnimationFrame(loop)}};
  cv.classList.add('live');GX.rb=GX.rb||[];GX.rb.push({colour(){colour();draw()},at(x){T=x;shown=1;draw()}});
  new IntersectionObserver(([e])=>{seen=e.isIntersecting;if(seen)go()}).observe(cv);new ResizeObserver(()=>{if(seen)draw()}).observe(cv);document.addEventListener('visibilitychange',()=>{if(!document.hidden&&seen)go()});
  cv.addEventListener('webglcontextlost',e=>{e.preventDefault();cv.dataset.off=1;cv.classList.remove('live')});
  if(!still&&matchMedia('(hover:hover) and (pointer:fine)').matches)addEventListener('pointermove',e=>{tx=e.clientX/innerWidth*2-1;ty=1-e.clientY/innerHeight*2},{passive:true})});
}

{
// ---------- 1 Jan 2027: clear glass that bends what is behind it, the call you slide to answer, the day you drag through
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],still=matchMedia('(prefers-reduced-motion:reduce)').matches,NS='http://www.w3.org/2000/svg';
// Only Chromium can bend a backdrop (Chrome, Opera, Edge, Android). Others keep the blurred glass from the style sheet.
const can=(navigator.userAgentData?.brands||[]).some(b=>/Chromium/.test(b.brand))&&!matchMedia('(prefers-reduced-transparency:reduce)').matches;let box,n=0;
function lens(el,o){if(!can||!el)return;if(!box){box=document.createElementNS(NS,'svg');box.setAttribute('width',0);box.setAttribute('height',0);box.setAttribute('aria-hidden','true');box.style.cssText='position:absolute;pointer-events:none';document.body.append(box)}
  const f=document.createElementNS(NS,'filter'),id='lens'+n++;f.id=id;box.append(f);let was='';
  const draw=()=>{const w=el.offsetWidth,h=el.offsetHeight,k=w+'x'+h;if(!w||!h||k===was)return;was=k;const R=Math.min(parseFloat(getComputedStyle(el).borderTopLeftRadius)||0,h/2,w/2),c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d'),d=x.createImageData(w,h),a=d.data;
    for(let j=0,q=0;j<h;j++)for(let i=0;i<w;i++,q+=4){const px=i+.5-w/2,py=j+.5-h/2,ax=Math.abs(px)-w/2+R,ay=Math.abs(py)-h/2+R,ox=Math.max(ax,0),oy=Math.max(ay,0),l=Math.hypot(ox,oy),s=Math.max(0,1+(l+Math.min(Math.max(ax,ay),0)-R)/o.edge),v=s*s*s*(3-2*s);let nx=0,ny=0;if(l){nx=ox/l*Math.sign(px);ny=oy/l*Math.sign(py)}else if(ax>ay)nx=Math.sign(px);else ny=Math.sign(py);const z=o.zoom||0;a[q]=128-(nx*v+z*px/w*2)*127;a[q+1]=128-(ny*v+z*py/h*2)*127;a[q+2]=128;a[q+3]=255}
    x.putImageData(d,0,0);for(const[p,v]of Object.entries({x:0,y:0,width:w,height:h,filterUnits:'userSpaceOnUse',primitiveUnits:'userSpaceOnUse','color-interpolation-filters':'sRGB'}))f.setAttribute(p,v);
    f.innerHTML=`<feImage href="${c.toDataURL()}" x="0" y="0" width="${w}" height="${h}" result="m"/><feGaussianBlur in="SourceGraphic" stdDeviation="${o.blur}" result="s"/><feDisplacementMap in="s" in2="m" scale="${o.pull*2}" xChannelSelector="R" yChannelSelector="G"/>`;el.style.setProperty('--lens',`url(#${id})`);el.classList.add('bends')};
  let t;draw();new ResizeObserver(()=>{clearTimeout(t);t=setTimeout(draw,120)}).observe(el)}
lens($('.top'),{edge:26,pull:26,blur:3});$$('.sc .b.gh').forEach(e=>lens(e,{edge:15,pull:12,blur:2.4}));$$('.jump a').forEach(e=>lens(e,{edge:13,pull:12,blur:1.6}));

// ---------- the call: slide to answer, hear Gudrex, get the text
const P=$('.anp');if(P){const sl=$('.sl',P),th=$('.sl-k',sl),words=$('.ans-w',P),clock=$('.ans-c',P),steps=$$('.tl4 li'),LEN=14.16,wave=$('.ans-v',P);lens(th,{edge:17,pull:15,blur:.3});
  for(let i=0;i<56;i++){const k=VOICE.length/56,a=[...VOICE.slice(Math.floor(i*k),Math.floor((i+1)*k))].map(Number),e=document.createElement('i');e.style.setProperty('--h',(.07+.93*Math.min(1,(Math.max(...a)*.6+a.reduce((x,y)=>x+y,0)/a.length*.4)/7)).toFixed(2));wave.append(e)}
  const text=words.textContent.trim().split(/\s+/);words.textContent='';const ws=text.map((w,i)=>{const s=document.createElement('span');s.textContent=w;words.append(s,i<text.length-1?' ':'');return s}),bars=[...wave.children];
  let au,raf,x=0,max=1,down=null,me=0;
  const put=(v,soft)=>{x=Math.max(0,Math.min(max,v));sl.classList.toggle('soft',!!soft);sl.style.setProperty('--x',x+'px');sl.style.setProperty('--k',(x/max).toFixed(3))},room=()=>{max=Math.max(1,sl.clientWidth-th.offsetWidth-12)};
  const at=k=>{const held=P.contains(document.activeElement);P.dataset.st=k;const q={ring:1,talk:2,text:3,miss:1}[k];steps.forEach((l,i)=>l.classList.toggle('seen',i<q));$$('[data-in]',P).forEach(e=>{e.inert=!e.dataset.in.split(' ').includes(k)});if(held)(k==='ring'?th:$(`.ans-b [data-in~=${k}]`,P)).focus({preventScroll:true})};
  const quiet=()=>{me++;cancelAnimationFrame(raf);if(au){au.pause();au.currentTime=0}};
  const done=()=>{quiet();at('text');const k=me;setTimeout(()=>{if(k===me)steps[3].classList.add('seen')},still?0:1500)};
  const again=()=>{quiet();room();at('ring');put(0,1)};
  async function answer(){quiet();const k=me;room();put(max,1);at('talk');au=au||new Audio('/assets/gx/garage.mp3');let mute=0;const s0=performance.now();try{await au.play()}catch{mute=1}if(k!==me){if(!mute)au.pause();return}
    const f=()=>{if(k!==me)return;const c=mute?(performance.now()-s0)/1000:au.currentTime,p=Math.min(1,c/LEN);ws.forEach((w,i)=>w.classList.toggle('wd',i/ws.length<p*1.03));bars.forEach((b,i)=>b.classList.toggle('p',i/bars.length<p));const t='0:'+String(Math.floor(c)).padStart(2,'0');if(clock.textContent!==t)clock.textContent=t;if(p>=.995||!mute&&au.ended)return done();raf=requestAnimationFrame(f)};f();
    // a hidden tab stops drawing, the end of the sound still moves the story on
    au.onended=()=>{if(k===me)done()}}
  room();at('ring');addEventListener('resize',()=>{room();put(P.dataset.st==='ring'||P.dataset.st==='miss'?0:max)});
  th.addEventListener('pointerdown',e=>{if(e.button)return;room();down={p:e.clientX-x,t:performance.now(),x0:x};th.setPointerCapture(e.pointerId);sl.classList.add('held');sl.classList.remove('soft','hint')});
  th.addEventListener('pointermove',e=>{if(!down)return;const v=e.clientX-down.p;down.v=(v-(down.l??v))*.5+(down.v||0)*.5;down.l=v;put(v)});
  const up=()=>{if(!down)return;const go=x/max>.78||x/max>.45&&down.v>6,tap=x<6;down=null;sl.classList.remove('held');if(go)answer();else{put(0,1);if(tap&&!still){sl.classList.remove('hint');void sl.offsetWidth;sl.classList.add('hint')}}};
  th.addEventListener('pointerup',up);th.addEventListener('pointercancel',()=>{down=null;sl.classList.remove('held');put(0,1)});
  // keyboard and screen readers press it like a button
  th.addEventListener('click',e=>{if(!e.detail)answer()});th.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();answer()}});
  P.addEventListener('click',e=>{const b=e.target.closest('[data-do]');if(!b)return;const d=b.dataset.do;if(d==='miss'){quiet();at('miss')}else if(d==='skip')done();else again()})}

// ---------- the day: a lens over 24 hours of example calls
const D=$('.d24');if(D){const r=$('input',D),ln=$('.d24-l',D),b=$$('.d24-b i',D),big=$('.d24-t',D),cs=$$('[data-m]',D),tk=$('.d24-s',D);lens(ln,{edge:13,pull:9,blur:0,zoom:.55});let on=-1;
  const go=()=>{const v=+r.value,p=v/1435,w=tk.clientWidth,lw=ln.offsetWidth;ln.style.transform=`translateX(${(p*(w-lw)).toFixed(1)}px)`;const mid=(p*(w-lw)+lw/2)/w*24;b.forEach((e,i)=>{const d=Math.abs(i+.5-mid);e.style.setProperty('--z',Math.max(0,1-d/2.6).toFixed(2))});const T=String(Math.floor(v/60)).padStart(2,'0')+(document.documentElement.lang==='lv'?'.':':')+String(v%60).padStart(2,'0');big.textContent=T;
    const k=cs.reduce((a,e,i)=>Math.abs(e.dataset.m-v)<Math.abs(cs[a].dataset.m-v)?i:a,0);r.setAttribute('aria-valuetext',T+', '+cs[k].textContent.replace(/\s+/g,' ').trim());if(k!==on){on=k;cs.forEach((e,i)=>{e.classList.toggle('cur',i===k);e.inert=i!==k})}};
  r.addEventListener('input',()=>{D.classList.add('used');go()});new ResizeObserver(go).observe(tk);go();
  // once, when it comes into view, the lens moves from night to the afternoon so it is clear that it moves
  if(!still&&'IntersectionObserver'in window){const end=+r.value;new IntersectionObserver(([e],o)=>{if(!e.isIntersecting)return;o.disconnect();if(D.classList.contains('used'))return;const s=performance.now(),f=t=>{if(D.classList.contains('used'))return;const q=Math.min(1,Math.max(0,(t-s)/2600)),z=q<.5?4*q**3:1-(-2*q+2)**3/2;r.value=155+(end-155)*z;go();if(q<1)requestAnimationFrame(f)};requestAnimationFrame(f)},{threshold:.5}).observe(D)}}
}
