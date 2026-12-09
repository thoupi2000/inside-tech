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
     if (/essence de l[’']imaginaire/i.test(title)) {
       const emblem=document.createElement('span');
       emblem.style.cssText='position:absolute;left:84.1%;top:46%;width:7.3%;aspect-ratio:1;pointer-events:none;filter:drop-shadow(0 1px 2px #410800);';
       emblem.style.background='center / contain no-repeat url("data:image/svg+xml,'+encodeURIComponent("<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><defs><linearGradient id=\"g\" x2=\".8\" y2=\"1\"><stop stop-color=\"#fff5c7\"/><stop offset=\".45\" stop-color=\"#eac16b\"/><stop offset=\"1\" stop-color=\"#a96c20\"/></linearGradient></defs><path fill=\"url(#g)\" stroke=\"#ffe5a0\" stroke-width=\".8\" d=\"M50 4C36 22 38 31 45 47C28 19 8 30 10 47C11 60 23 64 30 55C20 55 21 43 29 44C39 45 43 56 43 64H32V71H43C42 82 35 85 29 85C36 91 44 89 50 97C56 89 64 91 71 85C65 85 58 82 57 71H68V64H57C57 56 61 45 71 44C79 43 80 55 70 55C77 64 89 60 90 47C92 30 72 19 55 47C62 31 64 22 50 4Z\"/></svg>")+'")';
       overlay.append(emblem);
     }
     if (/mont\s*blanc/i.test(title)) {
       const emblem=document.createElement('span');
       emblem.style.cssText='position:absolute;left:84.1%;top:46%;width:7.3%;aspect-ratio:1;pointer-events:none;filter:drop-shadow(0 1px 2px #410800);';
       emblem.style.background='center / contain no-repeat url("data:image/svg+xml,'+encodeURIComponent("<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><path fill=\"#fffdf5\" d=\"M50 5 C65 5 61 24 72 29 C83 35 94 23 98 37 C102 51 84 54 84 65 C84 77 94 86 81 93 C68 100 60 82 50 82 C40 82 32 100 19 93 C6 86 16 77 16 65 C16 54 -2 51 2 37 C6 23 17 35 28 29 C39 24 35 5 50 5Z\"/></svg>")+'")';
       overlay.append(emblem);
     }
     if (/playstation|ps5/i.test(title)) {
       const emblem=document.createElement('span');
       emblem.style.cssText='position:absolute;left:84.1%;top:46%;width:7.3%;aspect-ratio:1;pointer-events:none;filter:drop-shadow(0 1px 2px #410800);';
       emblem.style.background='center / contain no-repeat url("data:image/svg+xml,'+encodeURIComponent("<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\"><path fill=\"#fffdf5\" d=\"M8.985 2.596v17.548l3.915 1.26V6.69c0-.69.307-1.15.8-.99.64.18.766.81.766 1.5v5.877c2.44 1.18 4.36 0 4.36-3.13 0-3.21-1.12-4.64-4.48-5.8L8.985 2.596zM13.644 18.855l6.297-2.27c.714-.254.825-.617.246-.808-.58-.19-1.627-.138-2.342.12l-4.201 1.49v-2.35l.242-.082s1.215-.432 2.925-.62c1.71-.19 3.805.026 5.45.65 1.85.59 2.06 1.45 1.59 2.05-.47.59-1.62 1.01-1.62 1.01l-8.587 3.11v-2.3zM1.81 18.57c-1.9-.54-2.22-1.66-1.35-2.31.81-.6 2.19-1.05 2.19-1.05l5.55-1.98v2.25l-3.99 1.44c-.71.25-.82.61-.24.8.58.19 1.63.14 2.34-.12l1.89-.69v2.02c-.12.02-.25.04-.38.06-1.93.32-3.99.19-6.01-.42z\"/></svg>")+'")';
       overlay.append(emblem);
     }
     card.append(overlay);
   }
 }
 if(gallery){new MutationObserver(decorate).observe(gallery,{childList:true,subtree:true});decorate();}
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches){const snow=document.createElement('div');snow.className='noel-snow';snow.setAttribute('aria-hidden','true');for(let i=0;i<45;i++){const f=document.createElement('i');f.style.cssText=`left:${Math.random()*100}%;--size:${2+Math.random()*4}px;--duration:${12+Math.random()*18}s;--delay:-${Math.random()*30}s;--drift:${Math.random()*90-45}px;opacity:${.2+Math.random()*.55}`;snow.append(f);}document.body.append(snow);}
})();
