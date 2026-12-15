const root='https://pub-2916889a5e2b4feba86217bc09133622.r2.dev/Galerie/';
const gallery=document.querySelector('#gallery'), dialog=document.querySelector('dialog'), image=document.querySelector('#large-image'), viewport=dialog.querySelector('.viewport');
const collections=[
 {title:'Manette DualSense',label:'État du micro',variants:[['Micro activé','DualSense-Micro-actif'],['Micro coupé','- DualSense-Micro-coupe']]},
 {title:'Manette Xbox One',label:'Version',variants:[['LED éteinte','Xbox-One-Precision'],['LED allumée','Xbox-One-Precision-LED']]}
];
let active=0,variant=0,full=false,background='blanc';
const mobileViewer=matchMedia('(max-width:700px)');
const url=(file,c=active,v=variant)=>root+encodeURIComponent(collections[c].variants[v][1])+'/'+file;
function fallback(img,file,c=active,v=variant){const src=url(file,c,v);if(img.getAttribute('src')===src)return;img.onerror=()=>{img.onerror=null;if(c===0&&v===1)img.src=root+'DualSense-Micro-coupe/'+file;};img.src=src;}
const cards=collections.map((item,c)=>{
 const card=document.createElement('article');card.className='card';Object.assign(card.style,{border:'1px solid rgba(30,40,55,.30)',boxShadow:'0 3px 12px rgba(30,40,55,.06)',borderRadius:'18px',boxSizing:'border-box',paddingBottom:'18px',paddingTop:'clamp(24px, 2.8vw, 48px)'});
 card.innerHTML='<button class="card-preview"><img width="3840" height="2160"></button><div class="card-details"><p class="edition">Collection 01 · Gaming</p><h3></h3><div class="downloads"><select></select><button class="download" type="button">Explorer l’œuvre</button></div></div>';
 const brand=document.createElement('div');brand.className='card-brand';brand.setAttribute('aria-hidden','true');brand.innerHTML=["<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path fill=\"currentColor\" d=\"M8.8 2v17.1l3.9 1.2V6.1c0-.7.3-1.1.8-.9.7.2.8.8.8 1.5v5.6c2.4 1.2 4.3 0 4.3-3.1 0-3.2-1.1-4.6-4.4-5.7L8.8 2zM7.8 15.1l-4.6 1.6c-2 .7-2.3 1.8-.5 2.4 1.6.6 3.5.7 5.1.3v-2l-1.5.5c-.7.2-1.5.2-1.8 0-.3-.2 0-.5.6-.7l2.7-.9zm6 1.4 3.1-1.1c.7-.2 1.5-.2 1.8 0 .3.2 0 .5-.6.7l-4.3 1.5v2.1l7.2-2.6c1.9-.7 2.2-1.8.5-2.4-2.1-.8-4.7-.8-6.7-.1l-1 .4z\"/></svg>","<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"11\" fill=\"currentColor\"/><path fill=\"white\" d=\"M4.6 3.9C7 3.2 9.5 4.7 12 6.8c2.5-2.1 5-3.6 7.4-2.9l1.2 1.3c-2.3.2-4.4 2.2-6.1 4.1 3.5 4 6 8.6 5.6 11.1l-1.2 1c-.6-3.3-3.8-7-6.9-10-3.1 3-6.3 6.7-6.9 10l-1.2-1c-.4-2.5 2.1-7.1 5.6-11.1C7.8 7.4 5.7 5.4 3.4 5.2z\"/></svg>"][c];Object.assign(brand.style,{display:'inline-flex',width:'34px',height:'34px',flexShrink:'0',color:'#171717',pointerEvents:'none'});brand.querySelector('svg').classList.add('brand-modern');brand.insertAdjacentHTML('beforeend',["<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path fill=\"#f3c400\" d=\"M7.8 15.1l-4.6 1.6c-2 .7-2.3 1.8-.5 2.4 1.6.6 3.5.7 5.1.3v-2l-1.5.5c-.7.2-1.5.2-1.8 0-.3-.2 0-.5.6-.7l2.7-.9z\"/><path fill=\"#00a6a0\" d=\"M13.8 16.5l3.1-1.1c.7-.2 1.5-.2 1.8 0 .3.2 0 .5-.6.7l-4.3 1.5v2.1l7.2-2.6c1.9-.7 2.2-1.8.5-2.4-2.1-.8-4.7-.8-6.7-.1l-1 .4z\"/><path fill=\"#2455a5\" d=\"M13.8 19.7l7.2-2.6c1.1-.4 1.7-.9 1.6-1.4l-8.8 3.1z\"/><path fill=\"#df0024\" d=\"M8.8 2v17.1l3.9 1.2V6.1c0-.7.3-1.1.8-.9.7.2.8.8.8 1.5v5.6c2.4 1.2 4.3 0 4.3-3.1 0-3.2-1.1-4.6-4.4-5.7L8.8 2z\"/></svg>","<svg viewBox=\"0 0 1000 952\" aria-hidden=\"true\"><image href=\"./Xbox-2001-X-Sombre.svg\" width=\"1000\" height=\"952\"/></svg>"][c]);brand.lastElementChild.classList.add('brand-retro');const heading=card.querySelector('h3');heading.textContent=item.title;Object.assign(heading.style,{display:'flex',alignItems:'center',justifyContent:'center',gap:'10px'});const titleText=document.createElement('span');titleText.textContent=item.title;Object.assign(titleText.style,{position:'relative',display:'inline-block'});Object.assign(brand.style,{position:'absolute',right:'calc(100% + 10px)',top:'50%',transform:'translateY(-50%)'});heading.replaceChildren(titleText);titleText.prepend(brand);if(matchMedia('(hover:none), (pointer:coarse)').matches){brand.style.pointerEvents='auto';brand.removeAttribute('aria-hidden');brand.setAttribute('role','button');brand.setAttribute('aria-label','Afficher le logo historique');brand.setAttribute('aria-pressed','false');brand.tabIndex=0;const toggleRetro=e=>{e.preventDefault();e.stopPropagation();const on=card.classList.toggle('retro-touch');brand.setAttribute('aria-pressed',String(on));};brand.addEventListener('click',toggleRetro);brand.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' ')toggleRetro(e);});}card.querySelector('img').alt=item.title;card.querySelector('button').setAttribute('aria-label','Agrandir '+item.title);
 const select=card.querySelector('select');select.setAttribute('aria-label',item.label);
 item.variants.forEach(([label],i)=>select.add(new Option(label,String(i))));
 const preview=card.querySelector('img');preview.style.pointerEvents='none';if(c===0){preview.style.transform='scale(0.967)';preview.style.transformOrigin='center center';}if(c===1){preview.style.transform='translate(0.5%, 2.4%) scale(1.10)';preview.style.transformOrigin='center center';card.querySelector('.card-details').style.transform='none';card.querySelector('.card-preview').style.overflow='visible';}fallback(preview,'apercu-4k-blanc.webp',c,0);
 select.onchange=()=>{fallback(preview,'apercu-4k-blanc.webp',c,Number(select.value));if(dialog.open&&active===c){variant=Number(select.value);show();}};
 const launch=()=>{active=c;variant=Number(select.value);open();};
 const previewButton=card.querySelector('.card-preview');const hit=e=>{const b=preview.getBoundingClientRect();const x=(e.clientX-b.left)/b.width,y=(e.clientY-b.top)/b.height;if(x<0||x>=1||y<0||y>=1)return false;const mask=objectMasks.get(c+':'+Number(select.value));return !!mask&&!mask[Math.floor(y*540)*960+Math.floor(x*960)];};previewButton.onclick=e=>{if(e.detail===0||hit(e))launch();};previewButton.addEventListener('pointermove',e=>{previewButton.style.cursor=hit(e)?'pointer':'default';});const exploreButton=card.querySelector('.download');if(matchMedia('(hover:none), (pointer:coarse)').matches){const syncRetroButton=()=>{const on=card.classList.contains('retro-touch');exploreButton.textContent=on?'Moderne':'Rétro';exploreButton.setAttribute('aria-pressed',String(on));};syncRetroButton();exploreButton.onclick=e=>{e.preventDefault();e.stopPropagation();brand.click();};brand.addEventListener('click',syncRetroButton);brand.addEventListener('keydown',syncRetroButton);}else{exploreButton.onclick=launch;}gallery.append(card);return {card,select,preview};
});
document.querySelector('#empty-gallery').hidden=true;
const controls=document.querySelector('#viewer-download');controls.innerHTML='<div class="downloads"><select aria-label="Version"></select></div>';
const micro=controls.querySelector('select');
function show(){dialog.classList.toggle('xbox-mobile-fit',active===1);micro.value=String(variant);const file='blanc.png';fallback(image,full&&!mobileViewer.matches?file:'apercu-4k-blanc.webp');document.querySelector('#planche-title').textContent=collections[active].title+' · '+collections[active].variants[variant][0];image.alt=collections[active].title;}
micro.onchange=()=>{variant=Number(micro.value);const c=cards[active];c.select.value=String(variant);fallback(c.preview,'apercu-4k-blanc.webp',active,variant);show();};
function open(){full=false;background='blanc';micro.replaceChildren(...collections[active].variants.map(([label],i)=>new Option(label,String(i))));rebuildViewerButtons();viewport.classList.remove('zoomed');document.querySelector('#zoom').setAttribute('aria-pressed','false');dialog.showModal();show();if(mobileViewer.matches){dialog.querySelector('.pinch-hint')?.remove();const hint=document.createElement('div');hint.className='pinch-hint';hint.setAttribute('aria-hidden','true');hint.style.cssText='position:absolute;left:50%;top:calc(75% - 50px);transform:translateX(-50%);z-index:30;pointer-events:none;color:#999;text-align:center;width:48px;opacity:.75;transition:opacity .45s ease;white-space:nowrap';hint.innerHTML='<svg viewBox="0 0 24 24" width="40" height="40" fill="currentColor"><!-- Material Design Icons gesture-spread, Pictogrammers, Apache-2.0; animated adaptation --><path d="M13,9A1,1 0 0,1 14,8A1,1 0 0,1 15,9V13.47L16.21,13.6L21.15,15.8C21.67,16.04 22,16.56 22,17.14V21.5C21.97,22.32 21.32,22.97 20.5,23H14C13.62,23 13.26,22.85 13,22.57L8.1,18.37L8.84,17.6C9.03,17.39 9.3,17.28 9.58,17.28H9.8L13,19V9"/><g fill="none" stroke="currentColor" stroke-width=".8"><circle cx="14" cy="9" r="3"><animate attributeName="r" values="1.5;3.5;1.5" dur="1.5s" repeatCount="indefinite"/></circle><circle cx="9" cy="18" r="3"><animate attributeName="r" values="1.5;3.5;1.5" dur="1.5s" repeatCount="indefinite"/></circle></g><path d="M4,1L7,4H5V7H3V4H1Z"><animateTransform attributeName="transform" type="translate" values="0 3;0 0;0 3" dur="1.5s" repeatCount="indefinite"/></path><path d="M4,15L1,12H3V9H5V12H7Z"><animateTransform attributeName="transform" type="translate" values="0 -3;0 0;0 -3" dur="1.5s" repeatCount="indefinite"/></path></svg>';dialog.append(hint);const dismiss=()=>{hint.remove();viewport.removeEventListener('pointerdown',dismiss);dialog.removeEventListener('close',dismiss);};viewport.addEventListener('pointerdown',dismiss,{once:true});dialog.addEventListener('close',dismiss,{once:true});setTimeout(()=>{hint.style.opacity="0";setTimeout(dismiss,450);},9550);}}
for(const id of ['prev','next'])document.querySelector('#'+id).hidden=true;
const zoom=document.querySelector('#zoom');zoom.textContent='Zoom HD';zoom.onclick=()=>{full=!full;viewport.classList.toggle('zoomed',full);zoom.setAttribute('aria-pressed',String(full));show();if(!full)viewport.scrollTo(0,0);};

