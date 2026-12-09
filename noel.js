(() => {
 const now=new Date(); if (!(now.getMonth()===11 || (now.getMonth()===0 && now.getDate()<7))) return;
 document.documentElement.classList.add('noel');
 const gallery=document.querySelector('#gallery');
 const hero=document.querySelector('.hero');
 if(hero && !hero.querySelector('.hero-noel')){const decor=document.createElement('span');decor.className='hero-noel';decor.setAttribute('aria-hidden','true');hero.append(decor);}
 const assets = { rolex: 'noel-rolex.webp', apple: 'noel-apple.webp', generic: 'noel-decor.webp' };
 function decorate(){
   for(const card of gallery.querySelectorAll('.card-preview')){
     if(card.querySelector('.noel-decor') || !card.querySelector('img')) continue;
     if(getComputedStyle(card).position==='static') card.style.position='relative';
     const overlay=document.createElement('span');
     overlay.className='noel-decor'; overlay.setAttribute('aria-hidden','true');
     overlay.style.cssText='position:absolute;inset:0 0 auto auto;width:80%;height:auto;aspect-ratio:3/1;display:block;pointer-events:none;z-index:3;background:transparent;overflow:visible;';
     const title = card.closest('.card')?.querySelector('h3')?.textContent || '';
     const file = /rolex/i.test(title) ? assets.rolex : /airpods|iphone|ipod|apple|macbook|ipad/i.test(title) ? assets.apple : assets.generic;
     const asset = new URL(file, document.baseURI).href;
     overlay.style.backgroundImage=`url("${asset}")`;
     overlay.style.backgroundSize='100% 100%'; overlay.style.backgroundRepeat='no-repeat';
     card.append(overlay);
   }
 }
 if(gallery){new MutationObserver(decorate).observe(gallery,{childList:true,subtree:true});decorate();}
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches){const snow=document.createElement('div');snow.className='noel-snow';snow.setAttribute('aria-hidden','true');for(let i=0;i<45;i++){const f=document.createElement('i');f.style.cssText=`left:${Math.random()*100}%;--size:${2+Math.random()*4}px;--duration:${12+Math.random()*18}s;--delay:-${Math.random()*30}s;--drift:${Math.random()*90-45}px;opacity:${.2+Math.random()*.55}`;snow.append(f);}document.body.append(snow);}
})();
