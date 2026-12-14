// Filtri del portfolio
const fBtns=document.querySelectorAll('.filtri button');
fBtns.forEach(b=>b.addEventListener('click',()=>{
  fBtns.forEach(x=>x.setAttribute('aria-pressed',x===b));
  document.querySelectorAll('.lavori>[data-cat]').forEach(w=>{
    w.hidden=!(b.dataset.f==='tutti'||w.dataset.cat===b.dataset.f);
  });
}));

// Home: le foto si spostano seguendo il mouse
const hero=document.querySelector('.hero');
hero.addEventListener('pointermove',e=>{
  const r=hero.getBoundingClientRect();
  hero.style.setProperty('--mx',(e.clientX-r.left)/r.width-.5);
  hero.style.setProperty('--my',(e.clientY-r.top)/r.height-.5);
});

// Lavagna magnetica: trascina i pezzi
const board=document.getElementById('board');
let z=10;
board.querySelectorAll('.pin').forEach(p=>{
  p.addEventListener('pointerdown',e=>{
    const b=board.getBoundingClientRect(),r=p.getBoundingClientRect();
    const dx=e.clientX-r.left,dy=e.clientY-r.top;
    p.setPointerCapture(e.pointerId);
    p.style.zIndex=++z;p.classList.add('on');
    const move=ev=>{
      const x=Math.max(0,Math.min(b.width-r.width,ev.clientX-b.left-dx));
      const y=Math.max(0,Math.min(b.height-r.height,ev.clientY-b.top-dy));
      p.style.left=x/b.width*100+'%';p.style.top=y/b.height*100+'%';
    };
    const up=()=>{p.classList.remove('on');p.removeEventListener('pointermove',move);p.removeEventListener('pointerup',up)};
    p.addEventListener('pointermove',move);p.addEventListener('pointerup',up);
  });
});
document.getElementById('shuffle').addEventListener('click',()=>{
  const b=board.getBoundingClientRect();
  board.querySelectorAll('.pin').forEach(p=>{
    const w=p.offsetWidth/b.width*100,h=p.offsetHeight/b.height*100;
    p.style.left=(3+Math.random()*(94-w))+'%';
    p.style.top=(6+Math.random()*(91-h))+'%';
    p.style.setProperty('--r',(Math.random()*18-9)+'deg');
  });
});

// Video: il logo compare dalla trasparenza mentre scorri
const hdr=document.querySelector('header'),vlogo=document.querySelector('.vlogo'),scorri=document.querySelector('.scorri');
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
function onScroll(){
  document.documentElement.style.setProperty('--hh',hdr.offsetHeight+'px');
  const p=still?1:Math.min(1,Math.max(0,scrollY/(innerHeight*.55)));
  vlogo.style.opacity=p;scorri.style.opacity=1-p;
}
addEventListener('scroll',onScroll,{passive:true});addEventListener('resize',onScroll);onScroll();

// Video: fermo se il dispositivo chiede meno movimento
if(matchMedia('(prefers-reduced-motion:reduce)').matches){document.querySelector('.vid video').pause();}

// Archivio: clic su una foto per ingrandirla
const lb=document.getElementById('lb'),lbImg=lb.querySelector('img');
document.querySelectorAll('.masonry .f').forEach(b=>b.addEventListener('click',()=>{
  const i=b.querySelector('img');lbImg.src=i.src;lbImg.alt=i.alt;lb.showModal();
}));
lb.addEventListener('click',()=>lb.close());