/* Déplacement à la souris et fermeture hors visionneuse */
let drag=null,dragFrame=0,dragTarget=null;
function flushDrag(){dragFrame=0;if(!dragTarget)return;const p=dragTarget;dragTarget=null;viewport.scrollTo({left:p.x,top:p.y,behavior:'instant'});}
image.style.flexShrink='0';image.draggable=false;image.style.userSelect='none';image.style.webkitUserDrag='none';
viewport.addEventListener('pointerdown',e=>{
 if(e.pointerType==='touch'||!full||e.button!==0||e.target!==image||!desktopObject(e))return;
 e.preventDefault();
 drag={id:e.pointerId,x:e.clientX,y:e.clientY,left:viewport.scrollLeft,top:viewport.scrollTop};
 viewport.setPointerCapture(e.pointerId);
 image.style.cursor='grabbing';viewport.style.scrollBehavior='auto';
});
viewport.addEventListener('pointermove',e=>{
 if(!drag||drag.id!==e.pointerId)return;
 dragTarget={x:drag.left+drag.x-e.clientX,y:drag.top+drag.y-e.clientY};
 if(!dragFrame)dragFrame=requestAnimationFrame(flushDrag);
});
function stopDrag(){if(dragFrame)cancelAnimationFrame(dragFrame);if(dragTarget)flushDrag();dragFrame=0;drag=null;image.style.cursor='';}
for(const event of ['pointerup','pointercancel','lostpointercapture'])viewport.addEventListener(event,stopDrag);
let outsideDown=false;
function outside(e){const r=dialog.getBoundingClientRect();return e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom;}
dialog.addEventListener('pointerdown',e=>{outsideDown=e.target===dialog&&outside(e);});
dialog.addEventListener('click',e=>{if(outsideDown&&e.target===dialog&&outside(e))dialog.close();outsideDown=false;});
dialog.addEventListener('close',()=>{stopDrag();outsideDown=false;});

