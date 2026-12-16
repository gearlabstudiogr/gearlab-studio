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
 if(!reduce.matches){mock.animate([{opacity:.3,transform:'translateX(4%)'},{opacity:1,transform:'none'}],{duration:480});$('#lookName').animate([{opacity:0,transform:'translateY(12px)'},{opacity:1,transform:'none'}],{duration:360})}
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
g.onscroll=()=>{if(reduce.matches)return;const f=$('#cinema'),p=Math.min(1,Math.max(0,1-f.getBoundingClientRect().top/g.clientHeight));f.style.setProperty('--zoom',1.33-.3*p);f.style.setProperty('--rise',(1-p)*75+'px')}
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
