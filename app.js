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
const drawings = {
  'Chocotones': '<path d="M30 53c-18-27 0-43 17-37 7-14 27-14 33 0 19-5 33 13 10 37M30 53h60l-5 43H35zM30 53q30 12 60 0M42 62l3 27m14-24v25m16-28-3 27"/><circle cx="43" cy="35" r="2"/><circle cx="62" cy="26" r="2"/><circle cx="77" cy="38" r="2"/>',
  'Bolos no pote': '<path d="M28 35h64l-7 62H35zM28 35q32-14 64 0M28 35q32 14 64 0M31 53q29 12 58 0M33 71q27 12 54 0M35 89q25 12 50 0M45 27q-3-18 11-13 10 2 5 14M53 14l2-7"/>',
  'Tortas': '<path d="M18 70h84M25 65V45q35-18 70 0v20M25 45q35 18 70 0M25 55q35 18 70 0M48 37q-4-17 9-12 9 2 4 13M69 37q-3-17 9-12 8 2 4 13M55 25l-2-6m25 6 3-6M55 71v12l-15 7h40l-15-7V71"/>',
  'Mousses': '<path d="M28 44q0 38 32 38t32-38zM28 44q32 15 64 0M40 40q-12-12 7-15 2-14 16-9 12-2 12 10 17 4 8 14M60 82v12M45 95h30"/>',
  'Pavês': '<path d="M20 43h80l-8 42H28zM25 56q35 11 70 0M27 70q33 11 66 0M20 43q40 15 80 0-40-20-80 0zM35 36l50 11M43 32l49 11M51 30l47 10M31 40l46-10M37 44l49-11M47 47l46-9"/>',
  'Outros doces': '<path d="M16 83h88M25 77l8-39q27-15 54 0l8 39M33 38q27 14 54 0M25 77q35 15 70 0M40 47l-5 28m18-25-2 29m16-29 2 29m11-32 5 28M50 35q10-8 20 0M58 29l2-8 3 8"/>'
};
function artwork(p) {
  if (p.id === 'guirlanda') return '<circle cx="60" cy="60" r="34"/><circle cx="60" cy="60" r="17"/><path d="M57 29q-28-22-21 4 5 8 21-4zm6 0q28-22 21 4-5 8-21-4zM57 31l-9 19m15-19 10 19"/><circle cx="32" cy="63" r="3"/><circle cx="79" cy="80" r="3"/><circle cx="48" cy="87" r="3"/>';
  return drawings[p.category];
}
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
function renderProductImage(p) {
  if (!p.image) {
    return `<div class="product-image ${p.tone}">
      <svg viewBox="0 0 120 120" aria-hidden="true">${artwork(p)}</svg>
      <span class="photo-note">Foto em breve</span>
    </div>`;
  }
  const controls = photoControls(p);
  return `<div class="product-image has-photo ${p.tone}" ${controls ? 'data-carousel' : ''}>
    <button class="photo-open${p.fit === 'contain' ? ' full-product' : ''}" data-gallery="${p.id}" aria-label="Ampliar foto${p.source ? ' ilustrativa' : ''} de ${p.name}">
      <img src="${photosFor(p)[photoIndex(p)]}" alt="${p.name}" loading="lazy" style="object-position:${p.imagePosition || '50% 50%'}">
      <span aria-hidden="true">${p.source ? 'Foto ilustrativa' : 'Ampliar foto'}</span>
    </button>
    ${controls}
  </div>`;
}
function renderProducts() {
  document.querySelector('[data-category="Todos"] span').textContent = products.length;
  const filtered = products.filter(p => category === 'Todos' || p.category === category);
  document.querySelector('#result-count').textContent = filtered.length === 1 ? '1 sobremesa' : `${filtered.length} sobremesas`;
  grid.innerHTML = filtered.map(p => `<article class="product-card">${renderProductImage(p)}<div class="product-info"><p class="product-category">${p.category}</p><h3>${p.name}</h3>${p.detail ? `<p class="product-detail">${p.detail}</p>` : ''}${p.servings ? `<p class="product-detail">Serve de ${p.servings} pessoas</p>` : ''}<div class="product-bottom"><p class="price${p.price === null ? ' consult' : ''}">${p.price === null ? 'Preço sob consulta' : `<small>R$</small> ${p.price.toFixed(2).replace('.', ',')}`}</p><button class="add-button${selection[p.id] ? ' added' : ''}" data-add="${p.id}" aria-label="Adicionar ${p.name} à seleção">${selection[p.id] || '+'}</button></div></div></article>`).join('');
}
function notify(message) {
  const toast = document.querySelector('#toast');
  toast.textContent = message;
  toast.classList.add('visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('visible'), 2600);
}
function persist() {
  try { localStorage.setItem('pp-natal-selection', JSON.stringify(selection)); } catch {}
  document.querySelector('#selection-count').textContent = Object.values(selection).reduce((a,b) => a+b, 0);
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
  category = button.dataset.category;
  document.querySelectorAll('[data-category]').forEach(b => { b.classList.toggle('active', b === button); b.setAttribute('aria-pressed', String(b === button)); });
  renderProducts();
}));
grid.addEventListener('click', event => {
  const button = event.target.closest('[data-add]');
  if (!button) return;
  const id = button.dataset.add;
  const before = selection[id] || 0;
  updateQuantity(id, 1);
  grid.querySelector(`[data-add="${id}"]`)?.focus({ preventScroll: true });
  if ((selection[id] || 0) > before) notify(`${byId(id).name} adicionada à seleção`);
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
  if (!trigger) return;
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
