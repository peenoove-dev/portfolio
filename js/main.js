// ===== ข้อมูลผลงาน: แก้ตรงนี้เป็นของจริงของคุณ =====
const PROJECTS = [
  {title:"แอปจดบันทึก",type:"app",label:"แอป",desc:"แอปจดบันทึกที่ซิงค์ข้ามอุปกรณ์ ออกแบบให้เปิดแล้วเขียนได้ทันที",tags:["React","Firebase"],colors:["#6f8fd8","#9aa9c9"]},
  {title:"เว็บร้านกาแฟ",type:"web",label:"เว็บ",desc:"เว็บไซต์ร้านกาแฟพร้อมเมนูและระบบจองโต๊ะ ใช้ได้ดีบนมือถือ",tags:["HTML","CSS","JS"],colors:["#a7b4c9","#5c7db8"]},
  {title:"ระบบแบรนด์",type:"design",label:"ดีไซน์",desc:"โลโก้ สี และตัวอักษรสำหรับธุรกิจขนาดเล็ก พร้อมคู่มือการใช้งาน",tags:["Figma","Illustrator"],colors:["#7fa6b8","#4f6fa8"]},
  {title:"แดชบอร์ดยอดขาย",type:"web",label:"เว็บ",desc:"หน้าสรุปยอดขายแบบเรียลไทม์ อ่านง่ายในหน้าเดียว",tags:["Vue","Chart.js"],colors:["#5a78b5","#b3bfd4"]},
  {title:"แอปออกกำลังกาย",type:"app",label:"แอป",desc:"ติดตามการออกกำลังกายรายวันพร้อมกราฟความคืบหน้า",tags:["Flutter"],colors:["#6aa0b4","#8fa3c8"]},
  {title:"โปสเตอร์งานดนตรี",type:"design",label:"ดีไซน์",desc:"ชุดโปสเตอร์และสื่อออนไลน์สำหรับงานดนตรีประจำปี",tags:["Photoshop","Figma"],colors:["#8a96b8","#3f5b94"]}
];

const grid = document.getElementById('grid');
const dlg = document.getElementById('dlg');

PROJECTS.forEach(p=>{
  const b = document.createElement('button');
  b.className = 'card glass reveal';
  b.dataset.type = p.type;
  b.innerHTML = `<div class="art" style="background:linear-gradient(135deg,${p.colors[0]},${p.colors[1]})"></div>
    <small>${p.label}</small><h3>${p.title}</h3><span class="go">ดูรายละเอียด</span>`;
  b.addEventListener('pointermove',e=>{
    const r = b.getBoundingClientRect();
    b.style.setProperty('--mx',(e.clientX-r.left)+'px');
    b.style.setProperty('--my',(e.clientY-r.top)+'px');
  });
  b.addEventListener('click',()=>{
    dc.textContent = p.label; dt.textContent = p.title; dd.textContent = p.desc;
    dk.innerHTML = p.tags.map(t=>`<span>${t}</span>`).join('');
    dlg.showModal();
  });
  grid.appendChild(b);
});

// กรองผลงาน
document.querySelectorAll('.tabs button').forEach(btn=>btn.addEventListener('click',()=>{
  document.querySelectorAll('.tabs button').forEach(x=>x.setAttribute('aria-pressed', x===btn));
  grid.querySelectorAll('.card').forEach(c=>{
    c.hidden = btn.dataset.f!=='all' && c.dataset.type!==btn.dataset.f;
  });
}));

// ปิดหน้าต่างรายละเอียด
dlg.querySelector('.x').addEventListener('click',()=>dlg.close());
dlg.addEventListener('click',e=>{ if(e.target===dlg) dlg.close(); });

// เลื่อนเจอแล้วค่อยๆ ชัด
const io = new IntersectionObserver(es=>es.forEach(e=>{
  if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); }
}),{threshold:.15});
document.querySelectorAll('.reveal').forEach((el,i)=>{ el.style.transitionDelay=(i%3)*90+'ms'; io.observe(el); });

// เมนูเบลอเพิ่มเมื่อเลื่อนลง
const nav = document.getElementById('nav');
const onScroll = ()=>nav.classList.toggle('scrolled', scrollY>40);
addEventListener('scroll',onScroll,{passive:true}); onScroll();

// สลับโหมดสว่าง/มืด
document.getElementById('theme').addEventListener('click',()=>{
  const r = document.documentElement;
  r.dataset.theme = getComputedStyle(r).colorScheme==='dark' ? 'light' : 'dark';
});
