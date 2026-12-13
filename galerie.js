const root='https://pub-2916889a5e2b4feba86217bc09133622.r2.dev/Galerie/';
const gallery=document.querySelector('#gallery'), dialog=document.querySelector('dialog'), image=document.querySelector('#large-image'), viewport=dialog.querySelector('.viewport');
const variants=[['Micro activé','DualSense-Micro-actif'],['Micro coupé','- DualSense-Micro-coupe']];
let variant=0, full=false, background='blanc';
const url=(file)=>root+encodeURIComponent(variants[variant][1])+'/'+file;
const card=document.createElement('article');card.className='card';card.innerHTML='<button class="card-preview" aria-label="Agrandir la DualSense"><img alt="Manette DualSense" width="2560" height="1440"></button><div class="card-details"><p class="edition">Collection 01 · Gaming</p><h3>Manette DualSense</h3><div class="downloads"><select aria-label="État du micro"><option value="0">Micro activé</option><option value="1">Micro coupé</option></select><button class="download" type="button">Explorer l’œuvre</button></div></div>';gallery.append(card);
document.querySelector('#empty-gallery').hidden=true;
const preview=card.querySelector('img');
function fallback(img,file){img.onerror=()=>{img.onerror=null;if(variant===1)img.src=root+'DualSense-Micro-coupe/'+file;};img.src=url(file);}
function refresh(){fallback(preview,'apercu-qhd.webp');if(dialog.open)show();}
card.querySelector('select').onchange=e=>{variant=Number(e.target.value);refresh();};
const controls=document.querySelector('#viewer-download');controls.innerHTML='<div class="downloads"><select aria-label="Micro"><option value="0">Micro activé</option><option value="1">Micro coupé</option></select><select aria-label="Fond"><option value="blanc">Fond blanc</option><option value="transparent">Fond transparent</option></select><a class="download" target="_blank" rel="noopener">PNG original</a></div>';
const [micro,fond]=controls.querySelectorAll('select');const link=controls.querySelector('a');
function show(){micro.value=variant;fond.value=background;const file=background+'.png';link.href=url(file);link.download='DualSense-'+variants[variant][1]+'-'+file;fallback(image,full||background==='transparent'?file:'apercu-qhd.webp');document.querySelector('#planche-title').textContent='Manette DualSense · '+variants[variant][0];}
micro.onchange=()=>{variant=Number(micro.value);card.querySelector('select').value=variant;refresh();};fond.onchange=()=>{background=fond.value;show();};
function open(){full=false;background='blanc';viewport.classList.remove('zoomed');document.querySelector('#zoom').setAttribute('aria-pressed','false');dialog.showModal();show();}
card.querySelector('button').onclick=open;card.querySelector('.download').onclick=open;
for(const id of ['prev','next'])document.querySelector('#'+id).hidden=true;
const zoom=document.querySelector('#zoom');zoom.textContent='Haute définition / Zoom';zoom.onclick=()=>{full=!full;viewport.classList.toggle('zoomed',full);zoom.setAttribute('aria-pressed',String(full));show();if(!full)viewport.scrollTo(0,0);};
refresh();

/* Déplacement à la souris et fermeture hors visionneuse */
let drag=null;
image.draggable=false;
viewport.addEventListener('pointerdown',e=>{
 if(!full||e.button!==0||e.target!==image)return;
 e.preventDefault();
 drag={id:e.pointerId,x:e.clientX,y:e.clientY,left:viewport.scrollLeft,top:viewport.scrollTop};
 viewport.setPointerCapture(e.pointerId);
 image.style.cursor='grabbing';
});
viewport.addEventListener('pointermove',e=>{
 if(!drag||drag.id!==e.pointerId)return;
 viewport.scrollLeft=drag.left+drag.x-e.clientX;
 viewport.scrollTop=drag.top+drag.y-e.clientY;
});
function stopDrag(){drag=null;image.style.cursor='';}
for(const event of ['pointerup','pointercancel','lostpointercapture'])viewport.addEventListener(event,stopDrag);
let outsideDown=false;
function outside(e){const r=dialog.getBoundingClientRect();return e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom;}
dialog.addEventListener('pointerdown',e=>{outsideDown=e.target===dialog&&outside(e);});
dialog.addEventListener('click',e=>{if(outsideDown&&e.target===dialog&&outside(e))dialog.close();outsideDown=false;});
dialog.addEventListener('close',()=>{stopDrag();outsideDown=false;});