/* Pearl viewer controls */
let scale=1;
const info=document.createElement('span');info.className='image-info';document.querySelector('.viewer-controls').prepend(info);
function updateInfo(){if(image.style.opacity==='0'){info.textContent='7680 × 4320 px · HD';return;}info.textContent=mobileViewer.matches?'3840 × 2160 px · WebP':'7680 × 4320 px · PNG';}
image.addEventListener('load',updateInfo);
function applyScale(next,x=viewport.clientWidth/2,y=viewport.clientHeight/2){
 const oldW=image.offsetWidth||1,oldH=image.offsetHeight||1;
 const vr=viewport.getBoundingClientRect(),ir=image.getBoundingClientRect();
 const rx=mobileViewer.matches?(vr.left+x-ir.left)/oldW:(viewport.scrollLeft+x)/oldW,ry=mobileViewer.matches?(vr.top+y-ir.top)/oldH:(viewport.scrollTop+y)/oldH;
 const was=full;const maxScale=Math.max(1,(mobileViewer.matches?(active===1?3840*2.6:3840*2):7680)/((window.devicePixelRatio||1)*Math.max(1,viewport.clientWidth)));scale=Math.max(1,Math.min(maxScale,next));full=scale>1;
 viewport.classList.toggle('zoomed',full);image.style.width=full?Math.min(scale*viewport.clientWidth,(mobileViewer.matches&&active===1?3840*2.6:7680)/(window.devicePixelRatio||1))+'px':'';
 zoom.setAttribute('aria-pressed',String(full));zoom.textContent=full?'Réinitialiser':'Zoom HD';
 if(was!==full)show();
 const pad=mobileViewer.matches&&full?viewport.clientHeight/2:0;
 viewport.style.paddingBlock=pad?pad+'px':'';
 if(full){viewport.scrollLeft=rx*image.offsetWidth-x;viewport.scrollTop=pad+ry*image.offsetHeight-y;}else viewport.scrollTo(0,0);
}
zoom.onclick=()=>{
 if(full){applyScale(1);return;}
 applyScale(Math.max(1,(mobileViewer.matches?(active===1?3840*2.6:3840*2):7680)/((window.devicePixelRatio||1)*Math.max(1,viewport.clientWidth))));
 const b=image.getBoundingClientRect(),v=viewport.getBoundingClientRect();
 viewport.scrollLeft+=b.left+b.width/2-(v.left+viewport.clientWidth/2);
 viewport.scrollTop+=b.top+b.height/2-(v.top+viewport.clientHeight/2);
};
viewport.addEventListener('wheel',e=>{e.preventDefault();const r=viewport.getBoundingClientRect();applyScale(scale*(e.deltaY<0?1.18:1/1.18),e.clientX-r.left,e.clientY-r.top);},{passive:false});
const oldShow=show;show=function(){viewport.classList.remove('checker');oldShow();syncButtons();};
const groups=[];
function buttonsFor(select){const group=document.createElement('div');group.className='pearl-options';group.setAttribute('role','group');group.setAttribute('aria-label',select.getAttribute('aria-label')||'Options');for(const opt of select.options){const b=document.createElement('button');b.type='button';b.textContent=opt.text; b.onclick=()=>{select.value=opt.value;select.dispatchEvent(new Event('change'));syncButtons();};group.append(b);}select.hidden=true;select.after(group);groups.push([select,group]);}
function syncButtons(){for(const [s,g] of groups)Array.from(g.children).forEach((b,i)=>b.setAttribute('aria-pressed',String(s.options[i].value===s.value)));}
cards.forEach(c=>buttonsFor(c.select));
function rebuildViewerButtons(){const i=groups.findIndex(([s])=>s===micro);if(i>=0){groups[i][1].remove();groups.splice(i,1);}buttonsFor(micro);syncButtons();}syncButtons();
const fs=document.createElement('button');fs.type='button';fs.textContent='Plein écran';document.querySelector('.viewer-head').insertBefore(fs,document.querySelector('.viewer-head form'));
fs.onclick=async()=>{if(deepHost)deepHost.style.visibility='hidden';try{if(document.fullscreenElement)await document.exitFullscreen();else await dialog.requestFullscreen();}catch(e){dialog.classList.toggle('expanded');syncFullscreen();}};
function syncFullscreen(){if(typeof deepViewer!=='undefined'&&deepViewer)resetDeepAfterLayout();fs.hidden=document.fullscreenElement===dialog||dialog.classList.contains('expanded');fs.style.display=fs.hidden?'none':'';}
document.addEventListener('fullscreenchange',syncFullscreen);
dialog.querySelector('.viewer-head form').addEventListener('submit',async e=>{if(document.fullscreenElement===dialog||dialog.classList.contains('expanded')){e.preventDefault();if(deepHost)deepHost.style.visibility='hidden';dialog.classList.remove('expanded');if(document.fullscreenElement===dialog)await document.exitFullscreen();syncFullscreen();}});
dialog.addEventListener('close',()=>{scale=1;viewport.style.paddingBlock='';image.style.width='';zoom.textContent='Zoom HD';dialog.classList.remove('expanded');if(document.fullscreenElement===dialog)document.exitFullscreen().catch(()=>{});});

