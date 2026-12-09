const counter = document.querySelector('#visitor-count');
const storageKey = 'atlas-visitor-id';

async function showVisitorCount() {
  let options = { cache: 'no-store' };
  try {
    let visitor = localStorage.getItem(storageKey);
    if (!visitor) {
      visitor = crypto.randomUUID();
      localStorage.setItem(storageKey, visitor);
    }
    options = {
      ...options,
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ visitor })
    };
  } catch {
    // Browsers that disable storage can still read the aggregate.
  }
  const response = await fetch('/api/visiteurs', options);
  if (!response.ok) return;
  const { count } = await response.json();
  if (!Number.isSafeInteger(count) || count < 0) return;
  const label = count === 1 ? 'visiteur unique' : 'visiteurs uniques';
  counter.textContent = `${count.toLocaleString('fr-FR')} ${label} sur les 30 derniers jours`;
  counter.hidden = false;
}

showVisitorCount().catch(() => {});
