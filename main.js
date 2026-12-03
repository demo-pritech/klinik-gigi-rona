{
  const menu=document.querySelector('.menu'),nav=document.querySelector('.nav');
  if(menu)menu.addEventListener('click',()=>{const o=nav.classList.toggle('open');menu.setAttribute('aria-expanded',o)});
  const d=new Date().getDay();
  document.querySelectorAll('.hours tr[data-d]').forEach(tr=>{if(tr.dataset.d.split(',').includes(String(d)))tr.classList.add('today')});
  const y=document.querySelector('[data-year]');if(y)y.textContent=new Date().getFullYear();

  // gallery
  const figs=[...document.querySelectorAll('.gal figure')];
  document.querySelectorAll('.filters button').forEach(b=>b.addEventListener('click',()=>{
    document.querySelectorAll('.filters button').forEach(x=>x.setAttribute('aria-pressed',x===b));
    figs.forEach(f=>f.hidden=!(b.dataset.f==='all'||f.dataset.c===b.dataset.f));
  }));
  const lb=document.querySelector('.lb');
  if(lb){
    let i=0;const box=lb.querySelector('.pic'),cap=lb.querySelector('.cap');
    const vis=()=>figs.filter(f=>!f.hidden);
    const show=n=>{const v=vis();i=(n+v.length)%v.length;box.innerHTML=v[i].querySelector('svg').outerHTML;cap.textContent=v[i].querySelector('figcaption b').textContent;lb.classList.add('on');lb.querySelector('.x').focus()};
    figs.forEach(f=>{f.tabIndex=0;f.setAttribute('role','button');f.addEventListener('click',()=>show(vis().indexOf(f)));f.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();show(vis().indexOf(f))}})});
    lb.querySelector('.x').addEventListener('click',()=>lb.classList.remove('on'));
    lb.querySelector('.prev').addEventListener('click',()=>show(i-1));
    lb.querySelector('.next').addEventListener('click',()=>show(i+1));
    lb.addEventListener('click',e=>{if(e.target===lb)lb.classList.remove('on')});
    document.addEventListener('keydown',e=>{if(!lb.classList.contains('on'))return;if(e.key==='Escape')lb.classList.remove('on');if(e.key==='ArrowLeft')show(i-1);if(e.key==='ArrowRight')show(i+1)});
  }

  // contact form
  const form=document.querySelector('#kontak-form');
  if(form)form.addEventListener('submit',e=>{
    e.preventDefault();
    const v=n=>form.elements[n].value.trim();
    if(!v('nama')||!v('telepon')){form.querySelector('.note').textContent='Mohon isi nama dan nomor telepon.';form.querySelector('.note').classList.add('on');return}
    const msg=`Halo Klinik Gigi Rona, saya ${v('nama')} (${v('telepon')}). Saya ingin membuat janji untuk ${v('layanan')}${v('tanggal')?' pada '+v('tanggal'):''}. ${v('pesan')}`;
    const url='https://wa.me/6281200000000?text='+encodeURIComponent(msg);
    const n=form.querySelector('.note');
    n.innerHTML='';
    n.append('Terima kasih, '+v('nama')+'. Ini website demo, jadi pesan tidak dikirim otomatis. Lanjutkan lewat WhatsApp: ');
    const a=document.createElement('a');a.href=url;a.textContent='kirim pesan ke WhatsApp klinik';a.target='_blank';a.rel='noopener';n.append(a);
    n.classList.add('on');
  });
}
{
  const o=document.querySelector('[data-open]');
  if(o){const d=new Date().getDay();o.textContent=d===0?'Minggu tutup, buka lagi Senin 09.00':d===6?'09.00 - 16.00':'09.00 - 20.00';
    if(d===0)o.previousElementSibling.textContent='Hari ini tutup';}
}
{
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  // header shadow once the page scrolls
  const top=document.querySelector('.top');
  const onScroll=()=>top&&top.classList.toggle('scrolled',scrollY>8);
  addEventListener('scroll',onScroll,{passive:true});onScroll();

  // scroll reveal with a small stagger between siblings
  const sel='.strip,.band .head,.card,.grid2>*,.ctaband,.gal figure,.faq details,.filters,.map,.band>.wrap>h2,.band>.wrap>p';
  const els=[...document.querySelectorAll(sel)].filter(el=>!el.closest('.hero')&&!el.parentElement.closest('[data-rv]'));
  els.forEach(el=>el.setAttribute('data-rv',''));
  const groups=new Map();
  els.forEach(el=>{const p=el.parentElement;const n=groups.get(p)||0;el.style.setProperty('--d',Math.min(n,6)*0.07+'s');groups.set(p,n+1)});
  const show=el=>{el.classList.add('in');el.querySelectorAll('.map').forEach(m=>m.classList.add('in'))};
  if(reduce||!('IntersectionObserver' in window)){els.forEach(show)}
  else{
    const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){show(e.target);io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px',threshold:.08});
    els.forEach(el=>io.observe(el));
    // safety net: anything already above the fold line (fast scroll, anchor jump) is shown too
    let t=0;const sweep=()=>{t=0;const h=innerHeight*.92;els.forEach(el=>{if(!el.classList.contains('in')&&el.getBoundingClientRect().top<h){show(el);io.unobserve(el)}})};
    addEventListener('scroll',()=>{if(!t)t=setTimeout(sweep,80)},{passive:true});sweep();
  }
  // after a reveal finishes, drop the delay so hover feels instant
  els.forEach(el=>el.addEventListener('transitionend',e=>{if(e.target===el&&e.propertyName==='transform'&&el.classList.contains('in')){el.removeAttribute('data-rv');el.style.removeProperty('--d')}}));

  // gallery: re-animate the cards that a filter brings back
  document.querySelectorAll('.filters button').forEach(b=>b.addEventListener('click',()=>{
    let i=0;document.querySelectorAll('.gal figure').forEach(f=>{f.classList.remove('pop');if(!f.hidden){void f.offsetWidth;f.style.setProperty('--d',(i++*0.05)+'s');f.classList.add('pop')}});
  }));
}
{
  const root=document.documentElement,btn=document.querySelector('.theme');
  const meta=document.querySelector('meta[name=theme-color]');
  const sync=()=>{const dark=root.dataset.theme==='dark';
    if(btn){btn.setAttribute('aria-label',dark?'Ganti ke tema terang':'Ganti ke tema gelap');btn.setAttribute('aria-pressed',dark)}
    if(meta)meta.content=dark?'#0d1918':'#0f766e'};
  sync();
  if(btn)btn.addEventListener('click',()=>{
    const next=root.dataset.theme==='dark'?'light':'dark';
    if(!matchMedia('(prefers-reduced-motion: reduce)').matches){root.classList.add('theme-anim');setTimeout(()=>root.classList.remove('theme-anim'),400)}
    root.dataset.theme=next;try{localStorage.setItem('rona-theme',next)}catch(e){}
    sync();
  });
}
/* ================= v2 interactions ================= */
{
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];

  // --- Rona: eyes follow the pointer, blink, hop + tips on click
  const mascots=$$('svg.mascot');
  let px=innerWidth/2,py=innerHeight/3,raf=0;
  const look=()=>{raf=0;mascots.forEach(m=>{const r=m.getBoundingClientRect();if(!r.width||r.bottom<0||r.top>innerHeight)return;
    const cx=r.left+r.width*.5,cy=r.top+r.height*.42,dx=px-cx,dy=py-cy,d=Math.hypot(dx,dy)||1,k=Math.min(1,d/260);
    const f=m.querySelector('.m-face');if(f)f.style.transform=`translate(${(dx/d*6*k).toFixed(1)}px,${(dy/d*4*k).toFixed(1)}px)`;})};
  addEventListener('pointermove',e=>{px=e.clientX;py=e.clientY;if(!raf)raf=requestAnimationFrame(look)},{passive:true});
  addEventListener('scroll',()=>{if(!raf)raf=requestAnimationFrame(look)},{passive:true});
  look();
  const blink=m=>{m.classList.add('blink');setTimeout(()=>m.classList.toggle('blink',false),140)};
  if(!reduce)mascots.forEach((m,i)=>{const loop=()=>{blink(m);setTimeout(loop,2600+Math.random()*3200)};setTimeout(loop,1200+i*700)});
  const tips=['Sikat gigi 2 kali sehari, 2 menit setiap kali.','Ganti sikat gigi setiap 3 bulan, atau saat bulunya mekar.','Pakai benang gigi sekali sehari untuk sela gigi.','Kurangi minuman manis di antara jam makan.','Periksa ke dokter gigi setiap 6 bulan, ya!','Sikat lidah juga, supaya napas tetap segar.','Anak mulai ke dokter gigi saat gigi pertama tumbuh.'];
  let ti=0;const btn=$('[data-mascot]'),bub=$('.m-bubble');
  if(btn&&bub)btn.addEventListener('click',()=>{const m=btn.querySelector('.mascot');
    bub.textContent=tips[ti++%tips.length];bub.classList.toggle('swap',false);void bub.offsetWidth;bub.classList.add('swap');
    m.classList.add('happy');btn.classList.toggle('hop',false);void btn.offsetWidth;btn.classList.add('hop');
    clearTimeout(btn._t);btn._t=setTimeout(()=>m.classList.toggle('happy',false),1400)});
  if(btn)btn.addEventListener('animationend',e=>{if(e.animationName==='hop')btn.classList.toggle('hop',false)});

  // --- hero parallax (pointer)
  const par=$('[data-parallax]');
  if(par&&!reduce&&matchMedia('(pointer:fine)').matches){
    const layers=$$('[data-depth]',par);
    par.addEventListener('pointermove',e=>{const r=par.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
      layers.forEach(l=>{const d=+l.dataset.depth;l.style.translate=`${(-x*d).toFixed(1)}px ${(-y*d).toFixed(1)}px`})});
    par.addEventListener('pointerleave',()=>layers.forEach(l=>l.style.translate='0 0'));
  }

  // --- live opening status (Mon-Fri 09-20, Sat 09-16, Sun closed)
  const H={1:[9,20],2:[9,20],3:[9,20],4:[9,20],5:[9,20],6:[9,16]};
  const status=()=>{const n=new Date(),d=n.getDay(),h=n.getHours()+n.getMinutes()/60,t=H[d];
    const pad=x=>String(x).padStart(2,'0')+'.00';
    if(t&&h>=t[0]&&h<t[1])return{open:true,title:'Buka sekarang',text:`Tutup pukul ${pad(t[1])}`};
    if(t&&h<t[0])return{open:false,title:'Belum buka',text:`Buka hari ini pukul ${pad(t[0])}`};
    let k=1;while(!H[(d+k)%7])k++;const nd=(d+k)%7,names=['Minggu','Senin','Selasa','Rabu','Kamis','Jumat','Sabtu'];
    return{open:false,title:'Sedang tutup',text:`Buka ${k===1?'besok':names[nd]} pukul ${pad(H[nd][0])}`}};
  const paint=()=>{const s=status();
    $$('[data-status-title]').forEach(e=>e.textContent=s.title);$$('[data-status]').forEach(e=>e.textContent=s.text);
    $$('.h-chip.c1').forEach(e=>e.classList.toggle('closed',!s.open));
    $$('[data-live]').forEach(e=>{e.classList.toggle('closed',!s.open);e.querySelector('span').textContent=`${s.title}. ${s.text}.`})};
  paint();setInterval(paint,60000);

  // --- need chooser (tabs with arrow keys)
  const tl=$('.pick-tabs');
  if(tl){const tabs=$$('[role=tab]',tl);
    const sel=t=>{tabs.forEach(x=>{const on=x===t;x.setAttribute('aria-selected',on);x.tabIndex=on?0:-1;document.getElementById(x.getAttribute('aria-controls')).hidden=!on})};
    tabs.forEach((t,i)=>{t.addEventListener('click',()=>sel(t));t.addEventListener('keydown',e=>{
      const k={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];if(k){e.preventDefault();const n=tabs[(i+k+tabs.length)%tabs.length];sel(n);n.focus()}})});
  }
  // remember the chosen service for the contact form
  $$('[data-svc]').forEach(a=>a.addEventListener('click',()=>{try{localStorage.setItem('rona-layanan',a.dataset.svc)}catch(e){}}));
  const ls=$('select#layanan');
  if(ls){let v=null;try{v=localStorage.getItem('rona-layanan');localStorage.setItem('rona-layanan','')}catch(e){}
    if(v){const o=[...ls.options].find(o=>o.text.toLowerCase()===v.toLowerCase());if(o){ls.value=o.value;ls.closest('div').classList.add('prefilled')}}}

  // --- before / after slider
  const ba=$('.ba');
  if(ba){const rg=$('.ba-range',ba);const set=v=>{ba.style.setProperty('--pos',v+'%');rg.value=v};
    rg.addEventListener('input',()=>set(rg.value));
    $$('[data-ba]').forEach(b=>b.addEventListener('click',()=>{$$('[data-ba]').forEach(x=>x.setAttribute('aria-pressed',x===b));
      $$('.ba-set',ba).forEach(s=>s.hidden=s.dataset.set!==b.dataset.ba);set(50)}));
    // one gentle demo sweep the first time it is seen, so people know it moves
    if(!reduce&&'IntersectionObserver' in window){const io=new IntersectionObserver(es=>{if(es[0].isIntersecting){io.disconnect();
      ba.classList.add('hint');set(22);setTimeout(()=>set(78),950);setTimeout(()=>set(50),1900);setTimeout(()=>ba.classList.toggle('hint',false),2900)}},{threshold:.6});io.observe(ba)}
  }

  // --- review scroller buttons
  const tr=$('.rev-track');
  if(tr){const step=d=>{const c=tr.querySelector('.rev');tr.scrollBy({left:d*(c?c.getBoundingClientRect().width+18:300),behavior:reduce?'auto':'smooth'})};
    const p=$('.rv-prev'),n=$('.rv-next');if(p)p.addEventListener('click',()=>step(-1));if(n)n.addEventListener('click',()=>step(1));
    tr.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();step(1)}if(e.key==='ArrowLeft'){e.preventDefault();step(-1)}});}

  // --- gentle 3D tilt on illustrations and cards (fine pointers only)
  if(!reduce&&matchMedia('(pointer:fine)').matches)$$('.tilt,.card,.rev,.gal figure').forEach(el=>{
    el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
      el.style.setProperty('--ry',(x*6).toFixed(2)+'deg');el.style.setProperty('--rx',(-y*6).toFixed(2)+'deg')});
    el.addEventListener('pointerleave',()=>{el.style.setProperty('--ry','0deg');el.style.setProperty('--rx','0deg')})});
}

/* round 2: review scroller edge fade only while more cards remain */
{
  const tr=document.querySelector('.rev-track');
  if(tr){const chk=()=>tr.classList.toggle('at-end',tr.scrollLeft+tr.clientWidth>=tr.scrollWidth-8);
    tr.addEventListener('scroll',chk,{passive:true});addEventListener('resize',chk);chk();}
}

/* v2.2: on phones, bring the chosen panel into view after tapping a need */
{
  const tabs=document.querySelector('.pick-tabs');
  if(tabs)tabs.addEventListener('click',e=>{const b=e.target.closest('[role=tab]');if(!b||!matchMedia('(max-width:520px)').matches)return;
    const p=document.getElementById(b.getAttribute('aria-controls'));if(!p)return;
    requestAnimationFrame(()=>{const r=p.getBoundingClientRect();if(r.top>innerHeight*.6)p.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth',block:'start'})})});
}