/* Éviter l’enregistrement accidentel en plein écran */
document.addEventListener('contextmenu',e=>e.preventDefault(),{capture:true});

/* Téléchargement du PNG original, indépendamment du zoom */
const saveOriginal=document.createElement('button');
saveOriginal.type='button';saveOriginal.className='download';saveOriginal.textContent='Télécharger';
controls.querySelector('.downloads').append(saveOriginal);
saveOriginal.onclick=async()=>{
 const c=active,v=variant,b=background,file=b+'.png',source=url(file);
 saveOriginal.disabled=true;saveOriginal.textContent='Téléchargement…';
 try{
  let response=await fetch(source);
  if(!response.ok&&c===0&&v===1)response=await fetch(root+'DualSense-Micro-coupe/'+file);
  if(!response.ok)throw new Error('HTTP '+response.status);
  const blob=await response.blob();
  if(!blob.type.startsWith('image/png'))throw new Error('Format inattendu');
  const objectURL=URL.createObjectURL(blob),a=document.createElement('a');
  a.href=objectURL;a.download=(c===0?'Manette-DualSense-Micro-'+(v?'coupe':'actif'):'Manette-Xbox-One-LED-'+(v?'allumee':'eteinte'))+'.png';
  dialog.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(objectURL),60000);
 }catch(e){alert('Le téléchargement du PNG a échoué. Réessaie dans un instant.');}
 finally{saveOriginal.disabled=false;saveOriginal.textContent='Télécharger';}
};

/* Maintenir la limite native lors des changements de taille ou de plein écran */
new ResizeObserver(()=>{if(full&&dialog.open&&!mobileViewer.matches&&!deepViewer)applyScale(scale);}).observe(viewport);
window.addEventListener('resize',()=>{if(full&&dialog.open)applyScale(scale);});

/* Cliquer dans la marge du plein écran revient à la visionneuse normale. */
let marginDown=false;
function fullscreenMargin(e){
 if(document.fullscreenElement!==dialog&&!dialog.classList.contains('expanded'))return false;
 if(mobileViewer.matches||![viewport,dialog,image].includes(e.target))return false;
 return !desktopObject(e);
}
dialog.addEventListener('pointerdown',e=>{marginDown=e.button===0&&fullscreenMargin(e)?{x:e.clientX,y:e.clientY}:false;});
dialog.addEventListener('pointermove',e=>{if(marginDown&&Math.hypot(e.clientX-marginDown.x,e.clientY-marginDown.y)>5)marginDown=false;});
dialog.addEventListener('pointercancel',()=>{marginDown=false;});
dialog.addEventListener('click',async e=>{
 const leave=marginDown&&fullscreenMargin(e);marginDown=false;
 if(!leave)return;
 dialog.classList.remove('expanded');
 if(document.fullscreenElement===dialog)await document.exitFullscreen();
 syncFullscreen();
});

/* Pincement et déplacement tactile, uniquement sur mobile */

const touches=new Map();
let pinch=null,pan=null;
function touchCenter(){const [a,b]=touches.values();return {x:(a.x+b.x)/2,y:(a.y+b.y)/2,d:Math.hypot(a.x-b.x,a.y-b.y)};}
viewport.addEventListener('pointerdown',e=>{
 if(deepViewer||!mobileViewer.matches||e.pointerType!=='touch')return;
 touches.set(e.pointerId,{x:e.clientX,y:e.clientY});
 if(!inImageMargin(e)||full)viewport.setPointerCapture(e.pointerId);
 if(touches.size===2){pinch=touchCenter();pan=null;}
 else if(touches.size===1)pan={x:e.clientX,y:e.clientY};
},true);
viewport.addEventListener('pointermove',e=>{
 if(!touches.has(e.pointerId))return;
 touches.set(e.pointerId,{x:e.clientX,y:e.clientY});
 if(touches.size===2&&pinch){
 const p=touchCenter(),r=viewport.getBoundingClientRect();
 if(pinch.d>0&&p.d>0){applyScale(scale*p.d/pinch.d,pinch.x-r.left,pinch.y-r.top);if(full){viewport.scrollLeft+=pinch.x-p.x;viewport.scrollTop+=pinch.y-p.y;}}
 pinch=p;
 }else if(touches.size===1&&pan&&full){viewport.scrollLeft+=pan.x-e.clientX;viewport.scrollTop+=pan.y-e.clientY;pan={x:e.clientX,y:e.clientY};}
});
function endTouch(e){if(!touches.delete(e.pointerId))return;pinch=null;pan=touches.size===1?[...touches.values()][0]:null;}
for(const event of ['pointerup','pointercancel','lostpointercapture'])viewport.addEventListener(event,endTouch);
dialog.addEventListener('close',()=>{touches.clear();pinch=null;pan=null;});

/* Fond blanc uniquement dans la visionneuse mobile */
mobileViewer.addEventListener('change',()=>{if(mobileViewer.matches)background='blanc';if(dialog.open){applyScale(scale);show();updateInfo();}});

