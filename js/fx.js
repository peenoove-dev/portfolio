// เอฟเฟกต์เสริม: โหลดดิ้ง เคอร์เซอร์ ตัวหนังสือโผล่ ปุ่มดูดเมาส์ การ์ดเอียง หิ่งห้อย
const FX = {mx:0, my:0};
(()=>{
const $$ = s => [...document.querySelectorAll(s)], fine = matchMedia('(hover:hover)').matches;
// โหลดดิ้ง
const ld = document.getElementById('load'), lc = document.getElementById('lc'); let n = 0;
document.body.style.overflow = 'hidden';
const done = () => { ld.classList.add('out'); document.body.style.overflow = ''; document.body.classList.add('ready'); };
const t = setInterval(()=>{ n = Math.min(100,n+Math.ceil(Math.random()*9)); lc.textContent = n; if(n>=100){ clearInterval(t); setTimeout(done,250); } },45);
setTimeout(()=>{ if(!document.body.classList.contains('ready')) done(); },3500);
// ตัวหนังสือแยกคำแล้วเลื่อนขึ้นทีละคำ
const seg = typeof Intl.Segmenter==='function' ? new Intl.Segmenter('th',{granularity:'word'}) : null;
$$('[data-split]').forEach(el=>{
  let i = 0; const out = [];
  el.childNodes.forEach(nd=>{
    if(nd.nodeType!==3){ out.push('<br>'); return; }
    const parts = seg ? [...seg.segment(nd.textContent)].map(s=>s.segment) : nd.textContent.split(/(\s+)/);
    parts.forEach(w=>{ out.push(w.trim()? `<span class="w"><span style="--i:${i++}">${w}</span></span>` : ' '); });
  });
  el.setAttribute('aria-label',el.textContent); el.innerHTML = out.join('');
});
const io = new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } }),{threshold:.25});
$$('[data-split],[data-r]').forEach(e=>io.observe(e));
// แถบคำเลื่อนข้างๆ
const sk = ['JavaScript','Node.js','Render','Upstash Redis','Figma','UI Design','Web App','Git'];
const row = sk.map(s=>`<span>${s}</span>`).join('');
document.getElementById('mq').innerHTML = `<div>${row}</div><div>${row}</div>`;
// ตัวเลขในโฟลเดอร์นับขึ้น
const cio = new IntersectionObserver(es=>es.forEach(e=>{
  if(!e.isIntersecting) return; cio.unobserve(e.target);
  const b = e.target.querySelector('b'), to = +b.textContent || 0, t0 = performance.now();
  (function f(now){ const k = Math.min(1,(now-t0)/1100); b.textContent = Math.round(to*(1-Math.pow(1-k,3))); if(k<1) requestAnimationFrame(f); })(t0);
}),{threshold:.6});
$$('.folder').forEach(f=>cio.observe(f));
// แถบความคืบหน้าการเลื่อน
const bar = document.getElementById('bar');
addEventListener('scroll',()=>{ bar.style.transform = `scaleX(${scrollY/(document.documentElement.scrollHeight-innerHeight||1)})`; },{passive:true});
// หิ่งห้อยในฉากหน้าแรก
const st = document.querySelector('#home .stage'), fd = document.getElementById('hf');
for(let i=0;i<24;i++){ const f = document.createElement('i'); f.className = 'l ff';
  f.style.cssText = `left:${Math.random()*100}%;top:${35+Math.random()*60}%;--s:${2+Math.random()*3}px;--t:${5+Math.random()*6}s;--dl:${-Math.random()*8}s;--dx:${(Math.random()-.5)*80}px;--dy:${-20-Math.random()*70}px`;
  st.insertBefore(f,fd); }
if(!fine) return;
// เคอร์เซอร์วงแหวน + พารัลแลกซ์ตามเมาส์ + ปุ่มดูดเมาส์ + การ์ดเอียง
const cur = document.getElementById('cur'); let tx = 0, ty = 0, cx = 0, cy = 0, tmx = 0, tmy = 0;
addEventListener('pointermove',e=>{
  tx = e.clientX; ty = e.clientY; tmx = (tx/innerWidth-.5)*2; tmy = (ty/innerHeight-.5)*2;
  cur.classList.toggle('h',!!e.target.closest('a,button,.card,.photo'));
  const m = e.target.closest('.btn,.arrows button');
  $$('.btn,.arrows button').forEach(x=>{ if(x!==m) x.style.translate=''; });
  if(m){ const r = m.getBoundingClientRect(); m.style.translate = `${(e.clientX-r.left-r.width/2)*.3}px ${(e.clientY-r.top-r.height/2)*.4}px`; }
  const c = e.target.closest('.card');
  if(c){ const r = c.getBoundingClientRect(); c.style.setProperty('--ry',((e.clientX-r.left)/r.width-.5)*12+'deg'); c.style.setProperty('--rx',-((e.clientY-r.top)/r.height-.5)*12+'deg'); }
});
document.addEventListener('pointerout',e=>{ const c = e.target.closest&&e.target.closest('.card'); if(c){ c.style.setProperty('--rx','0deg'); c.style.setProperty('--ry','0deg'); } });
(function loop(){ cx += (tx-cx)*.18; cy += (ty-cy)*.18; cur.style.transform = `translate(${cx}px,${cy}px)`;
  FX.mx += (tmx-FX.mx)*.06; FX.my += (tmy-FX.my)*.06; requestAnimationFrame(loop); })();
})();
