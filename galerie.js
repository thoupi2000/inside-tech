import { renderPng } from './png.js';
import { drawPanorama } from './panoramas.js?v=panoramas-zip';

const walkmanUrl = 'https://pub-2916889a5e2b4feba86217bc09133622.r2.dev/8k/Walkman%20Sony.png';

const planches = [
  { id: "walkman-sony", titre: "Walkman Sony", categorie: "audio" },
  { id: "nokia-croquis", titre: "Nokia 3310 · Croquis", categorie: "mobile" },
  { id: "porsche", titre: "Porsche", categorie: "auto" },
  { id: "nokia-3310", titre: "Nokia 3310", categorie: "mobile" },
  { id: "sonic", titre: "Sonic", categorie: "gaming" },
  { id: "ps-one", titre: "Sony PS one Slim", categorie: "console" },
  { id: "dualsense", nomFichier: "manette-dualsense", titre: "Manette DualSense", categorie: "jeu" },
  { id: "xbox", nomFichier: "manette-xbox", titre: "Manette Xbox One", categorie: "jeu" },
  { id: "iphone", titre: "iPhone", categorie: "mobile" },
  { id: "airpods", titre: "AirPods 5 · Planche technique", categorie: "audio" },
  { id: "croquis", nomFichier: "croquis-airpods", titre: "AirPods 5 · Croquis coté", categorie: "audio" }
];