/* Un tap dans la marge ferme la visionneuse mobile, jamais un glissement. */
let closeTap=null;
let silhouette=null;
const maskImage=new Image();
maskImage.crossOrigin='anonymous';
maskImage.onload=()=>{
 try{
 const c=document.createElement('canvas');c.width=960;c.height=540;
 const ctx=c.getContext('2d',{willReadFrequently:true});ctx.drawImage(maskImage,0,0,c.width,c.height);
 silhouette=ctx.getImageData(0,0,c.width,c.height);
 }catch(e){silhouette=null;}
};
maskImage.src=root+'DualSense-Micro-actif/apercu-4k-transparent.webp';
function inImageMargin(e){
 if(deepViewer&&deepHost&&image.style.display==='none'){const b=deepHost.getBoundingClientRect();return !deepObject(new window.OpenSeadragon.Point(e.clientX-b.left,e.clientY-b.top));}
 const b=image.getBoundingClientRect();
 if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)return true;
 if(!mobileViewer.matches)return false;
 return !desktopObject(e);

}
function closeZone(e){
 const v=viewport.getBoundingClientRect();
 return e.clientX>=v.left&&e.clientX<=v.right&&e.clientY>=v.top&&e.clientY<=v.bottom&&inImageMargin(e);
}
dialog.addEventListener('pointerdown',e=>{
 if(!mobileViewer.matches)return;
 closeTap=e.isPrimary&&e.button===0&&closeZone(e)?{id:e.pointerId,x:e.clientX,y:e.clientY}:null;
},true);
dialog.addEventListener('pointermove',e=>{
 if(closeTap&&e.pointerId===closeTap.id&&Math.hypot(e.clientX-closeTap.x,e.clientY-closeTap.y)>18)closeTap=null;
},true);
dialog.addEventListener('pointerup',e=>{
 const tap=closeTap;closeTap=null;
 if(tap&&tap.id===e.pointerId&&Math.hypot(e.clientX-tap.x,e.clientY-tap.y)<=18){e.preventDefault();dialog.close();}
},true);
dialog.addEventListener('pointercancel',()=>{closeTap=null;},true);
dialog.addEventListener('close',()=>{closeTap=null;});

/* Double tap tactile : retour à la vue originale. */
let resetTap=null,lastResetTap=null;
viewport.addEventListener('pointerdown',e=>{
 if(!mobileViewer.matches||e.pointerType!=='touch')return;
 if(!e.isPrimary||touches.size>1){resetTap=null;lastResetTap=null;return;}
 resetTap=!inImageMargin(e)?{id:e.pointerId,x:e.clientX,y:e.clientY,t:performance.now()}:null;
},true);
viewport.addEventListener('pointermove',e=>{
 if(resetTap&&e.pointerId===resetTap.id&&Math.hypot(e.clientX-resetTap.x,e.clientY-resetTap.y)>10){resetTap=null;lastResetTap=null;}
},true);
viewport.addEventListener('pointerup',e=>{
 const p=resetTap;resetTap=null;
 if(!p||p.id!==e.pointerId||performance.now()-p.t>300||Math.hypot(e.clientX-p.x,e.clientY-p.y)>10||inImageMargin(e)){lastResetTap=null;return;}
 const now=performance.now();
 if(lastResetTap&&now-lastResetTap.t<350&&Math.hypot(e.clientX-lastResetTap.x,e.clientY-lastResetTap.y)<35){
 lastResetTap=null;const rect=viewport.getBoundingClientRect();animateTapZoom(full?1:Math.max(1,(mobileViewer.matches?(active===1?3840*2.6:3840*2):7680)/((window.devicePixelRatio||1)*Math.max(1,viewport.clientWidth))),e.clientX-rect.left,e.clientY-rect.top);return;
 }
 lastResetTap={x:e.clientX,y:e.clientY,t:now};
},true);
viewport.addEventListener('pointercancel',()=>{resetTap=null;lastResetTap=null;});
dialog.addEventListener('close',()=>{resetTap=null;lastResetTap=null;});

/* Animation indépendante du défilement natif. */
let tapAnimation=null,tapLayer=null;
function clearTapAnimation(){
 if(tapAnimation)tapAnimation.cancel();
 tapAnimation=null;
 if(tapLayer)tapLayer.remove();
 tapLayer=null;image.style.visibility='';
}
function animateTapZoom(next,x,y){
 clearTapAnimation();
 const before=image.getBoundingClientRect(),vr=viewport.getBoundingClientRect();
 const rx=(vr.left+x-before.left)/before.width,ry=(vr.top+y-before.top)/before.height;
 applyScale(next,x,y);
 if(next>1){
 const b=image.getBoundingClientRect();
 viewport.scrollLeft+=b.left+rx*b.width-(vr.left+viewport.clientWidth/2);
 viewport.scrollTop+=b.top+ry*b.height-(vr.top+viewport.clientHeight/2);
 }
 const after=image.getBoundingClientRect();
 if(!after.width||!after.height||matchMedia('(prefers-reduced-motion: reduce)').matches||!image.animate)return;
 const layer=document.createElement('div');
 Object.assign(layer.style,{position:'fixed',left:vr.left+'px',top:vr.top+'px',width:vr.width+'px',height:vr.height+'px',overflow:'hidden',pointerEvents:'none',zIndex:'5',background:'#fff'});
 const clone=image.cloneNode(false);clone.removeAttribute('id');
 Object.assign(clone.style,{position:'absolute',left:(after.left-vr.left)+'px',top:(after.top-vr.top)+'px',width:after.width+'px',height:after.height+'px',maxWidth:'none',maxHeight:'none',margin:'0',visibility:'visible'});
 layer.append(clone);dialog.append(layer);tapLayer=layer;image.style.visibility='hidden';
 const anim=clone.animate([{transformOrigin:'0 0',transform:'translate('+(before.left-after.left)+'px,'+(before.top-after.top)+'px) scale('+before.width/after.width+','+before.height/after.height+')'},{transformOrigin:'0 0',transform:'none'}],{duration:450,easing:'cubic-bezier(.4,0,.2,1)'});
 tapAnimation=anim;anim.onfinish=()=>{if(tapAnimation===anim)clearTapAnimation();};
}
viewport.addEventListener('pointerdown',clearTapAnimation,true);
dialog.addEventListener('close',clearTapAnimation);

