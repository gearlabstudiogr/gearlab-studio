import Lenis from 'lenis'
import gsap from 'gsap'
import {ScrollTrigger} from 'gsap/ScrollTrigger'
import * as T from 'three'
const $=q=>document.querySelector(q),all=q=>[...document.querySelectorAll(q)],sections=all('section'),reduced=matchMedia('(prefers-reduced-motion: reduce)').matches, portrait=matchMedia('(max-aspect-ratio:1/1), (max-width:680px)')
const lenis=new Lenis({smoothWheel:!reduced,lerp:.115,prevent:el=>el.tagName==='DIALOG'})
gsap.registerPlugin(ScrollTrigger)
lenis.on('scroll',ScrollTrigger.update)
gsap.ticker.add(t=>lenis.raf(t*1000))
let current=-1,progress=0,px=0,py=0,renderer,camera,space,stars
const canvas=$('canvas'),gl=!reduced&&canvas.getContext('webgl2',{alpha:true,antialias:false})
if(gl){
 renderer=new T.WebGLRenderer({canvas,context:gl,alpha:true});camera=new T.PerspectiveCamera(54,1,.1,80);space=new T.Scene()
 const pts=new T.BufferGeometry(),a=new Float32Array(3600)
 for(let i=0;i<a.length;i++)a[i]=(Math.random()-.5)*36
 pts.setAttribute('position',new T.BufferAttribute(a,3))
 stars=new T.Points(pts,new T.PointsMaterial({color:0xd9c4ff,size:.024,opacity:.56,transparent:true}));space.add(stars)
 function resize(){renderer.setSize(innerWidth,innerHeight);camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix()}
 resize();addEventListener('resize',resize)
}
const orb=$('#orb'),sky=$('#sky'),next=$('#next'),head=$('header'),menu=$('#menu')
function toggle(on){head.classList.toggle('open',on);menu.setAttribute('aria-expanded',on)}
menu.onclick=()=>toggle(!head.classList.contains('open'))
let navigating=0,settle,touching=false,inMotion=false
function cancelNav(){inMotion=false;navigating++;clearTimeout(settle)}
function go(i){
 toggle(false);cancelNav();inMotion=true
 const id=navigating,start=scrollY,begin=performance.now(),duration=reduced?0:Math.min(1350,520+Math.abs(i-progress)*160)
 function step(now){
  if(id!==navigating)return
  let f=duration?clamp((now-begin)/duration):1
  let dest=i*lenis.limit/7
  lenis.scrollTo(start+(dest-start)*f*f*(3-2*f),{immediate:true,force:true})
  if(f<1)requestAnimationFrame(step)
  else {inMotion=false;draw(i);rest()}
 }
 requestAnimationFrame(step)
}
addEventListener('wheel',cancelNav,{passive:true})
addEventListener('touchstart',cancelNav,{passive:true})

all('[data-go]').forEach(b=>b.onclick=()=>go(+b.dataset.go))
next.onclick=()=>go((current+1)%8)
addEventListener('keydown',e=>{if($('dialog[open]'))return;if(e.key==='Escape')toggle(false);let dir=['PageDown','ArrowDown','ArrowRight'].includes(e.key)?1:['PageUp','ArrowUp','ArrowLeft'].includes(e.key)?-1:0;if(dir){e.preventDefault();go(Math.min(7,Math.max(0,current+dir)))}})
const clamp=gsap.utils.clamp(0,1)
function draw(p){
 progress=p;let k=Math.round(p),m=portrait.matches
 if(current!==k){current=k;sections.forEach((s,i)=>s.inert=i!==k);$('#count').firstChild.nodeValue='0'+(k+1)+' ';$('meter').value=k+1;next.textContent=k===7?'ΑΡΧΗ':'SCROLL'}
 if(reduced)p=k
 let j=Math.min(6,Math.floor(p)),f=p-j,u=f*f*(3-2*f),mix=a=>a[j]+(a[j+1]-a[j])*u
 let scale=mix([1,2.95,5,1.5,1,3,1.85,1]),angle=mix([-8,28,92,130,165,220,319,352])
 orb.style.transform='translate(-50%,-50%) translate('+mix(m?[0,32,70,0,0,0,42,0]:[0,25,55,0,0,10,24,0])+'vw,'+mix(m?[0,-13,-30,0,0,0,-15,0]:[0,6,-5,0,0,0,-6,0])+'vh) rotate('+angle+'deg) scale('+scale+')'
 orb.style.opacity=mix([1,m?.18:.55,0,0,0,.07,.17,m?.67:1])
 sky.style.opacity=mix([1,.8,1,.12,.43,.75,.9,1])
 sections.forEach((s,i)=>{
 let d=i-p,v=Math.abs(d),show=v<.78
 s.style.visibility=show?'visible':'hidden';if(!show)return
 const a=s.querySelector('article'),fig=s.querySelector('figure')
 a.style.opacity=clamp((.5-v)*7);a.style.transform='translateY('+d*9+'vh)'
 if(fig){fig.style.opacity=clamp((.66-v)*2.65);fig.style.transform='perspective(1200px) translateX('+(i===2?0:Math.sign(d)*Math.max(0,v-.16)*156)+'%) scale('+(1-.2*v)+') rotateY('+d*24+'deg)';fig.style.clipPath='inset('+v*15+'% 0)'}
 })
 $('#wire div').style.clipPath='inset(0 0 0 '+clamp((p-1.42)*1.8)*100+'%)'
 if(renderer){camera.position.set(px,py,15-p*3.4);stars.rotation.z=p*.3;renderer.render(space,camera)}
}
ScrollTrigger.create({start:0,end:'max',onUpdate:self=>draw(self.progress*7),onRefresh:self=>draw(self.progress*7)})
draw(scrollY/(document.documentElement.scrollHeight-innerHeight)*7)
if(!reduced){
 const img=$('#orb img');img.decode().then(()=>{gsap.fromTo(img,{filter:'brightness(.1)'},{filter:'brightness(1)',duration:1.35});gsap.to(img,{yPercent:1.7,rotation:3,duration:4,repeat:-1,yoyo:true,ease:'sine.inOut'})})
 addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;px=e.clientX/innerWidth-.5;py=e.clientY/innerHeight-.5;gsap.to(img,{rotationY:px*22,rotationX:-py*20,transformPerspective:950,duration:.65,overwrite:'auto'});if(renderer)draw(progress)})
}
const texts=[$('#service').textContent,'Ο επισκέπτης επιλέγει υπηρεσία, προτείνει ημέρα και σου στέλνει αίτημα για να επιβεβαιώσεις το ραντεβού.','Σχεδιάζουμε κατάλογο, σελίδες προϊόντων και καλάθι. Η προσφορά προσαρμόζεται στο μέγεθος του καταστήματος.']
all('.tabs button').forEach((b,i)=>b.onclick=()=>{all('.tabs button').forEach(c=>c.setAttribute('aria-selected',c===b));$('#service').textContent=texts[i]});$('.tabs button').click()
const req=$('#request')
function openModal(d){lenis.stop();d.showModal()}
all('dialog').forEach(d=>{d.onclose=()=>lenis.start();d.querySelector('button').onclick=()=>d.close();d.onclick=e=>{if(e.target===d&& !d.matches(':hover'))d.close()}})
$('#enlarge').onclick=()=>openModal($('#detail'))
all('[data-request]').forEach(b=>b.onclick=()=>{$('h3').textContent=b.dataset.request||'Δωρεάν δείγμα';$('#plan').value=b.dataset.request||'Δεν έχω αποφασίσει';openModal(req)})