// Catalogue automatique Cloudflare R2, avec secours sur le catalogue existant.
const catalogueUrl = 'https://atlas-images.thoupi2000.workers.dev/';
const r2Base = 'https://pub-2916889a5e2b4feba86217bc09133622.r2.dev/';
const r2Url = key => r2Base + key.split('/').map(encodeURIComponent).join('/');
const normalizeName = name => name.normalize('NFD').replace(/[\u0300-\u036f]/g, '')
  .toLowerCase().replace(/\.[^.]+$/, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const knownIds = {
  'walkman-sony': 'walkman-sony', 'nokia-3310-croquis': 'nokia-croquis',
  'porsche': 'porsche', 'nokia-3310': 'nokia-3310', 'sonic': 'sonic',
  'sony-ps-one-slim': 'ps-one', 'manette-dualsense': 'dualsense',
  'manette-xbox-one': 'xbox', 'iphone': 'iphone', 'airpods-5': 'airpods',
  'airpods-5-croquis': 'croquis'
};
const discoveredMasters = {};
const uploadDates = new Map();
const discoveredPanoramas = {};
let catalogueLoaded = false;
try {
  const response = await fetch(catalogueUrl, { signal: AbortSignal.timeout(5000) });
  if (!response.ok) throw new Error('Catalogue indisponible');
  const files = await response.json();
  if (!Array.isArray(files) || !files.some(f => typeof f.name === 'string' && /^(8k|Ecran large)\/.+\.png$/i.test(f.name))) throw new Error('Catalogue invalide');
  for (const file of files) {
    if (typeof file.name !== 'string' || !/^(8k|Ecran large)\/.+\.png$/i.test(file.name)) continue;
    const wide = /^Ecran large\//i.test(file.name);
    const filename = file.name.split('/').pop();
    const slug = normalizeName(filename);
    if (!slug) continue;
    const id = knownIds[slug] ?? slug;
    (wide ? discoveredPanoramas : discoveredMasters)[id] = r2Url(file.name);
    uploadDates.set(id, Math.max(uploadDates.get(id) || 0, Date.parse(file.uploaded) || 0));
    let planche = planches.find(p => p.id === id);
    if (!planche) {
      const titre = filename.replace(/\.png$/i, '').replace(/[-_]+/g, ' ');
      const categorie = /iphone|nokia|galaxy|pixel|smartphone/i.test(titre) ? 'mobile'
        : /airpods|walkman|casque/i.test(titre) ? 'audio'
        : /manette/i.test(titre) ? 'jeu'
        : /porsche|voiture/i.test(titre) ? 'auto'
        : /playstation|console/i.test(titre) ? 'console' : 'gaming';
      planche = { id, titre: titre.charAt(0).toUpperCase() + titre.slice(1), categorie,
        previewUrl: r2Url(file.name) };
      planches.push(planche);
    } else if (!wide && planche.previewUrl) {
      planche.previewUrl = r2Url(file.name);
    }
    if (wide && filename === 'AirPods-5.png') discoveredPanoramas.croquis = r2Url(file.name);
  }
  for (let i = planches.length - 1; i >= 0; i--) {
    const p = planches[i];
    if (!discoveredMasters[p.id] && !discoveredPanoramas[p.id]) planches.splice(i, 1);
  }
  catalogueLoaded = true;
} catch (error) {
  console.warn('Catalogue Cloudflare : utilisation du catalogue local.', error);
}

// Publication explicite : seules les œuvres validées sont affichées.
const publishedIds = new Set([]);
for (let i = planches.length - 1; i >= 0; i--) if (!publishedIds.has(planches[i].id)) planches.splice(i, 1);
planches.sort((a, b) => (uploadDates.get(b.id) || 0) - (uploadDates.get(a.id) || 0));

const gallery = document.querySelector('#gallery');
const dialog = document.querySelector('dialog');
const viewport = dialog.querySelector('.viewport');
const image = document.querySelector('#large-image');
const zoom = document.querySelector('#zoom');
const filters = [...document.querySelectorAll('[data-filter]')];
const previewNames = {
  'walkman-sony': 'Walkman Sony', 'nokia-croquis': 'Nokia 3310 Croquis',
  'porsche': 'Porsche', 'nokia-3310': 'Nokia 3310', 'sonic': 'Sonic',
  'ps-one': 'Sony PS one Slim', 'dualsense': 'Manette DualSense',
  'xbox': 'Manette Xbox One', 'iphone': 'iPhone', 'airpods': 'AirPods 5',
  'croquis': 'AirPods 5 croquis'
};
function previewPath(planche, wide) {
  const source = (wide ? remotePanoramas : remoteMasters)[planche.id];
  if (!source) return null;
  const name = decodeURIComponent(new URL(source).pathname.split('/').pop()).replace(/\.png$/i, '');
  return r2Url('Apercus/' + (wide ? 'Ecran large/' : '8k/') + name + '.webp');
}
function showPreview(img, planche, wide, onChange = () => {}) {
  const primary = previewPath(planche, wide);
  const alternate = previewPath(planche, !wide);
  const local = !catalogueLoaded && previewNames[planche.id] ? 'planches/' + planche.id + '.webp?v=optimise-20261206' : null;
  const urls = [...new Set([primary, alternate, local].filter(Boolean))];
  const key = urls.join('|');
  if (img.dataset.previewKey === key) return;
  img.dataset.previewKey = key;
  img.style.objectFit = 'contain';
  let i = 0;
  function next() {
    if (i >= urls.length) { img.onerror = null; return; }
    const url = urls[i++];
    const isWide = url === previewPath(planche, true);
    if (img.closest('.card-preview') || img.closest('.hero-image')) {
      img.style.aspectRatio = isWide ? '64 / 27' : '16 / 9';
      img.style.height = 'auto';
      img.style.width = '100%';
    }
    img.src = url;
    onChange(url);
  }
  img.onerror = next;
  next();
}

const formats = [
  { id: '8k', label: '8K UHD · 7 680 × 4 320', width: 7680, height: 4320 },
  { id: '21-9', label: '21:9 · 5 120 × 2 160', width: 5120, height: 2160, panorama: true },
  { id: '3840x1600', label: '21:9 · 3 840 × 1 600', width: 3840, height: 1600, panorama: true },
  { id: '3440x1440', label: '21:9 · 3 440 × 1 440', width: 3440, height: 1440, panorama: true },
  { id: '2560x1080', label: '21:9 · 2 560 × 1 080', width: 2560, height: 1080, panorama: true },
  { id: '4k', label: '4K UHD · 3 840 × 2 160', width: 3840, height: 2160 },
  { id: '1440p', label: 'QHD · 2 560 × 1 440', width: 2560, height: 1440 },
  { id: '1080p', label: 'Full HD · 1 920 × 1 080', width: 1920, height: 1080 }
];

function recommendFormat(screenWidth, screenHeight, ratio, masterFormat = '8k', hasPanorama = false, hasMaster = true) {
  const master = formats.find(format => format.id === masterFormat);
  const available = formats.filter(format => format.panorama ? hasPanorama : hasMaster && format.height <= master.height);
  const width = Math.round(screenWidth * ratio);
  const height = Math.round(screenHeight * ratio);
  const matching = available.find(format => format.width === width && format.height === height);
  if (matching) return matching;

  const aspect = width / height;
  const wide = aspect >= 2.25 && aspect <= 2.45;
  if (wide && !hasPanorama) return null;
  if (!wide && !hasMaster) return null;
  const standard = Math.abs(aspect / (16 / 9) - 1) <= 0.005;
  if (height > 0 && width <= (wide ? 5120 : master.width) && height <= (wide ? 2160 : master.height) && (standard || wide)) {
    return { id: width + 'x' + height, width, height, panorama: wide };
  }

  return available.filter(format => !format.panorama)
    .find(format => format.width <= Math.max(width, height)
      && format.height <= Math.min(width, height)) ?? null;
}

function screenFormat(select) {
  return recommendFormat(window.screen.width, window.screen.height, window.devicePixelRatio || 1, select.dataset.masterFormat, select.dataset.hasPanorama === 'true', select.dataset.hasMaster === 'true');
}

function screenLabel(format) {
  return 'Mon écran · ' + format.width.toLocaleString('fr-FR')
    + ' × ' + format.height.toLocaleString('fr-FR') + ' (conseillé)';
}

function refreshScreenOption(select) {
  const portrait = window.screen.width < window.screen.height;
  const recommended = portrait ? null : screenFormat(select);
  const label = recommended ? screenLabel(recommended) : '';
  if (select.dataset.screenLabel === label && select.options.length) return;

  const previous = select.value;
  const options = recommended ? [new Option(label, 'screen')] : [];
  const wideGroup = document.createElement('optgroup');
  wideGroup.label = 'Écran large';
  for (const format of [...formats].sort((a, b) => a.width - b.width)) {
    if (format.panorama && select.dataset.hasPanorama !== 'true') continue;
    if (!format.panorama && select.dataset.hasMaster !== 'true') continue;
    if (format.id === recommended?.id || (format.id === '8k' && select.dataset.masterFormat === '4k')) continue;
    const option = new Option(format.label, format.id);
    if (format.panorama) wideGroup.append(option);
    else options.push(option);
  }
  select.replaceChildren(...options, ...(wideGroup.children.length ? [wideGroup] : []));
  select.dataset.screenLabel = label;
  const fallback = recommended ? 'screen' : select.options[0]?.value;
  select.value = Array.from(select.options).some(option => option.value === previous) ? previous : fallback;
}

window.addEventListener('resize', () => {
  for (const select of document.querySelectorAll('.downloads select')) {
    refreshScreenOption(select);
    select.dispatchEvent(new Event('change'));
  }
});

function downloadName(planche, format) {
  return `fond-ecran-${planche.nomFichier ?? planche.id}-${format.id}.png`;
}

const remoteMasters = {
  "walkman-sony": walkmanUrl,
  "croquis": "https://pub-2916889a5e2b4feba86217bc09133622.r2.dev/8k/AirPods%205%20croquis.png",
  "airpods": "https://pub-2916889a5e2b4feba86217bc09133622.r2.dev/8k/AirPods%205.png",
  "iphone": "https://pub-2916889a5e2b4feba86217bc09133622.r2.dev/8k/iPhone.png",
  "dualsense": "https://pub-2916889a5e2b4feba86217bc09133622.r2.dev/8k/Manette%20DualSense.png",
  "xbox": "https://pub-2916889a5e2b4feba86217bc09133622.r2.dev/8k/Manette%20Xbox%20One.png",
  "nokia-3310": "https://pub-2916889a5e2b4feba86217bc09133622.r2.dev/8k/Nokia%203310.png",
  "sonic": "https://pub-2916889a5e2b4feba86217bc09133622.r2.dev/8k/Sonic.png",
  "ps-one": "https://pub-2916889a5e2b4feba86217bc09133622.r2.dev/8k/Sony%20PS%20one%20Slim.png",
  "porsche": "https://pub-2916889a5e2b4feba86217bc09133622.r2.dev/8k/Porsche.png",
  "nokia-croquis": "https://pub-2916889a5e2b4feba86217bc09133622.r2.dev/8k/Nokia%203310%20Croquis.png?v=profils-alignes-8k"
};
const remotePanoramas = {
  "walkman-sony": "https://pub-2916889a5e2b4feba86217bc09133622.r2.dev/Ecran%20large/Walkman%20Sony.png",
  "airpods": "https://pub-2916889a5e2b4feba86217bc09133622.r2.dev/Ecran%20large/AirPods%205.png",
  "croquis": "https://pub-2916889a5e2b4feba86217bc09133622.r2.dev/Ecran%20large/AirPods-5.png",
  "dualsense": "https://pub-2916889a5e2b4feba86217bc09133622.r2.dev/Ecran%20large/Manette%20DualSense.png",
  "xbox": "https://pub-2916889a5e2b4feba86217bc09133622.r2.dev/Ecran%20large/Manette%20Xbox%20One.png",
  "nokia-croquis": "https://pub-2916889a5e2b4feba86217bc09133622.r2.dev/Ecran%20large/Nokia%203310%20Croquis.png?v=profils-alignes",
  "nokia-3310": "https://pub-2916889a5e2b4feba86217bc09133622.r2.dev/Ecran%20large/Nokia%203310.png",
  "porsche": "https://pub-2916889a5e2b4feba86217bc09133622.r2.dev/Ecran%20large/Porsche.png",
  "sonic": "https://pub-2916889a5e2b4feba86217bc09133622.r2.dev/Ecran%20large/Sonic.png",
  "ps-one": "https://pub-2916889a5e2b4feba86217bc09133622.r2.dev/Ecran%20large/Sony%20PS-One%20Slim.png",
  "iphone": "https://pub-2916889a5e2b4feba86217bc09133622.r2.dev/Ecran%20large/iPhone.png"
};

Object.assign(remoteMasters, discoveredMasters);
if (catalogueLoaded) {
  for (const id of Object.keys(remoteMasters)) if (!discoveredMasters[id]) delete remoteMasters[id];
  for (const id of Object.keys(remotePanoramas)) delete remotePanoramas[id];
}
Object.assign(remotePanoramas, discoveredPanoramas);

async function preparePng(planche, format) {
  const panoramaSource = remotePanoramas[planche.id];
  if (format.panorama && !panoramaSource) throw new Error('Version écran large indisponible.');
  const sourceUrl = format.panorama ? panoramaSource : remoteMasters[planche.id];
  if (!sourceUrl) throw new Error('Format indisponible.');
  const response = await fetch(sourceUrl, { signal: AbortSignal.timeout(60000) });
  if (!response.ok || !response.headers.get('Content-Type')?.startsWith('image/png')) {
    throw new Error('Le PNG source est indisponible.');
  }
  const original = await response.blob();


  const objectUrl = URL.createObjectURL(original);
  try {
    const source = new Image();
    source.src = objectUrl;
    await source.decode();
    const { width, height } = format;
    if (source.naturalWidth === width && source.naturalHeight === height) return original;
    return await renderPng(width, height, context => {
      if (format.panorama) {
        drawPanorama(context, source, width, height);
      } else {
        context.drawImage(source, 0, 0, width, height);
      }
    });
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}

function downloadControls(planche, onFormat = () => {}, initialValue) {
  const controls = document.createElement('div');
  controls.className = 'downloads';
  const select = document.createElement('select');
  select.dataset.masterFormat = planche.masterFormat ?? '8k';
  select.dataset.hasMaster = String(Boolean(remoteMasters[planche.id]));
  select.dataset.hasPanorama = String(Boolean(remotePanoramas[planche.id]));
  select.setAttribute('aria-label', 'Résolution — ' + planche.titre);
  refreshScreenOption(select);
  if (initialValue && [...select.options].some(o => o.value === initialValue)) select.value = initialValue;
  const link = document.createElement('a');
  link.className = 'download';
  link.textContent = 'Télécharger l’image';
  const original = remoteMasters[planche.id] || remotePanoramas[planche.id];
  link.href = original;
  function selectedFormat() {
    return select.value === 'screen' ? screenFormat(select) : formats.find(format => format.id === select.value);
  }

  function updateDownload() {
    refreshScreenOption(select);
    const format = selectedFormat();
    if (!format) return null;
    onFormat(format, select.value);
    link.href = (format.panorama && remotePanoramas[planche.id]) || original;
    link.download = downloadName(planche, format);
    return format;
  }

  updateDownload();
  select.addEventListener('change', updateDownload);
  select.addEventListener('focus', updateDownload);
  const status = document.createElement('p');
  status.className = 'download-status';
  status.setAttribute('role', 'status');
  link.addEventListener('click', async event => {
    if (select.disabled) {
      event.preventDefault();
      return;
    }
    const format = updateDownload();
    event.preventDefault();
    if (!format) return;
    select.disabled = true;
    link.setAttribute('aria-disabled', 'true');
    status.textContent = 'Préparation du PNG…';
    try {
      const blob = await preparePng(planche, format);
      const url = URL.createObjectURL(blob);
      const file = document.createElement('a');
      file.href = url;
      file.download = downloadName(planche, format);
      document.body.append(file);
      file.click();
      file.remove();
      setTimeout(() => URL.revokeObjectURL(url), 60_000);
      status.textContent = '';
    } catch {
      status.textContent = 'Le PNG n’a pas pu être préparé. Réessaie.';
    } finally {
      select.disabled = false;
      link.removeAttribute('aria-disabled');
    }
  });
  controls.append(select, link, status);
  return controls;
}
const pageSize = 9;
const pagination = document.querySelector('.pagination');
const previousPage = document.querySelector('#gallery-prev');
const nextPage = document.querySelector('#gallery-next');
const pageLabel = document.querySelector('#gallery-page');
let page = 0;
let visible = planches;
let current = 0;

for (const planche of planches) {
  const card = document.createElement('article');
  card.className = 'card';
  card.dataset.plancheId = planche.id;
  const preview = document.createElement('button');
  preview.className = 'card-preview';
  preview.dataset.planche = planche.id;
  preview.setAttribute('aria-label', 'Voir l’aperçu — ' + planche.titre);
  const thumbnail = new Image(1920, 1080);
  thumbnail.loading = 'lazy';
  thumbnail.alt = '';
  preview.append(thumbnail);

  const details = document.createElement('div');
  details.className = 'card-details';
  const label = document.createElement('h3');
  label.textContent = planche.titre;
  const edition = document.createElement('p');
  edition.className = 'edition';
  edition.textContent = 'Collection Inside Tech · ' + String(planches.indexOf(planche) + 1).padStart(2, '0');
  details.append(edition, label, downloadControls(planche, (format, value) => {
    preview.dataset.format = value;
    showPreview(thumbnail, planche, Boolean(format.panorama));
  }));
  card.addEventListener('pointerleave', event => {
    if (event.pointerType !== 'mouse') return;
    const focused = document.activeElement;
    if (card.contains(focused) && focused instanceof HTMLElement) focused.blur();
  });
  card.append(preview, details);
  gallery.append(card);
}

function renderPage() {
  const empty = document.querySelector('#empty-gallery');
  if (empty) empty.hidden = visible.length > 0;
  const pageCount = Math.max(1, Math.ceil(visible.length / pageSize));
  const start = page * pageSize;
  const pageIds = new Set(visible.slice(start, start + pageSize).map(planche => planche.id));
  for (const card of gallery.children) {
    card.hidden = !pageIds.has(card.dataset.plancheId);
  }
  pagination.hidden = pageCount === 1;
  previousPage.disabled = page === 0;
  nextPage.disabled = page + 1 >= pageCount;
  pageLabel.textContent = `Page ${page + 1} sur ${pageCount}`;
}

function changePage(offset) {
  page += offset;
  renderPage();
  document.querySelector('#collection-title').focus();
}

previousPage.addEventListener('click', () => changePage(-1));
nextPage.addEventListener('click', () => changePage(1));

for (const filter of filters) {
  filter.addEventListener('click', () => {
    const category = filter.dataset.filter;
    visible = planches.filter(planche => category === 'tout' || planche.categorie === category);
    page = 0;
    filters.forEach(button => button.setAttribute('aria-pressed', String(button === filter)));
    renderPage();
  });
}

renderPage();


// Palette du cadre : analyse de l’aperçu, avec secours si CORS indisponible.
const framePalettes = new Map();
let frameRequest = 0;
function frameColor(color) {
  dialog.style.setProperty('--frame-color', color);
}
async function adaptFrame(url, planche) {
  const request = ++frameRequest;
  const name = planche.id;
  const fixed = /airpods.*abyss/.test(name) ? '#69b6e4'
    : /playstation|ps5/.test(name) ? '#a7c7df'
    : /montblanc|rolex|essence.*imaginaire/.test(name) ? '#b99a61' : null;
  frameColor(fixed || '#b7b7b7');
  if (fixed) return;
  if (framePalettes.has(url)) { frameColor(framePalettes.get(url)); return; }
  try {
    const sample = new Image();
    sample.crossOrigin = 'anonymous';
    sample.src = url;
    await sample.decode();
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = 48;
    const ctx = canvas.getContext('2d', {willReadFrequently:true});
    ctx.drawImage(sample,0,0,48,48);
    const pixels = ctx.getImageData(0,0,48,48).data;
    const bins = Array.from({length:24},()=>({weight:0,r:0,g:0,b:0}));
    for(let i=0;i<pixels.length;i+=4){
      const r=pixels[i]/255,g=pixels[i+1]/255,b=pixels[i+2]/255;
      const max=Math.max(r,g,b),min=Math.min(r,g,b),d=max-min;
      if(d<.09 || max<.14 || min>.9) continue;
      let h=max===r?(g-b)/d:max===g?2+(b-r)/d:4+(r-g)/d;
      h=(h+6)%6;
      const bin=bins[Math.floor(h*4)%24],w=d*Math.sqrt(max);
      bin.weight+=w;bin.r+=r*w;bin.g+=g*w;bin.b+=b*w;
    }
    const best=bins.reduce((a,b)=>a.weight>b.weight?a:b);
    const color=best.weight<8?'#b7b7b7': 'rgb('+[best.r,best.g,best.b].map(v=>Math.round(255*(.35+.65*v/best.weight))).join(',')+')';
    framePalettes.set(url,color);
    if(request===frameRequest) frameColor(color);
  } catch { /* Le cadre neutre reste visible si l’aperçu ne permet pas la lecture des pixels. */ }
}

function display(index, initialValue) {
  if (!visible.length) return;
  current = (index + visible.length) % visible.length;
  const planche = visible[current];
  document.querySelector('#planche-title').textContent = planche.titre;
  image.alt = 'Planche illustrée — ' + planche.titre;
  const card = [...gallery.children].find(c => c.dataset.plancheId === planche.id);
  const value = initialValue ?? card?.querySelector('select')?.value;
  document.querySelector('#viewer-download').replaceChildren(downloadControls(planche, (format) => {
    showPreview(image, planche, Boolean(format.panorama), url => adaptFrame(url, planche));
  }, value));
  viewport.classList.remove('zoomed');
  viewport.scrollTo(0, 0);
  zoom.setAttribute('aria-pressed', 'false');
}

for (const button of document.querySelectorAll('[data-planche]')) {
  button.addEventListener('click', () => {
    const index = visible.findIndex(planche => planche.id === button.dataset.planche);
    if (index < 0) {
      visible = planches;
      page = 0;
      renderPage();
    }
    display(visible.findIndex(planche => planche.id === button.dataset.planche), button.dataset.format ?? 'screen');
    dialog.showModal();
  });
}

document.querySelector('#prev').addEventListener('click', () => display(current - 1));
document.querySelector('#next').addEventListener('click', () => display(current + 1));
zoom.addEventListener('click', () => {
  const enlarged = viewport.classList.toggle('zoomed');
  zoom.setAttribute('aria-pressed', String(enlarged));
  if (!enlarged) viewport.scrollTo(0, 0);
});
dialog.addEventListener('keydown', event => {
  if (event.target === viewport || viewport.classList.contains('zoomed')) return;
  if (event.key === 'ArrowLeft') display(current - 1);
  if (event.key === 'ArrowRight') display(current + 1);
});

function onViewerBackground(event) {
  const { target, clientX, clientY } = event;
  if (target === dialog) {
    const bounds = dialog.getBoundingClientRect();
    return clientX < bounds.left || clientX >= bounds.right
      || clientY < bounds.top || clientY >= bounds.bottom;
  }
  if (target === viewport) return true;
  if (target !== image || viewport.classList.contains('zoomed') || !image.naturalWidth) return false;

  // The image element fills the viewport, while object-fit centers the visible picture.
  const bounds = image.getBoundingClientRect();
  const scale = Math.min(bounds.width / image.naturalWidth, bounds.height / image.naturalHeight);
  const x = (bounds.width - image.naturalWidth * scale) / 2;
  const y = (bounds.height - image.naturalHeight * scale) / 2;
  return clientX < bounds.left + x || clientX >= bounds.right - x
    || clientY < bounds.top + y || clientY >= bounds.bottom - y;
}

let backgroundPress = false;
dialog.addEventListener('pointerdown', event => {
  backgroundPress = event.isPrimary && event.button === 0 && onViewerBackground(event);
});
dialog.addEventListener('pointercancel', () => { backgroundPress = false; });
dialog.addEventListener('click', event => {
  if (backgroundPress && onViewerBackground(event)) dialog.close();
  backgroundPress = false;
});

// Déplacement de l'image zoomée à la souris.
let pan = null;
image.addEventListener('dragstart', event => { if (viewport.classList.contains('zoomed')) event.preventDefault(); });
image.addEventListener('pointerdown', event => {
  if (!viewport.classList.contains('zoomed') || event.pointerType !== 'mouse' || event.button !== 0) return;
  event.preventDefault();
  pan = {id:event.pointerId,x:event.clientX,y:event.clientY,left:viewport.scrollLeft,top:viewport.scrollTop};
  image.setPointerCapture(event.pointerId);
  image.style.cursor = 'grabbing';
});
image.addEventListener('pointermove', event => {
  if (!pan || pan.id !== event.pointerId) return;
  viewport.scrollLeft = pan.left - (event.clientX - pan.x);
  viewport.scrollTop = pan.top - (event.clientY - pan.y);
});
function stopPan(event) {
  if (!pan || pan.id !== event.pointerId) return;
  pan = null;
  image.style.cursor = '';
}
for (const type of ['pointerup','pointercancel','lostpointercapture']) image.addEventListener(type,stopPan);