/* Xbox : fermer sur un clic dans le fond blanc en vue normale. */
let xboxMarginTap=null;
viewport.addEventListener('pointerdown',e=>{xboxMarginTap=!deepViewer&&active===1&&!mobileViewer.matches&&e.button===0&&!document.fullscreenElement&&!dialog.classList.contains('expanded')&&!desktopObject(e)?{id:e.pointerId,x:e.clientX,y:e.clientY}:null;},true);
viewport.addEventListener('pointerup',e=>{const p=xboxMarginTap;xboxMarginTap=null;if(p&&p.id===e.pointerId&&Math.hypot(e.clientX-p.x,e.clientY-p.y)<5&&!desktopObject(e))dialog.close();},true);
viewport.addEventListener('pointercancel',()=>{xboxMarginTap=null;});
/* PC : clic sur l'image pour zoomer, sans confondre clic et déplacement. */
const objectMasks=new Map();
function loadObjectMask(c,v){
 const key=c+':'+v;if(objectMasks.has(key))return;
 objectMasks.set(key,null);
 const img=new Image();img.crossOrigin='anonymous';
 img.onload=()=>{try{
 const canvas=document.createElement('canvas');canvas.width=960;canvas.height=540;
 const ctx=canvas.getContext('2d',{willReadFrequently:true});ctx.drawImage(img,0,0,960,540);
 const data=ctx.getImageData(0,0,960,540).data;
 const mask=new Uint8Array(960*540),seen=new Uint8Array(mask.length),queue=[];
 const add=i=>{if(i<0||i>=mask.length||seen[i])return;seen[i]=1;const p=i*4;if(Math.min(data[p],data[p+1],data[p+2])>=246)queue.push(i);};
 for(let x=0;x<960;x++){add(x);add(539*960+x);}
 for(let y=0;y<540;y++){add(y*960);add(y*960+959);}
 for(let k=0;k<queue.length;k++){const i=queue[k];mask[i]=1;if(i%960)add(i-1);if(i%960<959)add(i+1);add(i-960);add(i+960);}
 objectMasks.set(key,mask);
 }catch(e){objectMasks.delete(key);}};
 img.onerror=()=>objectMasks.delete(key);
 img.src=url('apercu-4k-blanc.webp',c,v);
}
collections.forEach((item,c)=>item.variants.forEach((_,v)=>loadObjectMask(c,v)));
function desktopObject(e){
 const b=image.getBoundingClientRect();
 const x=(e.clientX-b.left)/b.width,y=(e.clientY-b.top)/b.height;
 if(x<0||x>=1||y<0||y>=1)return false;
 if(active===0&&silhouette)return silhouette.data[(Math.floor(y*silhouette.height)*silhouette.width+Math.floor(x*silhouette.width))*4+3]>35;
 const mask=objectMasks.get(active+':'+variant);
 if(mask)return !mask[Math.floor(y*540)*960+Math.floor(x*960)];
 return false;
}
image.addEventListener('pointermove',e=>{
 if(mobileViewer.matches||e.pointerType==='touch'||drag)return;
 image.style.cursor=full?(desktopObject(e)?'grab':'zoom-out'):(desktopObject(e)?'pointer':'default');
});
image.addEventListener('pointerleave',()=>{if(!mobileViewer.matches&&!drag)image.style.cursor='';});
let desktopTap=null;
viewport.addEventListener('pointerdown',e=>{
 if(mobileViewer.matches||e.pointerType==='touch'||e.button!==0||fullscreenMargin(e)||e.target!==image||!desktopObject(e))return;
 desktopTap={id:e.pointerId,x:e.clientX,y:e.clientY};
},true);
viewport.addEventListener('pointermove',e=>{
 if(desktopTap&&desktopTap.id===e.pointerId&&Math.hypot(e.clientX-desktopTap.x,e.clientY-desktopTap.y)>5)desktopTap=null;
},true);
viewport.addEventListener('pointerup',e=>{
 const p=desktopTap;desktopTap=null;
 if(!p||p.id!==e.pointerId||Math.hypot(e.clientX-p.x,e.clientY-p.y)>5)return;
 const rect=viewport.getBoundingClientRect(),b=image.getBoundingClientRect();
 const rx=(e.clientX-b.left)/b.width,ry=(e.clientY-b.top)/b.height;
 const next=full?1:Math.max(1,(mobileViewer.matches?(active===1?3840*2.6:3840*2):7680)/((window.devicePixelRatio||1)*Math.max(1,viewport.clientWidth)));
 applyScale(next,e.clientX-rect.left,e.clientY-rect.top);
 if(next>1){const a=image.getBoundingClientRect();viewport.scrollLeft+=a.left+rx*a.width-(rect.left+viewport.clientWidth/2);viewport.scrollTop+=a.top+ry*a.height-(rect.top+viewport.clientHeight/2);}
});
viewport.addEventListener('pointercancel',()=>{desktopTap=null;});
dialog.addEventListener('close',()=>{desktopTap=null;});

/* DualSense : pyramide HD, avec repli vers la visionneuse originale. */
let deepViewer=null,deepGeneration=0,deepHost=null,deepKey=null,deepResetPending=false,deepResetTimer;
function resetDeepAfterLayout(){if(deepHost)deepHost.style.visibility='hidden';deepResetPending=true;clearTimeout(deepResetTimer);const v=deepViewer;requestAnimationFrame(()=>requestAnimationFrame(()=>{if(v&&v===deepViewer&&v.viewport){v.viewport.goHome(true);v.viewport.applyConstraints(true);zoom.textContent='Zoom HD';zoom.setAttribute('aria-pressed','false');}}));deepResetTimer=setTimeout(()=>{if(v&&v===deepViewer&&v.viewport){v.viewport.goHome(true);v.viewport.applyConstraints(true);zoom.textContent='Zoom HD';zoom.setAttribute('aria-pressed','false');}deepResetPending=false;if(v===deepViewer&&deepHost)deepHost.style.visibility='visible';},100);}

