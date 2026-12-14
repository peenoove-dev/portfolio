// ===== ข้อมูลผลงาน: แก้ตรงนี้เป็นของจริงของคุณ =====
const PROJECTS = [
  {title:"Secret Faker (เกมตัวปลอม)",type:"web",label:"เว็บ · เกมออนไลน์",live:true,url:"https://secret-faker.onrender.com/",desc:"เกมออนไลน์หลายคนเล่นเป็นห้อง ระบบบัญชีผู้เล่น โปรไฟล์ และเอฟเฟกต์พิเศษ ออกแบบและพัฒนาเองทั้งหมด",tags:["JavaScript","Render","Upstash Redis"],colors:["#4f8f86","#7fa6b8"]},
  {title:"PC Spec Assistant",type:"web",label:"เว็บ · เครื่องมือ",live:true,url:"https://pc-spec-assistant.onrender.com/",desc:"ผู้ช่วยแนะนำสเปกคอมพิวเตอร์ ช่วยให้เลือกชิ้นส่วนได้ง่ายขึ้น",tags:["Web App","Render"],colors:["#5a78b5","#a7b4c9"]},
  {title:"แอปจดบันทึก",type:"app",label:"แอป",desc:"แอปจดบันทึกที่ซิงค์ข้ามอุปกรณ์ ออกแบบให้เปิดแล้วเขียนได้ทันที",tags:["React","Firebase"],colors:["#6f8fd8","#9aa9c9"]},
  {title:"เว็บร้านกาแฟ",type:"web",label:"เว็บ",desc:"เว็บไซต์ร้านกาแฟพร้อมเมนูและระบบจองโต๊ะ ใช้ได้ดีบนมือถือ",tags:["HTML","CSS","JS"],colors:["#a7b4c9","#5c7db8"]},
  {title:"ระบบแบรนด์",type:"design",label:"ดีไซน์",desc:"โลโก้ สี และตัวอักษรสำหรับธุรกิจขนาดเล็ก พร้อมคู่มือการใช้งาน",tags:["Figma","Illustrator"],colors:["#7fa6b8","#4f6fa8"]},
  {title:"แดชบอร์ดยอดขาย",type:"web",label:"เว็บ",desc:"หน้าสรุปยอดขายแบบเรียลไทม์ อ่านง่ายในหน้าเดียว",tags:["Vue","Chart.js"],colors:["#5a78b5","#b3bfd4"]},
  {title:"แอปออกกำลังกาย",type:"app",label:"แอป",desc:"ติดตามการออกกำลังกายรายวันพร้อมกราฟความคืบหน้า",tags:["Flutter"],colors:["#6aa0b4","#8fa3c8"]},
  {title:"โปสเตอร์งานดนตรี",type:"design",label:"ดีไซน์",desc:"ชุดโปสเตอร์และสื่อออนไลน์สำหรับงานดนตรีประจำปี",tags:["Photoshop","Figma"],colors:["#8a96b8","#3f5b94"]}
];

const $ = s => document.querySelector(s);
const pages = [...document.querySelectorAll('.page')];
const N = pages.length;
const dur = 1050;           // ต้องตรงกับ --dur ใน CSS
let cur = 0, busy = false;

// ลำดับการโผล่ของข้อความในแต่ละหน้า
pages.forEach(p=>p.querySelectorAll('[data-r]').forEach((el,i)=>el.style.setProperty('--i',i)));

// จุดนำทางด้านขวา
const dots = $('#dots');
pages.forEach((p,i)=>{
  const b = document.createElement('button');
  b.setAttribute('aria-label','ไปหน้า '+(i+1)+': '+p.getAttribute('aria-label'));
  b.addEventListener('click',()=>go(i));
  dots.appendChild(b);
});

function render(){
  pages.forEach((p,i)=>{
    p.classList.toggle('active', i===cur);
    p.classList.toggle('before', i<cur);
    p.classList.toggle('after', i>cur);
    p.classList.toggle('near', Math.abs(i-cur)===1);
    p.inert = i!==cur;
  });
  [...dots.children].forEach((d,i)=>d.classList.toggle('on',i===cur));
  document.querySelectorAll('nav a[data-go]').forEach(a=>a.classList.toggle('on',+a.dataset.go===cur));
  $('#bar').style.transform = `scaleX(${(cur+1)/N})`;
  $('#hint').classList.toggle('off', cur===N-1);
  const c = $('#cur'); c.classList.add('swap');
  setTimeout(()=>{ c.textContent = String(cur+1).padStart(2,'0'); c.classList.remove('swap'); },300);
  const inner = pages[cur].querySelector('.inner'); if(inner) inner.scrollTop = 0;
}

function go(i){
  i = Math.max(0, Math.min(N-1, i));
  if(i===cur || busy) return;
  busy = true; cur = i; render();
  history.replaceState(null,'','#'+pages[cur].id);
  setTimeout(()=>busy=false, dur+80);
}
const next = ()=>go(cur+1), prev = ()=>go(cur-1);

// ถ้าเนื้อหาในหน้ายาวกว่าจอ ให้เลื่อนในหน้านั้นก่อน แล้วค่อยเปลี่ยนหน้าเมื่อสุดขอบ
function canScroll(dir){
  const el = pages[cur].querySelector('.inner');
  if(!el || el.scrollHeight<=el.clientHeight+2) return false;
  return dir>0 ? el.scrollTop+el.clientHeight < el.scrollHeight-2 : el.scrollTop>2;
}
const dialogOpen = ()=>$('#dlg').open;

