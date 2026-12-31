
(()=>{
const $=q=>document.querySelector(q),plan=$('#plan'),type=$('[name=website_type]'),dir=$('#direction'),sig=$('[name=signature]'),feature=$('[name=feature_shop]'),modal=$('#matrix'),box=$('#gridBox')
const names=['Starter','Business','Premium','Signature Cinematic']
const prices=[['39,90','69,90','119,90','Από 199,90'],['99,90','149,90','229,90','Από 349,90']]
const brief=[['Μία σελίδα, επικοινωνία και χάρτης.','Έως 5 σελίδες, αιτήματα ραντεβού και βασικό SEO.','Έως 10 σελίδες, δύο γλώσσες και πάνελ διαχείρισης.'],['Καλάθι, πληρωμές, παραγγελίες και απόθεμα.','Λογαριασμοί πελατών, κουπόνια και φίλτρα.','Αγαπημένα, δύο γλώσσες και προηγμένα animations.']]
const rows=[
[['Σελίδες',['1','Έως 5','Έως 10','Συμφωνία']],['Προσαρμογή σε κινητά',0],['Επικοινωνία και χάρτης',0],['Social media',0],['Φόρμα επικοινωνίας',1],['Αιτήματα ραντεβού',1],['Βασικό SEO',1],['Εξατομικευμένο design',2],['Πάνελ διαχείρισης',2],['Δύο γλώσσες',2],['Λογότυπο',2],['Animations',2],['Κύκλοι διορθώσεων',['1','2','3','Συμφωνία']]],
[['Προσθήκη προϊόντων χωρίς όριο από εμάς',0],['Διαχείριση προϊόντων',0],['Καλάθι αγορών',0],['Online πληρωμές',0],['Διαχείριση παραγγελιών',0],['Διαχείριση αποθέματος',0],['Λογαριασμοί πελατών',1],['Εκπτωτικοί κωδικοί',1],['Αναζήτηση και φίλτρα',1],['Αγαπημένα προϊόντα',2],['Δύο γλώσσες',2],['Προηγμένα animations',2]]]
const logo='Λογότυπο / εταιρική ταυτότητα', request=$('#request')
function toggleLogo(active){request.classList.toggle('logo-only',active);request.querySelectorAll('.website-only input,.website-only select,.website-only textarea').forEach(el=>el.disabled=active)}
let shop=0
const value=i=>shop?names[i]+' E-shop':i===3?'GearLab Signature':names[i]
const price=i=>prices[shop][i]+' €'
const tabs=[...document.querySelectorAll('#kinds button')],cards=[...document.querySelectorAll('.plans button')]
function render(k){
 tabs.forEach((b,i)=>b.setAttribute('aria-pressed',i===k))
 const isLogo=k===2
 $('#logo-packages').hidden=!isLogo
 for(const selector of ['#sig','.plans','#comparePlans','#web-price-note'])$(selector).hidden=isLogo
 if(isLogo)return
 shop=k
 cards.forEach((b,i)=>{b.querySelector('strong').textContent=price(i);b.querySelector('label').textContent=brief[k][i]})
 $('#sig u').textContent=price(3)
 $('#comparePlans').textContent=k?'Σύγκριση πακέτων E-shop':'Σύγκριση ιστοσελίδων'
}
tabs.forEach((b,i)=>b.onclick=()=>render(i));render(0)
function sync(){
 const isLogo=plan.value===logo;toggleLogo(isLogo)
 if(isLogo){type.value=logo;feature.checked=false;sig.checked=false;dir.selectedIndex=0;return}
 if(type.value===logo)type.selectedIndex=0
 const isShop=plan.value.endsWith(' E-shop'),cin=plan.value.includes('Signature')
 if(isShop)type.value='E-shop';else if(type.value==='E-shop')type.selectedIndex=0
 feature.checked=isShop;sig.checked=cin
 if(cin)dir.selectedIndex=4;else if(dir.selectedIndex===4)dir.selectedIndex=0
}
const heading=$('#request h3'),styleKey='gl-direction-v1'
const signaturePlan=shop=>shop?'Signature Cinematic E-shop':'GearLab Signature'
const setHeading=()=>{heading.textContent=plan.selectedIndex>0?plan.options[plan.selectedIndex].text:'Το δικό σας έργο'}
plan.onchange=()=>{sync();setHeading()}
document.querySelectorAll('[data-request]').forEach(b=>b.addEventListener('click',()=>{if(b.dataset.request===logo){plan.value=logo;sync();setHeading()}else if(plan.value===logo){plan.selectedIndex=0;sync();setHeading()}}))
type.onchange=()=>{
 if(type.value===logo){plan.value=logo;sync();setHeading();return}
 if(plan.value===logo){plan.selectedIndex=0;toggleLogo(false);setHeading()}
 const i=plan.selectedIndex,isShop=type.value==='E-shop'
 feature.checked=isShop
 if(i>0)plan.selectedIndex=(i-1)%4+1+(isShop?4:0)
 setHeading()
}
dir.onchange=e=>{
 if(plan.value===logo){plan.selectedIndex=0;type.selectedIndex=0;toggleLogo(false)}
 const packageType=e?.detail?.packageType,cin=dir.selectedIndex===4
 if(cin&&(packageType==='0'||packageType==='1')){
   plan.value=signaturePlan(packageType==='1');sync()
 }else{
   sig.checked=cin
   if(cin&&plan.selectedIndex<=0)plan.value=signaturePlan(type.value==='E-shop')
   else if(!cin&&plan.value.includes('Signature'))plan.selectedIndex=0
 }
 setHeading()
 try{sessionStorage.setItem(styleKey,dir.value)}catch{}
}
try{
 const saved=sessionStorage.getItem(styleKey)
 if([...dir.options].slice(1).some(o=>o.value===saved)){dir.value=saved;sig.checked=dir.selectedIndex===4}
}catch{}

const preview=$('#preview')
let chosen=0
const allRows=()=>[...rows[shop],['Cinematic scrolling',3],['3D εμπειρία',3]]
const intros=[
 ['Για επαγγελματίες που θέλουν να δείξουν τις υπηρεσίες τους και να τους βρίσκουν εύκολα οι πελάτες τους.','Για επιχειρήσεις που θέλουν ξεχωριστές σελίδες υπηρεσιών και αιτήματα ραντεβού.','Για επιχειρήσεις που θέλουν δίγλωσσο περιεχόμενο και διαχείριση της ιστοσελίδας τους.','Παρουσίαση του brand σου με διαδραστικές σκηνές και κίνηση που ακολουθεί την κύλιση.'],
 ['Για να διαθέτεις τα προϊόντα σου online και να διαχειρίζεσαι τις παραγγελίες σου.','Για πελάτες που θέλουν να βρίσκουν προϊόντα με φίλτρα, να συνδέονται και να χρησιμοποιούν κουπόνια.','Δίγλωσσο κατάστημα με αποθήκευση αγαπημένων και προηγμένες κινήσεις.','Ηλεκτρονικό κατάστημα με τρισδιάστατη παρουσίαση και κινηματογραφικές μεταβάσεις.']]
function showPlan(i){
 chosen=i
 $('#groupName').textContent=shop?'E-shop':'Ιστοσελίδα'
 $('#previewName').textContent=names[i]
 $('#cost').textContent=price(i)
 $('#introPlan').textContent=intros[shop][i]
 $('#benefits').innerHTML=allRows().map(([n,v])=>Array.isArray(v)?'<li>'+n+' · '+v[i]+'</li>':i>=v?'<li>'+n+'</li>':'').join('')
 $('#limits').textContent=(shop?'Ισχύουν τα τεχνικά όρια της φιλοξενίας και των παρόχων. Η καταχώριση από εμάς είναι προαιρετική. ':'')+'Domain, φιλοξενία και υπηρεσίες τρίτων χρεώνονται χωριστά όπου υπάρχει κόστος.'
 $('#seeDemo').hidden=i!==3
 preview.showModal();preview.scrollTop=0
}
cards.forEach((b,i)=>b.onclick=()=>showPlan(i))
$('#sig').onclick=()=>showPlan(3)
$('#backTable').onclick=()=>{preview.close();$('#comparePlans').click()}
$('#selectPlan').onclick=()=>{
 preview.close();plan.value=value(chosen);sync()
 $('#request h3').textContent=names[chosen]+(shop?' E-shop':'')
 $('#request').showModal();$('#request').scrollTop=0
}
$('#seeDemo').addEventListener('click',()=>{preview.close();$('#gallery').dataset.shop=String(shop)},true)
document.querySelectorAll('[data-look]:not(#seeDemo)').forEach(b=>b.addEventListener('click',()=>delete $('#gallery').dataset.shop))
$('#comparePlans').onclick=()=>{
 $('#matrixTitle').textContent=shop?'Πακέτα E-shop':'Ιστοσελίδες'
 const list=[...rows[shop],['Cinematic scrolling',3],['3D εμπειρία',3]]
 box.innerHTML='<table><thead><tr><th>Περιλαμβάνει</th>'+names.map((n,i)=>'<th scope="col">'+n+'<strong>'+price(i)+'</strong></th>').join('')+'</tr></thead><tbody>'+list.map(([n,v])=>'<tr><th scope="row">'+n+'</th>'+names.map((_,i)=>'<td>'+(Array.isArray(v)?v[i]:i>=v?'Ναι':'—')+'</td>').join('')+'</tr>').join('')+'<tr><th>Αίτημα</th>'+names.map((n,i)=>'<td><button data-option="'+i+'">Προβολή</button></td>').join('')+'</tr></tbody></table>'+(shop?'<p>Προσθέτεις μόνος σου όσα προϊόντα θέλεις χωρίς χρέωση από εμάς. Ισχύουν τα τεχνικά όρια φιλοξενίας και τρίτων. Καταχώριση από εμάς κατόπιν συνεννόησης.</p>':'')
 modal.showModal();box.scrollTo(0,0)
}
box.onclick=e=>{if(!e.target.hasAttribute('data-option'))return;let i=+e.target.dataset.option;modal.close();showPlan(i)}
})()