const deepScript=new Promise((resolve,reject)=>{
 const script=document.createElement('script');script.src='https://cdn.jsdelivr.net/npm/openseadragon@5.0.1/build/openseadragon/openseadragon.min.js';script.onload=resolve;script.onerror=reject;document.head.append(script);
});deepScript.catch(()=>{});
function clearDeep(){
 deepGeneration++;deepKey=null;
 if(deepViewer){deepViewer.destroy();deepViewer=null;}
 if(deepHost){deepHost.remove();deepHost=null;}
 image.style.opacity='';image.style.pointerEvents='';image.style.display='';viewport.style.overflow='';
}
function deepObject(position){
 if(!deepViewer)return false;
 const p=deepViewer.viewport.pointFromPixel(position,true),t=deepViewer.viewport.viewportToImageCoordinates(p);
 const x=t.x/7680,y=t.y/4320;
 if(x<0||x>=1||y<0||y>=1)return false;
 if(active===0&&silhouette)return silhouette.data[(Math.floor(y*silhouette.height)*silhouette.width+Math.floor(x*silhouette.width))*4+3]>35;
 const mask=objectMasks.get(active+':'+variant);return mask?!mask[Math.floor(y*540)*960+Math.floor(x*960)]:false;
}
function deepSwitch(viewer,key){const items=viewer.insideVariants;if(!items)return;const item=items[key];if(!item||!item.getFullyLoaded())return;item.setOpacity(1);viewer.world.setItemIndex(item,viewer.world.getItemCount()-1);for(const k of Object.keys(items))if(k!==key){items[k].setPreload(!mobileViewer.matches);items[k].setOpacity(mobileViewer.matches?0:1);}}
function preloadDeepVariant(viewer,key){const O=window.OpenSeadragon,base=url('zoom_files/',active,Number(key));const source=new O.DziTileSource({width:7680,height:4320,tileSize:512,tileOverlap:1,tilesUrl:base,fileFormat:'webp'});source.getTileUrl=(level,x,y)=>base+level+'/'+x+'_'+y+'.webp';viewer.addTiledImage({tileSource:source,x:0,y:0,width:1,opacity:0,preload:true,success:({item})=>{if(viewer!==deepViewer)return;viewer.insideVariants[key]=item;item.setPreload(!mobileViewer.matches||deepKey===key);item.addHandler('fully-loaded-change',()=>{if(viewer===deepViewer&&deepKey===key)deepSwitch(viewer,key);});if(deepKey===key)deepSwitch(viewer,key);}});}
async function startDeep(){
 if(!dialog.open||mobileViewer.matches){if(deepViewer)clearDeep();return;}
 const key=String(variant);if(deepKey===key)return;
 if(deepViewer&&image.style.display==='none'&&deepViewer.world.getItemCount()){deepKey=key;const pending=deepViewer.insideVariants?.[key];if(pending)pending.setPreload(true);deepSwitch(deepViewer,key);return;}
 clearDeep();deepKey=key;const generation=deepGeneration;
 try{await deepScript;if(generation!==deepGeneration||!dialog.open||mobileViewer.matches)return;
 const O=window.OpenSeadragon;if(!O)throw Error('Viewer unavailable');
 const base=url('zoom_files/');
 const host=document.createElement('div');deepHost=host;
 Object.assign(host.style,{position:'absolute',inset:'0',background:'transparent',zIndex:'2',touchAction:'none',pointerEvents:'none',cursor:'pointer'});
 viewport.style.position='relative';viewport.append(host);host.style.visibility='hidden';
 for(const type of ['pointerdown','pointermove','pointerup','pointercancel','wheel','click','dblclick','touchstart','touchmove','touchend'])host.addEventListener(type,e=>e.stopPropagation());
 const source=new O.DziTileSource({width:7680,height:4320,tileSize:512,tileOverlap:1,tilesUrl:base,fileFormat:'webp'});source.getTileUrl=(level,x,y)=>base+level+'/'+x+'_'+y+'.webp';
 deepViewer=O({element:host,tileSources:source,showNavigationControl:false,showNavigator:false,immediateRender:mobileViewer.matches,imageLoaderLimit:mobileViewer.matches?3:0,animationTime:mobileViewer.matches?0.5:0.35,blendTime:mobileViewer.matches?0.05:0.12,maxZoomPixelRatio:mobileViewer.matches?(1.3/(window.devicePixelRatio||1)):1,minZoomImageRatio:1,visibilityRatio:1,constrainDuringPan:true,gestureSettingsMouse:{clickToZoom:false,dblClickToZoom:false,scrollToZoom:true},gestureSettingsTouch:{clickToZoom:false,dblClickToZoom:false,pinchToZoom:true,flickEnabled:false}});
 const viewer=deepViewer;
 if(mobileViewer.matches){viewer.mobilePreviews=[0,1].map(k=>{const p=new Image();p.src=url('apercu-4k-blanc.webp',active,k);return p;});}
 viewer.insideVariants={};viewer.addHandler('open',()=>{if(viewer!==deepViewer)return;viewer.insideVariants[key]=viewer.world.getItemAt(0);viewer.insideVariants[key].setPreload(!mobileViewer.matches);preloadDeepVariant(viewer,key==='0'?'1':'0');});
 let activated=false;
 const activateDeep=()=>{if(viewer!==deepViewer||activated)return;activated=true;host.style.visibility='visible';host.style.pointerEvents='auto';host.style.background='#fff';viewport.classList.remove('zoomed');viewport.style.paddingBlock='';viewport.scrollTo(0,0);viewport.style.overflow='hidden';image.style.display='none';image.style.opacity='0';image.style.pointerEvents='none';info.textContent='7680 × 4320 px · HD';requestAnimationFrame(()=>{if(viewer!==deepViewer)return;viewer.viewport.resize(new O.Point(host.clientWidth,host.clientHeight),true);viewer.viewport.goHome(true);viewer.viewport.applyConstraints(true);});};
 viewer.addHandler('tile-drawn',activateDeep);viewer.addHandler('tile-loaded',activateDeep);
 viewer.addHandler('open-failed',()=>{if(viewer===deepViewer)clearDeep();});
 viewer.addHandler('tile-load-failed',e=>{console.warn('Inside Tech HD tile',e.message,e.tile?.url);});setTimeout(()=>{if(viewer===deepViewer&&image.style.opacity!=='0')clearDeep();},12000);
 viewer.addHandler('canvas-hover',e=>{host.style.cursor=deepObject(e.position)?'pointer':'default';});
 host.addEventListener('pointermove',e=>{if(!deepViewer||e.pointerType==='touch')return;const b=host.getBoundingClientRect();host.style.cursor=deepObject(new O.Point(e.clientX-b.left,e.clientY-b.top))?'pointer':'default';});
 viewer.addHandler('canvas-click',e=>{
 e.preventDefaultAction=true;
 if(!e.quick)return;
 if(mobileViewer.matches){if(!deepObject(e.position))dialog.close();return;}
 if(!deepObject(e.position)){if(document.fullscreenElement===dialog)document.exitFullscreen().catch(()=>{});else if(dialog.classList.contains('expanded')){dialog.classList.remove('expanded');syncFullscreen();}else dialog.close();return;}
 if(mobileViewer.matches)return;
 const v=viewer.viewport;if(v.getZoom()>v.getHomeZoom()*1.05){v.zoomTo(v.getHomeZoom(),null,true);v.panTo(v.getHomeBounds().getCenter(),true);v.applyConstraints(true);}else v.zoomTo(v.getMaxZoom(),v.pointFromPixel(e.position,true),true);
 });
 let touchZoomFrame=0;viewer.addHandler('canvas-double-click',e=>{e.preventDefaultAction=true;if(!mobileViewer.matches)return;if(!deepObject(e.position)){dialog.close();return;}cancelAnimationFrame(touchZoomFrame);const v=viewer.viewport,start=v.getZoom(true),home=v.getHomeZoom(),out=start>home*1.05,target=out?home:v.getMaxZoom(),anchor=v.pointFromPixel(e.position,true),center=v.getCenter(true),endCenter=v.getHomeBounds().getCenter();const preview=viewer.mobilePreviews?.[Number(deepKey)]||new Image();const rect=()=>{const a=v.pixelFromPoint(new O.Point(0,0),true),b=v.pixelFromPoint(new O.Point(1,4320/7680),true);return {x:a.x,y:a.y,w:b.x-a.x,h:b.y-a.y};};if(preview.complete&&preview.naturalWidth){const a=rect();v.zoomTo(target,out?null:anchor,true);if(out)v.panTo(endCenter,true);v.applyConstraints(true);const b=rect();Object.assign(preview.style,{position:'absolute',left:'0',top:'0',width:a.w+'px',height:a.h+'px',maxWidth:'none',pointerEvents:'none',transformOrigin:'0 0',zIndex:'20'});const cover=document.createElement('div');Object.assign(cover.style,{position:'absolute',inset:'0',background:'#fff',overflow:'hidden',pointerEvents:'none',zIndex:'20'});cover.append(preview);host.append(cover);const anim=preview.animate([{transform:'translate('+a.x+'px,'+a.y+'px)'},{transform:'translate('+b.x+'px,'+b.y+'px) scale('+b.w/a.w+')'}],{duration:450,easing:'cubic-bezier(.4,0,.2,1)',fill:'forwards'});anim.onfinish=()=>cover.remove();return;}let t0=null;function step(now){if(viewer!==deepViewer)return;if(t0===null)t0=now;const t=Math.min(1,(now-t0)/450),p=t*t*(3-2*t);v.zoomTo(start*Math.pow(target/start,p),out?null:anchor,true);if(out)v.panTo(new O.Point(center.x+(endCenter.x-center.x)*p,center.y+(endCenter.y-center.y)*p),true);if(t<1)touchZoomFrame=requestAnimationFrame(step);else v.applyConstraints(true);}touchZoomFrame=requestAnimationFrame(step);});viewer.addHandler('canvas-drag',()=>cancelAnimationFrame(touchZoomFrame));viewer.addHandler('canvas-pinch',()=>cancelAnimationFrame(touchZoomFrame));
 viewer.addHandler('canvas-drag',e=>{const v=viewer.viewport;if(v.getZoom()<=v.getHomeZoom()*1.01){e.preventDefaultAction=true;return;}if(mobileViewer.matches){e.preventDefaultAction=true;v.panBy(v.deltaPointsFromPixels(e.delta.negate(),true),true);v.applyConstraints(true);}});
 viewer.addHandler('resize',()=>{if(deepResetPending)resetDeepAfterLayout();});
 viewer.addHandler('zoom',()=>{if(viewer.viewport.getZoom()<viewer.viewport.getHomeZoom()-0.00001){viewer.viewport.goHome(true);return;}if(viewer!==deepViewer)return;const v=viewer.viewport;const z=v.getZoom()>v.getHomeZoom()*1.05;zoom.textContent=z?'Réinitialiser':'Zoom HD';zoom.setAttribute('aria-pressed',String(z));});
 }catch(e){if(generation===deepGeneration)clearDeep();}
}
const legacyShow=show;show=function(){legacyShow();startDeep();};
const legacyZoom=zoom.onclick;zoom.onclick=()=>{if(!deepViewer){legacyZoom();return;}const v=deepViewer.viewport;if(v.getZoom()>v.getHomeZoom()*1.05){v.zoomTo(v.getHomeZoom(),null,true);v.panTo(v.getHomeBounds().getCenter(),true);v.applyConstraints(true);}else v.zoomTo(v.getMaxZoom(),null,!mobileViewer.matches);};
dialog.addEventListener('close',clearDeep);