// เมาส์ล้อ / ทัชแพด
let lastT = 0, lastD = 0;
addEventListener('wheel',e=>{
  if(dialogOpen()) return;
  const d = e.deltaY;
  if(Math.abs(d)<4) return;
  if(canScroll(d)) return;
  e.preventDefault();
  const now = performance.now();
  const fresh = now-lastT>140 || Math.abs(d)>lastD*1.6;   // แยกการเลื่อนครั้งใหม่ออกจากแรงเฉื่อยของทัชแพด
  lastT = now; lastD = Math.abs(d);
  if(busy || !fresh) return;
  d>0 ? next() : prev();
},{passive:false});

// คีย์บอร์ด
addEventListener('keydown',e=>{
  if(dialogOpen() || /INPUT|TEXTAREA/.test(document.activeElement.tagName)) return;
  const k = e.key;
  if(['ArrowDown','PageDown'].includes(k) || (k===' '&&!e.shiftKey)){ if(!canScroll(1)){e.preventDefault();next();} }
  else if(['ArrowUp','PageUp'].includes(k) || (k===' '&&e.shiftKey)){ if(!canScroll(-1)){e.preventDefault();prev();} }
  else if(k==='Home'){ e.preventDefault(); go(0); }
  else if(k==='End'){ e.preventDefault(); go(N-1); }
});

// ปัดบนมือถือ
let ty = null, tx = null;
addEventListener('touchstart',e=>{ ty = e.touches[0].clientY; tx = e.touches[0].clientX; },{passive:true});
addEventListener('touchend',e=>{
  if(ty===null || dialogOpen()) return;
  const dy = ty-e.changedTouches[0].clientY, dx = tx-e.changedTouches[0].clientX;
  ty = null;
  if(Math.abs(dy)<50 || Math.abs(dy)<Math.abs(dx)) return;
  if(canScroll(dy)) return;
  dy>0 ? next() : prev();
},{passive:true});

// ลิงก์ในหน้า
document.querySelectorAll('[data-go]').forEach(a=>a.addEventListener('click',e=>{ e.preventDefault(); go(+a.dataset.go); }));

// ===== เอฟเฟกต์ตามเมาส์ =====
const blobs = [...document.querySelectorAll('.blobs i')];
const glow = $('.cursor'), h1 = $('#h1');
addEventListener('pointermove',e=>{
  const x = e.clientX/innerWidth-.5, y = e.clientY/innerHeight-.5;
  blobs.forEach((b,i)=>{ const k=(i+1)*28; b.style.transform=`translate(${-x*k}px,${-y*k}px)`; });
  glow.classList.add('on');
  glow.style.transform = `translate(${e.clientX}px,${e.clientY}px)`;
  h1.style.transform = `translate(${x*16}px,${y*10}px)`;
});
document.documentElement.addEventListener('pointerleave',()=>glow.classList.remove('on'));

// ===== การ์ดผลงาน =====
const grid = $('#grid'), dlg = $('#dlg');
PROJECTS.forEach(p=>{
  const b = document.createElement('button');
  b.className = 'card glass';
  b.dataset.type = p.type;
  b.innerHTML = `<div class="art" style="background:linear-gradient(135deg,${p.colors[0]},${p.colors[1]})"></div>
    <small>${p.label}</small><h3>${p.title}</h3><span class="go">${p.url?"ดูรายละเอียดและเปิดเว็บ":"ดูรายละเอียด"}</span>`;
  if(p.live) b.insertAdjacentHTML('afterbegin','<span class="live">ออนไลน์</span>');
  b.addEventListener('pointermove',e=>{
    const r = b.getBoundingClientRect();
    const px = (e.clientX-r.left)/r.width, py = (e.clientY-r.top)/r.height;
    b.style.setProperty('--mx',(px*r.width)+'px');
    b.style.setProperty('--my',(py*r.height)+'px');
    b.style.setProperty('--ry',((px-.5)*10)+'deg');
    b.style.setProperty('--rx',((.5-py)*10)+'deg');
  });
  b.addEventListener('pointerleave',()=>{ b.style.setProperty('--rx','0deg'); b.style.setProperty('--ry','0deg'); });
  b.addEventListener('click',()=>{
    dc.textContent = p.label; dt.textContent = p.title; dd.textContent = p.desc;
    dk.innerHTML = p.tags.map(t=>`<span>${t}</span>`).join('');
    dl.hidden = dn.hidden = !p.url;
    if(p.url){ dl.href = p.url; dn.textContent = 'เว็บอยู่บน Render แผนฟรี การเปิดครั้งแรกอาจใช้เวลาโหลดสักครู่'; }
    dlg.showModal();
  });
  grid.appendChild(b);
});

document.querySelectorAll('.tabs button').forEach(btn=>btn.addEventListener('click',()=>{
  document.querySelectorAll('.tabs button').forEach(x=>x.setAttribute('aria-pressed', x===btn));
  grid.querySelectorAll('.card').forEach(c=>{
    c.hidden = btn.dataset.f!=='all' && c.dataset.type!==btn.dataset.f;
  });
}));

dlg.querySelector('.x').addEventListener('click',()=>dlg.close());
dlg.addEventListener('click',e=>{ if(e.target===dlg) dlg.close(); });

// สลับโหมดสว่าง/มืด
$('#theme').addEventListener('click',()=>{
  const r = document.documentElement;
  r.dataset.theme = getComputedStyle(r).colorScheme==='dark' ? 'light' : 'dark';
});

// เริ่มต้น (รองรับเปิดลิงก์ที่มี #work เป็นต้น)
const start = pages.findIndex(p=>'#'+p.id===location.hash);
cur = start>=0 ? start : 0;
pages.forEach(p=>p.style.transition='none'); render();
requestAnimationFrame(()=>requestAnimationFrame(()=>pages.forEach(p=>p.style.transition='')));
