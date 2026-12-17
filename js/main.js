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

const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const cl = (x,a=0,b=1) => Math.min(b,Math.max(a,x)), ez = t => t*t*(3-2*t);

// ลายเส้นภูเขาพื้นหลัง
let d = '';
for(let i=1;i<=16;i++) for(const [cx,cy,k] of [[.25,.35,1],[.8,.8,1.3]]){
  let p = '';
  for(let a=0;a<=64;a++){
    const t = a/64*6.2832, r = (i*34+20)*k*(1+.12*Math.sin(3*t+i*.5)+.07*Math.cos(5*t-i*.3));
    p += (a?'L':'M')+(cx*1600+r*Math.cos(t)*1.4).toFixed(0)+' '+(cy*900+r*Math.sin(t)).toFixed(0);
  }
  d += p+'Z';
}
const T = $('#topo');
T.setAttribute('viewBox','0 0 1600 900'); T.setAttribute('preserveAspectRatio','xMidYMid slice');
T.innerHTML = `<path d="${d}" fill="none" stroke="#fff" stroke-opacity=".06" stroke-width="1.2"/>`;

// การ์ดผลงาน
const track = $('#track'), dlg = $('#dlg');
$('#np').textContent = PROJECTS.length;
track.innerHTML = PROJECTS.map((p,i)=>`<article class="card" data-t="${p.type}"><div class="art" style="--a:${p.colors[0]};--b:${p.colors[1]}"><em>0${i+1}</em>${p.live?'<span>ออนไลน์</span>':''}</div><h3>${p.title}</h3><p>${p.desc}</p><button data-i="${i}">ดูรายละเอียด</button></article>`).join('');
track.addEventListener('click',e=>{
  const b = e.target.closest('button[data-i]'); if(!b) return;
  const p = PROJECTS[b.dataset.i];
  $('#dc').textContent = p.label; $('#dt').textContent = p.title; $('#dd').textContent = p.desc;
  $('#dk').innerHTML = p.tags.map(t=>`<span>${t}</span>`).join('');
  $('#dl').hidden = $('#dn').hidden = !p.url;
  if(p.url){ $('#dl').href = p.url; $('#dn').textContent = 'เว็บอยู่บน Render แผนฟรี การเปิดครั้งแรกอาจใช้เวลาโหลดสักครู่'; }
  dlg.showModal();
});
dlg.addEventListener('click',e=>{ if(e.target===dlg || e.target.closest('.x')) dlg.close(); });
$$('.tabs button').forEach(b=>b.addEventListener('click',()=>{
  $$('.tabs button').forEach(x=>x.setAttribute('aria-pressed',x===b));
  $$('.card').forEach(c=>c.hidden = b.dataset.f!=='all' && c.dataset.t!==b.dataset.f);
  track.scrollLeft = 0;
}));

// ไทม์ไลน์ติดสีเมื่ออยู่กลางจอ
const io = new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('on',e.isIntersecting)),{rootMargin:'-40% 0px -40% 0px'});
$$('.tl li').forEach(li=>io.observe(li));

// รูปโปรไฟล์: เอาเมาส์ชี้แล้วเผยอีกสีตามตำแหน่ง
const ph = $('#photo');
ph.addEventListener('pointermove',e=>{
  const r = ph.getBoundingClientRect();
  ph.style.setProperty('--mx',(e.clientX-r.left)+'px'); ph.style.setProperty('--my',(e.clientY-r.top)+'px');
});

// ===== ฉากที่ขยับตามการเลื่อน =====
const secs = ['home','about','work'].map(id=>document.getElementById(id));
const links = $$('nav a'), mas = $('#mas'), nav = $('#nav');
const L = {}; $$('[data-l]').forEach(e=>L[e.dataset.l]=e);
const pr = (el,y) => cl((y-el.offsetTop)/(el.offsetHeight-innerHeight));
let y = scrollY, cur = -1;

(function tick(){
  y += (scrollY-y)*.12; if(Math.abs(scrollY-y)<.3) y = scrollY;

  // หน้าแรก: ต้นไม้ถอยออก ภูเขาและคนขยับ ข้อความลอยขึ้น แล้วค่อยมืด
  const p = pr(secs[0],y);
  L.sky.style.transform = `translate(${FX.mx*-6}px,${FX.my*-4}px) scale(${1.04+p*.12})`;
  L.mtn.style.transform = `translate(${FX.mx*-16}px,${p*90+FX.my*-8}px) scale(${1+p*.3})`;
  L.me.style.transform = `translate(${FX.mx*-26}px,${p*150+FX.my*-12}px) scale(${1+p*.4})`;
  // ต้นไม้ปิดจอไว้ก่อน แล้วค่อยแหวกออกสองข้าง
  const W = innerWidth;
  L.tl.style.transform = `translateX(${-p*W*.8}px) scale(${1+p*.3})`;
  L.tr.style.transform = `translateX(${p*W*.8}px) scale(${1+p*.3})`;
  const t = ez(cl((p-.22)/.45));
  $('#ht').style.cssText = `opacity:${t};transform:translateY(${(1-t)*55}vh)`;
  $('#hf').style.opacity = cl((p-.8)/.2);
  $('#cue').style.opacity = 1-cl(p*6);

  // ผลงาน: แผ่นสีขาวเอียงๆ ขยายจนเต็มจอ แล้วผลงานค่อยๆ เลื่อนไปทางข้างตามการเลื่อนเมาส์
  const E = innerHeight*.9, trk = $('#track'), tr = Math.max(0,trk.scrollWidth-innerWidth), D = E+tr*1.1;
  const H = Math.round(innerHeight+D); if(Math.abs(secs[2].offsetHeight-H)>2) secs[2].style.height = H+'px';
  const sy = y-secs[2].offsetTop, r = ez(cl(sy/E)), hz = cl((sy-E)/(tr*1.1||1));
  $('#wipe').style.cssText = `transform:rotate(${(1-r)*-9}deg) scale(${.3+.72*r});border-radius:${(1-r)*70}px`;
  $('#wt').style.transform = `translateY(${(1-r)*28}vh) scale(${1+(1-r)*.7})`;
  const c = ez(cl((sy-E*.85)/(E*.3))), wc = $('#wc');
  wc.style.opacity = c; wc.style.pointerEvents = c>.5?'auto':'none';
  trk.style.transform = `translateX(${-hz*tr}px)`; $('#hp').style.transform = `scaleX(${hz})`;

  // เมนู
  let a = 0; secs.forEach((s,i)=>{ if(s.offsetTop<=y+innerHeight*.45) a = i; });
  if(a!==cur){
    cur = a; links.forEach((l,i)=>l.classList.toggle('on',i===a));
    mas.style.left = (links[a].offsetLeft+links[a].offsetWidth/2)+'px';
  }
  nav.classList.toggle('lite', a===2 && r>.5);
  requestAnimationFrame(tick);
})();
