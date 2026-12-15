const products = window.PRODUCTS;
const money = value => value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
const byId = id => products.find(p => p.id === id);
let selection = {};
try {
  const saved = JSON.parse(localStorage.getItem('pp-natal-selection') || '{}');
  if (saved && typeof saved === 'object') for (const [id, qty] of Object.entries(saved)) {
    if (byId(id) && Number.isInteger(qty) && qty > 0 && qty <= 99) selection[id] = qty;
  }
} catch {}
let category = 'Todos';
let toastTimer;
const grid = document.querySelector('#product-grid');
const dialog = document.querySelector('#selection-dialog');
const photoIndices = new Map();
const photosFor = product => [product.image, ...(product.additionalImages || [])];
const photoIndex = product => photoIndices.get(product.id) || 0;
function photoControls(product) {
  const count = photosFor(product).length;
  if (count < 2) return '';
  const arrow = (step, label) => `
    <button type="button" class="slide-arrow" data-step="${step}" aria-label="${label} de ${product.name}">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>
    </button>`;
  return `${arrow(-1, 'Foto anterior')}${arrow(1, 'Próxima foto')}
    <span class="slide-count" aria-live="polite" aria-atomic="true">${photoIndex(product) + 1} de ${count}</span>`;
}
// Os cartões já estão no HTML. Os filtros apenas alternam a visibilidade.
const cards = [...grid.querySelectorAll('.product-card')];
for (const container of grid.querySelectorAll('[data-carousel]')) {
  const product = byId(container.closest('article').id);
  container.insertAdjacentHTML('beforeend', photoControls(product));
}
function renderProducts() {
  let count = 0;
  for (const card of cards) {
    const p = byId(card.id);
    card.hidden = category !== 'Todos' && p.category !== category;
    if (!card.hidden) count++;
    const button = card.querySelector('[data-add]');
    const qty = selection[p.id] || 0;
    button.classList.toggle('added', qty > 0);
    button.textContent = qty || '+';
    button.setAttribute('aria-label', 'Adicionar ' + p.name + ' à seleção' + (qty ? '. Quantidade atual ' + qty : ''));
  }
  document.querySelector('#result-count').textContent = count === 1 ? '1 sobremesa' : count + ' sobremesas';
}
function showCategory(value) {
  category = value;
  for (const button of document.querySelectorAll('[data-category]')) {
    const active = button.dataset.category === category;
    button.classList.toggle('active', active);
    button.setAttribute('aria-pressed', String(active));
  }
  renderProducts();
}
window.addEventListener('hashchange', () => {
  const target = document.getElementById(location.hash.slice(1));
  if (target?.matches('.product-card[hidden]')) {
    showCategory('Todos');
    target.scrollIntoView();
  }
});
function notify(message) {
  const toast = document.querySelector('#toast');
  toast.textContent = message;
  toast.classList.add('visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('visible'), 2600);
}
function persist() {
  try { localStorage.setItem('pp-natal-selection', JSON.stringify(selection)); } catch {}
  const count = Object.values(selection).reduce((a,b) => a+b, 0);
  document.querySelector('#selection-count').textContent = count;
  document.querySelector('#open-selection').setAttribute('aria-label', 'Minha seleção, ' + count + (count === 1 ? ' item' : ' itens'));
  document.querySelector('#copy-fallback').hidden = true;
}
function updateQuantity(id, amount) {
  if (!byId(id)) return;
  const next = (selection[id] || 0) + amount;
  if (next > 99) { notify('Limite de 99 unidades por sobremesa.'); return; }
  if (next <= 0) delete selection[id]; else selection[id] = next;
  persist(); renderProducts();
  if (dialog.open) renderSelection();
}
function totals() {
  let value = 0, pending = 0;
  for (const [id,qty] of Object.entries(selection)) {
    const p = byId(id);
    if (p.price === null) pending += qty; else value += p.price * qty;
  }
  return { value, pending };
}
function renderSelection() {
  const entries = Object.entries(selection);
  document.querySelector('#selection-items').innerHTML = entries.length ? entries.map(([id,qty]) => {
    const p = byId(id);
    return `<div class="selection-row"><div><h3>${p.name}${p.detail ? ` · ${p.detail}` : ''}</h3><p>${p.price === null ? 'Preço sob consulta' : `${money(p.price)} / unidade`}</p></div><div class="quantity"><button data-change="${id}" data-amount="-1" aria-label="Diminuir quantidade de ${p.name}">−</button><span aria-label="${qty} unidades">${qty}</span><button data-change="${id}" data-amount="1" aria-label="Aumentar quantidade de ${p.name}">+</button></div></div>`;
  }).join('') : '<p class="empty"><span aria-hidden="true">♡</span>Sua mesa ainda está esperando um docinho.<br>Explore o catálogo e adicione seus favoritos.</p>';
  const {value,pending} = totals();
  document.querySelector('#selection-summary').innerHTML = entries.length ? `<div class="total"><span>${pending ? 'Subtotal dos itens com preço' : 'Total estimado'}</span><strong>${money(value)}</strong></div>${pending ? `<p class="pending">${pending} ${pending === 1 ? 'unidade com preço sob consulta, não incluída' : 'unidades com preço sob consulta, não incluídas'} no subtotal.</p>` : ''}` : '';
  document.querySelector('#copy-selection').disabled = !entries.length;
}
document.querySelectorAll('[data-category]').forEach(button => button.addEventListener('click', () => {
  showCategory(button.dataset.category);
}));
grid.addEventListener('click', event => {
  const button = event.target.closest('[data-add]');
  if (!button) return;
  const id = button.dataset.add;
  const before = selection[id] || 0;
  updateQuantity(id, 1);
  grid.querySelector(`[data-add="${id}"]`)?.focus({ preventScroll: true });
  if ((selection[id] || 0) > before) notify(`Na sua seleção · ${byId(id).name} × ${selection[id]}`);
});
document.querySelector('#open-selection').addEventListener('click', () => { renderSelection(); dialog.showModal(); document.body.style.overflow = 'hidden'; });
document.querySelector('#close-selection').addEventListener('click', () => dialog.close());
dialog.addEventListener('close', () => { document.body.style.overflow = ''; document.querySelector('#open-selection').focus(); });
dialog.addEventListener('click', event => {
  if (event.target === dialog) {
    const r = dialog.getBoundingClientRect();
    if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) dialog.close();
  }
  const button = event.target.closest('[data-change]');
  if (button) {
    const {change,amount} = button.dataset;
    updateQuantity(change, Number(amount));
    (dialog.querySelector(`[data-change="${change}"][data-amount="${amount}"]`) || document.querySelector('#close-selection')).focus();
  }
});
document.querySelector('#copy-selection').addEventListener('click', async () => {
  const {value,pending} = totals();
  const lines = ['Olá! Gostaria de consultar estas sobremesas de Natal da Panificadora Pequeno Príncipe:', '', ...Object.entries(selection).map(([id,qty]) => {
    const p = byId(id); return `${qty} × ${p.name}${p.detail ? ` (${p.detail.toLowerCase()})` : ''} — ${p.price === null ? 'preço sob consulta' : money(p.price * qty)}`;
  }), '', `${pending ? 'Subtotal dos itens com preço' : 'Total estimado'}: ${money(value)}`, ...(pending ? [`${pending} unidade(s) com preço sob consulta, fora do subtotal.`] : []), '', 'Podem confirmar os valores, a disponibilidade e as opções de retirada?'];
  const text = lines.join('\n');
  try { await navigator.clipboard.writeText(text); document.querySelector('#copy-selection').textContent = 'Lista copiada!'; setTimeout(() => { document.querySelector('#copy-selection').textContent = 'Copiar minha lista'; }, 2500); }
  catch { const field = document.querySelector('#copy-fallback'); field.hidden = false; field.value = text; field.focus(); field.select(); }
});
const photoDialog = document.querySelector('#photo-dialog');
let galleryOpener;
const stage = photoDialog.querySelector('.photo-stage');
function showPhoto(container, product) {
  const photos = photosFor(product);
  const index = photoIndex(product);
  const photo = container.querySelector('img');
  photo.src = photos[index];
  if (container !== stage) container.querySelector('[data-gallery]').href = photos[index];
  photo.alt = photos.length > 1 ? `${product.name} — foto ${index + 1}` : product.name;
  const count = container.querySelector('.slide-count');
  if (count) count.textContent = `${index + 1} de ${photos.length}`;
}
function openGallery(product, opener) {
  const caption = document.querySelector('#photo-caption');
  caption.hidden = !product?.source;
  caption.replaceChildren();
  if (product?.source) {
    const credit = document.createElement('a');
    credit.href = product.source.url;
    credit.textContent = product.source.credit;
    credit.target = '_blank';
    credit.rel = 'noopener noreferrer';
    const note = product.category === 'Chocotones'
      ? 'Foto ilustrativa. O recheio deste sabor não aparece na imagem.'
      : 'Foto ilustrativa. A apresentação pode variar.';
    caption.append(note + ' ', credit);
  }
  galleryOpener = opener;
  document.querySelector('#photo-title').textContent = product.name;
  const navigation = document.querySelector('#photo-navigation');
  navigation.innerHTML = photoControls(product);
  navigation.hidden = !navigation.childElementCount;
  stage.toggleAttribute('data-carousel', !navigation.hidden);
  showPhoto(stage, product);
  photoDialog.showModal();
  document.body.style.overflow = 'hidden';
}
grid.addEventListener('click', event => {
  const trigger = event.target.closest('[data-gallery]');
  if (!trigger || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  if (event.defaultPrevented) return;
  event.preventDefault();
  const product = byId(trigger.dataset.gallery);
  if (product?.image) openGallery(product, trigger);
});
function stepPhoto(container, step) {
  const opener = container === stage ? galleryOpener : container.querySelector('[data-gallery]');
  const product = byId(opener.dataset.gallery);
  const total = photosFor(product).length;
  photoIndices.set(product.id, (photoIndex(product) + step + total) % total);
  showPhoto(opener.parentElement, product);
  if (container === stage) showPhoto(stage, product);
}
for (const root of [grid, photoDialog]) {
  root.addEventListener('click', event => {
    const arrow = event.target.closest('[data-step]');
    if (arrow) stepPhoto(arrow.closest('[data-carousel]'), Number(arrow.dataset.step));
  });
  root.addEventListener('keydown', event => {
    const container = root === photoDialog ? stage : event.target.closest('[data-carousel]');
    if (!container?.hasAttribute('data-carousel') || !['ArrowRight', 'ArrowLeft'].includes(event.key)) return;
    event.preventDefault();
    stepPhoto(container, event.key === 'ArrowRight' ? 1 : -1);
  });
  let start;
  root.addEventListener('touchstart', event => {
    start = event.touches.length === 1 && event.target.closest('[data-carousel]') ? event.touches[0] : null;
  }, { passive: true });
  root.addEventListener('touchend', event => {
    if (!start) return;
    const dx = event.changedTouches[0].clientX - start.clientX;
    const dy = event.changedTouches[0].clientY - start.clientY;
    start = null;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.5) {
      event.preventDefault();
      stepPhoto(event.target.closest('[data-carousel]'), dx < 0 ? 1 : -1);
    }
  }, { passive: false });
}
document.querySelector('#close-photo').addEventListener('click', () => photoDialog.close());
photoDialog.addEventListener('close', () => {
  document.body.style.overflow = '';
  if (galleryOpener?.isConnected) galleryOpener.focus({ preventScroll: true });
});
photoDialog.addEventListener('click', event => {
  if (event.target !== photoDialog) return;
  const r = photoDialog.getBoundingClientRect();
  if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) photoDialog.close();
});
persist(); renderProducts();
