// ===== Data (ubah di sini jika ada perubahan) =====
const skills=[
 {n:'Troubleshooting jaringan',t:'net',l:80},
 {n:'Konfigurasi Router, Switch, AP, Mikrotik, Cisco',t:'net',l:75},
 {n:'Instalasi kabel UTP, STP, fiber optik',t:'net',l:80},
 {n:'Dasar Internet of Things (IoT)',t:'net',l:65},
 {n:'Cisco Packet Tracer',t:'tool',l:80},
 {n:'Python',t:'tool',l:60},
 {n:'Optisystem',t:'tool',l:60},
 {n:'CST Studio Suite',t:'tool',l:55},
 {n:'Microsoft Office',t:'tool',l:80},
 {n:'MATLAB dan Octave',t:'tool',l:60},
 {n:'Cepat belajar',t:'soft',l:85},
 {n:'Disiplin waktu',t:'soft',l:85}
];
const certs=[
 ['Magang SMK','2024'],['CCNA: Switching, Routing, and Wireless Essentials (SRWE)','2025'],
 ['CCNA: Introduction to Networks','2025'],['Introduction to IoT','2025'],
 ['Operating System Basic','2025'],['Linux Unhatched','2025'],
 ['Magang Kuliah','2026'],['Ruijie Certified Engineer','2026']
];
const roles=['belajar jaringan telekomunikasi','merakit proyek IoT','menyambung fiber optik','mengonfigurasi Mikrotik dan Cisco'];

// ===== Render skill & sertifikat =====
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
$('#skillgrid').innerHTML=skills.map(s=>`<li data-t="${s.t}"><b>${s.n}</b><div class="bar" role="img" aria-label="Tingkat ${s.l}%"><i data-w="${s.l}" style="width:0"></i></div></li>`).join('');
$('#certs').innerHTML=certs.map(c=>`<li data-y="${c[1]}"><span class="ico">🎓</span><b>${c[0]}</b><small>Tahun ${c[1]}</small></li>`).join('');
function filter(btns,items,attr,key){
 btns.forEach(b=>b.onclick=()=>{
  btns.forEach(x=>x.classList.remove('on'));b.classList.add('on');
  const v=b.dataset[key];items.forEach(i=>i.classList.toggle('off',v!=='all'&&i.dataset[attr]!==v));
 });
}
filter($$('[data-f]'),$$('#skillgrid li'),'t','f');
filter($$('[data-c]'),$$('#certs li'),'y','c');

const projects=[
 ['🤖','Bot Telegram Input Data','Bot untuk mempermudah input data selama magang di PT Telkom Indonesia. [ISI: cara kerja dan hasilnya]','Telegram Bot · Python'],
 ['🗑️','Smart Trash Bin','Tempat sampah pintar berbasis IoT. [ISI: sensor dan cara kerjanya]','IoT · Sensor'],
 ['🔐','Brankas Pintar','Brankas dengan kontrol elektronik berbasis IoT. [ISI: komponen dan fiturnya]','IoT · Mikrokontroler'],
 ['🔦','Instalasi Fiber Optik & ODC','Membantu instalasi kabel fiber optik dan pembuatan slag support serta kerangka ODC saat magang SMK.','Fiber Optik · Lapangan']
];
$('#projgrid').innerHTML=projects.map((p,i)=>`<button class="card pc" data-i="${i}"><span class="ico">${p[0]}</span><h3>${p[1]}</h3><small>${p[3]}</small><em>Lihat rincian</em></button>`).join('');
const dlg=$('#pdlg');
$$('.pc').forEach(b=>b.onclick=()=>{const p=projects[b.dataset.i];$('#pi').textContent=p[0];$('#pt').textContent=p[1];$('#pd').textContent=p[2];$('#ps').textContent=p[3];dlg.showModal()});
dlg.querySelector('.x').onclick=()=>dlg.close();
dlg.onclick=e=>{if(e.target===dlg)dlg.close()};

// ===== Efek mengetik =====
let ri=0,ci=0,del=false;const el=$('#typed');
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
(function type(){
 if(reduce){el.textContent=roles[0];return}
 const w=roles[ri];ci+=del?-1:1;el.textContent=w.slice(0,ci);
 let d=del?35:70;
 if(!del&&ci===w.length){del=true;d=1500}else if(del&&ci===0){del=false;ri=(ri+1)%roles.length;d=400}
 setTimeout(type,d);
})();

