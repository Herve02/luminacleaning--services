const WA='250700000000', BIZ='Lumina Kigali';

/* ── CURSOR ─────────────────────────────── */
const cd=document.getElementById('cd'),cr=document.getElementById('cr');
document.addEventListener('mousemove',e=>{
  cd.style.top=e.clientY-4+'px';cd.style.left=e.clientX-4+'px';
  cr.style.top=e.clientY-18+'px';cr.style.left=e.clientX-18+'px';
});
document.querySelectorAll('a,button,.scard,.ba-cell,.gal-item,.pcard').forEach(el=>{
  el.addEventListener('mouseenter',()=>{cr.style.width='52px';cr.style.height='52px'});
  el.addEventListener('mouseleave',()=>{cr.style.width='36px';cr.style.height='36px'});
});

/* ── GALLERY DATA ───────────────────────── */
const IMGS=[
  {src:'https://images.unsplash.com/photo-1584622781564-1d987f7333c1?w=1600&q=90',cap:'Kitchen — Before Deep Clean',tag:'bf'},
  {src:'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1600&q=90',cap:'Kitchen — After Deep Clean',tag:'af'},
  {src:'https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=1600&q=90',cap:'Bathroom — Before Clean',tag:'bf'},
  {src:'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=1600&q=90',cap:'Bathroom — After Clean',tag:'af'},
  {src:'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=1600&q=90',cap:'Office Cleaning',tag:null},
  {src:'https://images.unsplash.com/photo-1527515637462-cff94edd56f9?w=1600&q=90',cap:'Home Cleaning',tag:null},
  {src:'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1600&q=90',cap:'Our Team at Work',tag:null},
  {src:'https://images.unsplash.com/photo-1585421514284-efb74c2b69ba?w=1600&q=90',cap:'Eco-Friendly Products',tag:null},
  {src:'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1600&q=90',cap:'Spotless Living Room',tag:null},
];
let lbIdx=0;

function lbOpen(i){lbIdx=i;lbRender();document.getElementById('lb').classList.add('open');document.body.style.overflow='hidden';}
function lbClose(){document.getElementById('lb').classList.remove('open');document.body.style.overflow='';}
function lbMove(d){lbIdx=(lbIdx+d+IMGS.length)%IMGS.length;lbRender();}
function lbRender(){
  const g=IMGS[lbIdx];
  const img=document.getElementById('lbImg');
  img.style.animation='none';void img.offsetHeight;img.style.animation='';
  img.src=g.src;
  document.getElementById('lbCap').textContent=g.cap;
  document.getElementById('lbCounter').textContent=(lbIdx+1)+' / '+IMGS.length;
  const t=document.getElementById('lbTag');
  if(g.tag){t.textContent=g.tag==='bf'?'Before':'After';t.className='lb-tag '+g.tag;t.style.display='';}else{t.style.display='none';}
  const strip=document.getElementById('lbStrip');
  strip.innerHTML=IMGS.map((im,i)=>`<div class="lb-th${i===lbIdx?' on':''}" onclick="lbIdx=${i};lbRender()"><img src="${im.src.replace('w=1600','w=120')}" alt=""/></div>`).join('');
  strip.querySelectorAll('.lb-th')[lbIdx]?.scrollIntoView({inline:'center',behavior:'smooth'});
}
document.addEventListener('keydown',e=>{
  const lb=document.getElementById('lb');
  if(!lb.classList.contains('open'))return;
  if(e.key==='ArrowLeft')lbMove(-1);
  if(e.key==='ArrowRight')lbMove(1);
  if(e.key==='Escape')lbClose();
});
document.getElementById('lb').addEventListener('click',e=>{if(e.target===document.getElementById('lb'))lbClose();});

/* ── SERVICE BOOKING ────────────────────── */
function bookSvc(name,price,desc){
  const msg=`Hello ${BIZ}! 👋\n\n🧹 *SERVICE BOOKING REQUEST*\n━━━━━━━━━━━━━━━━━━━━\n✅  Service: *${name}*\n💰  Price: ${price}\n📋  Details: ${desc}\n━━━━━━━━━━━━━━━━━━━━\n\nPlease confirm availability and send next steps. Thank you!`;
  window.open(`https://wa.me/${WA}?text=${encodeURIComponent(msg)}`,'_blank');
}

/* ── CONTACT FORM → WHATSAPP ────────────── */
function submitForm(){
  const n=document.getElementById('fn').value.trim()||'Not provided';
  const p=document.getElementById('fp').value.trim()||'Not provided';
  const s=document.getElementById('fs').value||'Not specified';
  const d=document.getElementById('fd').value.trim()||'Flexible';
  const m=document.getElementById('fm').value.trim();
  let msg=`Hello ${BIZ}! 👋\n\n📋 *NEW ENQUIRY / BOOKING REQUEST*\n━━━━━━━━━━━━━━━━━━━━\n👤  Name: ${n}\n📱  Phone: ${p}\n🧹  Service: ${s}\n📅  Preferred date/time: ${d}`;
  if(m)msg+=`\n📝  Message: ${m}`;
  msg+=`\n━━━━━━━━━━━━━━━━━━━━\n\nPlease confirm and get back to me. Thank you!`;
  window.open(`https://wa.me/${WA}?text=${encodeURIComponent(msg)}`,'_blank');
}

/* ── MOBILE NAV ─────────────────────────── */
function closeMob(){document.getElementById('mobNav').classList.remove('open');}

/* ── SCROLL REVEAL ──────────────────────── */
const ro=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');ro.unobserve(e.target);}}),{threshold:.08});
document.querySelectorAll('.rv').forEach(el=>ro.observe(el));

/* ── SMOOTH SCROLL ──────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click',e=>{
    const t=a.getAttribute('href');
    if(!t||t==='#')return;
    const el=document.querySelector(t);
    if(el){e.preventDefault();el.scrollIntoView({behavior:'smooth'});}
  });
});
