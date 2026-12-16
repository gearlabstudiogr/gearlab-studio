(()=>{
const $=q=>document.querySelector(q),all=q=>[...document.querySelectorAll(q)],sections=all('main section'),reduced=matchMedia('(prefers-reduced-motion: reduce)'),next=$('#next'),head=$('header'),menu=$('#menu')
let current=0
function toggle(on){head.classList.toggle('open',on);menu.setAttribute('aria-expanded',on)}
menu.onclick=()=>toggle(!head.classList.contains('open'))
function go(i){
 toggle(false)
 sections[i]?.scrollIntoView({block:'start',behavior:reduced.matches||Math.abs(i-current)>1?'instant':'smooth'})
}
all('[data-go]').forEach(b=>b.onclick=()=>go(+b.dataset.go))
next.onclick=()=>go((current+1)%sections.length)
addEventListener('keydown',e=>{if($('dialog[open]')||e.altKey||e.ctrlKey||e.metaKey)return
if(e.key==='Escape')toggle(false)
if(['ArrowRight','ArrowLeft','ArrowUp','ArrowDown','PageDown','PageUp'].includes(e.key)){
e.preventDefault();go(Math.min(7,Math.max(0,current+(['ArrowRight','ArrowDown','PageDown'].includes(e.key)?1:-1))))}})
function mark(i){current=i;$('#count').firstChild.nodeValue='0'+(i+1)+' ';$('meter').value=i+1;next.textContent=i===7?'ΑΡΧΗ':'SCROLL'}
if('IntersectionObserver' in window){
let progress, resizeFrame
function trackCenter(){
 progress?.disconnect()
 const margin=Math.max(0,Math.floor((innerHeight-1)/2))
 progress=new IntersectionObserver(items=>{
  for(const item of items)if(item.isIntersecting)mark(sections.indexOf(item.target))
 },{rootMargin:'-'+margin+'px 0px -'+margin+'px 0px'})
 sections.forEach(s=>progress.observe(s))
}
trackCenter()
addEventListener('resize',()=>{cancelAnimationFrame(resizeFrame);resizeFrame=requestAnimationFrame(trackCenter)})
new IntersectionObserver(([entry])=>entry.target.classList.toggle('in-frame',entry.isIntersecting)).observe(sections[0])
const enter=new IntersectionObserver(items=>{for(const item of items)if(item.isIntersecting){
item.target.classList.add('seen');enter.unobserve(item.target)
}})
sections.forEach(s=>{enter.observe(s)})
}else {sections[0].classList.add("in-frame");addEventListener('scroll',()=>mark(Math.min(7,Math.round(scrollY/innerHeight))),{passive:true})}
const texts=[$('#service').textContent,'Ο επισκέπτης επιλέγει υπηρεσία, προτείνει ημέρα και σου στέλνει αίτημα για να επιβεβαιώσεις το ραντεβού.','Σχεδιάζουμε κατάλογο, σελίδες προϊόντων και καλάθι. Η προσφορά προσαρμόζεται στο μέγεθος του καταστήματος.']
all('.tabs button').forEach((b,i)=>b.onclick=()=>{all('.tabs button').forEach(c=>c.setAttribute('aria-selected',c===b));$('#service').textContent=texts[i]});$('.tabs button').click()
const req=$('#request')
function openModal(d){d.showModal()}
all('dialog').forEach(d=>{d.querySelector('button').onclick=()=>d.close();d.onclick=e=>{if(e.target===d&& !d.matches(':hover'))d.close()}})
$('#enlarge').onclick=()=>openModal($('#detail'))
all('[data-request]').forEach(b=>b.onclick=()=>{$('h3').textContent=b.dataset.request||'Δωρεάν δείγμα';$('#plan').value=b.dataset.request||'Δεν έχω αποφασίσει';openModal(req)})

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

})();
(()=>{
const $=s=>document.querySelector(s),g=$('#gallery'),form=$('#lead'),dir=$('#direction'),plan=$('#plan'),sig=form.elements.signature,choices=$('#choices'),mock=$('#mock'),reduce=matchMedia('(prefers-reduced-motion: reduce)'),demo='https://lyrion-art-of-form-demo.grittypin512.chatgpt.site'
const names=[...dir.options].slice(1).map(o=>o.text),info=['Καθαρή παρουσίαση, με τις υπηρεσίες, το ωράριο και την επικοινωνία σε πρώτο πλάνο.','Δυναμική τυπογραφία και διακριτική κίνηση, όπως στο GearLab Daily.','Η συλλογή στο επίκεντρο, με μεγάλες φωτογραφίες και διακριτική τυπογραφία.','Μια ιστοσελίδα που γίνεται εμπειρία. Το φως ακολουθεί την κύλιση και αποκαλύπτει την υφή του ασημιού.','Αφετηρία είναι η δική σας ιδέα. Διαλέξτε όσα στοιχεία σας άρεσαν ή προτείνετε μια νέα κατεύθυνση.']
const sample=['<div class="plain">ATELIER &nbsp; / &nbsp; ATHENS<b>Χώρος για<br>νέες ιδέες.</b>Αρχιτεκτονική μελέτη ↗</div>','<img class="modern" src="assets/daily.webp" alt="GearLab Daily">','<div class="studioType">LYRION<div>THE ART OF JEWELRY</div><img src="assets/reveal.webp" alt="Κόσμημα LYRION"></div>','<img class="filmimg" src="assets/reveal.webp" alt="Ασημένιο δαχτυλίδι LYRION"><div class="front">LYRION<div>Χειροποίητα κοσμήματα</div></div>','<div class="custom">Your brand.</div><img src="assets/g.webp" alt="">']
let pos=3,phone=false,x,y
const pressed=(b,v)=>b.setAttribute('aria-pressed',String(v))
function render(i){
 pos=(i+5)%5;mock.innerHTML=sample[pos]
 if(pos===3||pos===2){let link=document.createElement("a");link.id="liveLink";link.href=pos===3?demo:"https://lyrion.gr";link.target="_blank";link.rel="noopener";link.textContent=pos===3?"Live demo ↗":"LYRION.gr ↗";mock.append(link)}
 $('#lookName').textContent=names[pos];$('#pitch').textContent=info[pos]
 $('#tag').textContent=['Essential · Concept','GearLab Daily','Lyrion · Standard preview','Lyrion · Cinematic concept','Custom design'][pos]
 Array.from(choices.children).forEach((b,k)=>pressed(b,k===pos))
 const tab=choices.children[pos];choices.scrollLeft=tab.offsetLeft-choices.offsetLeft-(choices.clientWidth-tab.offsetWidth)/2
 pressed($('#classic'),pos===2);pressed($('#film'),pos===3)
 $('#visit').hidden=pos!==2&&pos!==3;$('#visit').href=pos===2?'https://lyrion.gr':demo;$('#visit').textContent=pos===2?'Δείτε το κατάστημα ↗':'Δείτε το LYRION Cinematic ↗'
 if(!reduce.matches&&mock.animate){mock.animate([{opacity:.3,transform:'translateX(4%)'},{opacity:1,transform:'none'}],{duration:480});$('#lookName').animate([{opacity:0,transform:'translateY(12px)'},{opacity:1,transform:'none'}],{duration:360})}
}
$('#compare').insertAdjacentHTML('beforeend','<a id="visit" class="line" target="_blank" rel="noopener"></a>')
names.forEach((s,i)=>{let b=document.createElement('button');b.textContent=s;b.onclick=()=>render(i);choices.append(b)})
for(const n of [-1,1]){let b=document.createElement('button');b.textContent=n===1?'→':'←';b.setAttribute('aria-label',n===1?'Επόμενο στυλ':'Προηγούμενο στυλ');b.onclick=()=>render(pos+n);$('#lineup').append(b)}
function mode(v){phone=v;mock.classList.toggle('phone',v);pressed($('#phone'),v);pressed($('#desk'),!v)}
mode(false);$('#phone').onclick=()=>mode(true);$('#desk').onclick=()=>mode(false)
$('#classic').onclick=()=>render(2);$('#film').onclick=()=>render(3)
$('#leave').onclick=()=>g.close()
document.querySelectorAll('[data-look]').forEach(b=>b.onclick=()=>{
 if($('header').classList.contains('open'))$('#menu').click()
 g.showModal();g.scrollTop=0;render(+b.dataset.look)
})
g.onkeydown=e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();render(pos+(e.key==='ArrowRight'?1:-1))}}
$('#scene').ontouchstart=e=>{x=e.touches[0].clientX;y=e.touches[0].clientY}
$('#scene').ontouchend=e=>{const t=e.changedTouches[0],d=x-t.clientX;if(Math.abs(d)>45&&Math.abs(d)>Math.abs(y-t.clientY)*1.5)render(pos+(d>0?1:-1))}
const key='gl-direction-v1'
function remember(){try{sessionStorage.setItem(key,dir.value)}catch{}}
function sync(){sig.checked=dir.selectedIndex===4;if(sig.checked)plan.value='GearLab Signature';else if(plan.value==='GearLab Signature')plan.selectedIndex=0;remember()}
try{const saved=sessionStorage.getItem(key);if(names.includes(saved)){dir.value=saved;sync()}}catch{}
dir.onchange=sync
plan.onchange=()=>{if(plan.value==='GearLab Signature'){dir.selectedIndex=4;sync()}}
function pick(i){g.close();dir.selectedIndex=i+1;sync();$('#request').showModal();$('#request').scrollTop=0;$('#request h3').textContent=i===3?'GearLab Signature':'Το δικό σας έργο'}
$('#choose').onclick=()=>pick(pos);$('#suggest').onclick=()=>pick(-1)
document.querySelectorAll('[data-pick]').forEach(b=>b.onclick=()=>pick(+b.dataset.pick))
document.querySelectorAll('[data-request]').forEach(b=>{let old=b.onclick;b.onclick=e=>{let prev=plan.value;old(e);if(!b.dataset.request)plan.value=prev;$('#request').scrollTop=0}})
})()