// ===== Menu mobile & scroll spy =====
const burger=$('.burger'),menu=$('#menu');
burger.onclick=()=>{const o=menu.classList.toggle('open');burger.setAttribute('aria-expanded',o)};
$$('#menu a').forEach(a=>a.onclick=()=>{menu.classList.remove('open');burger.setAttribute('aria-expanded',false)});
// ===== Navigasi antar halaman (tanpa scroll) =====
const pages=$$('main > section'),ids=pages.map(p=>p.id);
function count(){$$('.stats b').forEach(b=>{const n=+b.dataset.n;let c=0;clearInterval(b.t);b.t=setInterval(()=>{c++;b.textContent=c;if(c>=n)clearInterval(b.t)},reduce?0:90)})}
let first=true;
function show(){
 let id=first?'home':location.hash.slice(1);first=false;if(!ids.includes(id))id='home';
 pages.forEach(p=>p.classList.toggle('active',p.id===id));
 $$('#menu a').forEach(a=>a.classList.toggle('active',a.getAttribute('href')==='#'+id));
 window.scrollTo(0,0);
 if(id==='home'){size();count()}
 if(id==='skills')setTimeout(()=>$$('.bar i[data-w]').forEach(i=>i.style.width=i.dataset.w+'%'),60);
 else $$('.bar i[data-w]').forEach(i=>i.style.width=0);
}
addEventListener('hashchange',show);

// ===== Salin email =====
$('#copy').onclick=async()=>{
 const t=$('#toast');
 try{await navigator.clipboard.writeText('muhamaddwinurcahyo@gmail.com');t.textContent='Email disalin'}catch{t.textContent='Gagal menyalin, salin manual ya'}
 t.classList.add('show');setTimeout(()=>t.classList.remove('show'),2000);
};

// ===== Jaringan interaktif di hero =====
const cv=$('#net'),ctx=cv.getContext('2d');let W,H,nodes=[],mouse={x:-999,y:-999};
function size(){W=cv.width=cv.offsetWidth;H=cv.height=cv.offsetHeight;
 const n=Math.min(70,Math.floor(W*H/18000));
 nodes=Array.from({length:n},()=>({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.35,vy:(Math.random()-.5)*.35}))}
size();addEventListener('resize',size);
const move=e=>{const r=cv.getBoundingClientRect(),p=e.touches?e.touches[0]:e;mouse.x=p.clientX-r.left;mouse.y=p.clientY-r.top};
addEventListener('mousemove',move);addEventListener('touchmove',move,{passive:true});
(function draw(){
 ctx.clearRect(0,0,W,H);
 nodes.forEach(a=>{
  if(!reduce){a.x+=a.vx;a.y+=a.vy;if(a.x<0||a.x>W)a.vx*=-1;if(a.y<0||a.y>H)a.vy*=-1}
  nodes.forEach(b=>{const d=Math.hypot(a.x-b.x,a.y-b.y);if(d<130){ctx.strokeStyle=`rgba(75,163,227,${.35*(1-d/130)})`;ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke()}});
  const m=Math.hypot(a.x-mouse.x,a.y-mouse.y);
  if(m<170){ctx.strokeStyle=`rgba(242,194,48,${.8*(1-m/170)})`;ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(mouse.x,mouse.y);ctx.stroke()}
  ctx.fillStyle=m<170?'#f2c230':'#4ba3e3';ctx.beginPath();ctx.arc(a.x,a.y,m<170?3.2:2.2,0,7);ctx.fill();
 });
 requestAnimationFrame(draw);
})();

// ===== Layar pembuka: selalu masuk ke halaman utama =====
history.replaceState(null,'',location.pathname);
const boot=$('#boot'),log=$('#bootlog'),enter=$('#enter');
const lines=['$ ping muhamad-dwi-nurcahyo.vercel.app','Reply: bytes=32 time<1ms TTL=64','Reply: bytes=32 time<1ms TTL=64','Koneksi stabil. Selamat datang.'];
let li=0;(function nx(){log.textContent=lines.slice(0,++li).join('\n');if(li<lines.length)setTimeout(nx,reduce?0:550);else{enter.hidden=false;enter.focus()}})();
function go(){boot.classList.add('out');setTimeout(()=>boot.remove(),500);location.hash='#home';show()}
enter.onclick=go;
show();