addEventListener('touchstart',()=>{touching=true;clearTimeout(settle)},{passive:true})
function rest(){
 clearTimeout(settle);settle=setTimeout(()=>{if(inMotion||touching||$('dialog[open]'))return
 let d=progress-current
 if(Math.abs(d)>.09)go(current)
 },245)
}
addEventListener('touchend',()=>{touching=false;rest()},{passive:true})
addEventListener('scroll',rest,{passive:true})
document.querySelectorAll('.pick').forEach(a=>a.addEventListener('click',()=>document.getElementById('plan').value=a.dataset.plan));
const form=document.getElementById('lead');
const status=document.getElementById('form-status');
const isPreview=location.protocol!=='https:'||/(^|\.)(chatgpt\.com|openai\.com|oaiusercontent\.com)$/.test(location.hostname);
if(isPreview){status.hidden=false;status.textContent='Αυτή είναι προεπισκόπηση. Η ηλεκτρονική αποστολή ενεργοποιείται στη δημοσιευμένη ιστοσελίδα.';}
form.addEventListener('submit',e=>{if(isPreview){e.preventDefault();status.hidden=false;status.textContent='Το αίτημα δεν στάλθηκε. Χρησιμοποίησε τη δημοσιευμένη ιστοσελίδα ή την εναλλακτική επικοινωνία.';return;}form.elements['_next'].value=location.origin+'/thanks/';status.hidden=false;status.textContent='Μετάβαση στην ασφαλή υπηρεσία αποστολής. Ενδέχεται να ζητηθεί έλεγχος κατά της ανεπιθύμητης αλληλογραφίας.';});
document.getElementById('copy-request').addEventListener('click',async()=>{if(!form.reportValidity())return;const d=new FormData(form);const body=['Προς: gearlabstudio.gr@gmail.com','Θέμα: Ενδιαφέρον για ιστοσελίδα','Όνομα / επιχείρηση: '+d.get('name'),'Email: '+d.get('email'),'Πακέτο: '+d.get('plan'),'',''+d.get('message'),'',...Array.from(d.entries()).filter(([k,v])=>!k.startsWith('_')&&!['name','email','plan','message'].includes(k)&&v).map(([k,v])=>({industry:'Κλάδος',existing_site:'Υπάρχον site',goal:'Στόχος',feature_services:'Τιμοκατάλογος',feature_booking:'Ραντεβού',feature_gallery:'Gallery',feature_languages:'Δεύτερη γλώσσα',feature_shop:'E-shop',materials:'Υλικό',preferences:'Προτιμήσεις'}[k]||k)+': '+v)].join('\n');const out=document.getElementById('copy-text'),msg=document.getElementById('copy-status');out.value=body;out.hidden=false;msg.hidden=false;try{await navigator.clipboard.writeText(body);msg.textContent='Το αίτημα αντιγράφηκε. Επικόλλησέ το σε email και στείλ’ το.';}catch(err){out.focus();out.select();msg.textContent='Επίλεξε και αντέγραψε το κείμενο χειροκίνητα.';}});



function route(){let i=['home','services','process','portfolio','daily','packages','faq','contact'].indexOf(location.hash.slice(1));if(i>=0)go(i)}
addEventListener('hashchange',route)
route()
