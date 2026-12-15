// Execute na raiz do projeto. A opção --photos prepara as miniaturas com sharp.
const fs = require('node:fs');
const { createHash } = require('node:crypto');
const assert = require('node:assert/strict');
const base = 'https://joao-marcelo-costa.github.io/catalogo-natal-pequeno-principe/';
const brand = 'Panificadora Pequeno Príncipe';
const title = 'Sobremesas de Natal 2026 | ' + brand;
const description = 'Confira preços, fotos e porções das sobremesas de Natal da Panificadora Pequeno Príncipe. Escolha tortas, mousses, pavês, chocotones e bolos no pote.';
const cover = 'photos/guirlanda-brownie.jpg';
const absolute = path => new URL(path, base).href;
const hash = path => createHash('sha256')
  .update(/\.(css|js)$/.test(path) ? read(path) : fs.readFileSync(path))
  .digest('hex').slice(0, 10);
const escape = value => String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const read = file => fs.readFileSync(file, 'utf8').replaceAll('\r\n', '\n');
global.window = {};
require('./products.js');
const products = window.PRODUCTS;
const photos = p => [p.image, ...(p.additionalImages || [])];
const thumb = p => 'photos/thumbs/' + p.id + '-' + hash(p.image) + '.webp';
const categories = ['Tortas', 'Mousses', 'Pavês', 'Chocotones', 'Bolos no pote', 'Outros doces'];
const price = p => p.price.toFixed(2).replace('.', ',');
const portion = p => 'Serve de ' + p.servings + ' pessoas';
const allImages = [...new Set(products.flatMap(photos))];

function card(p) {
  const name = escape(p.name);
  const thumbnail = thumb(p);
  const src = fs.existsSync(thumbnail) ? thumbnail : p.image;
  const alt = (p.source ? 'Foto ilustrativa de ' : '') + name;
  const amount = p.price == null ? 'Preço sob consulta' : '<small>R$</small> ' + price(p);
  return `        <article class="product-card" id="${p.id}" aria-labelledby="title-${p.id}">
          <div class="product-image has-photo ${p.tone}"${p.additionalImages?.length ? ' data-carousel' : ''}>
            <a class="photo-open${p.fit === 'contain' ? ' full-product' : ''}" href="${escape(p.image)}" data-gallery="${p.id}" aria-label="Ampliar foto${p.source ? ' ilustrativa' : ''} de ${name}">
              <img src="${escape(src)}" alt="${alt}" loading="lazy" decoding="async" style="object-position:${p.imagePosition || '50% 50%'}">
              <span aria-hidden="true">${p.source ? 'Foto ilustrativa' : 'Ampliar foto'}</span>
            </a>
          </div>
          <div class="product-info">
            <p class="product-category">${escape(p.category)}</p>
            <h3 id="title-${p.id}">${name}</h3>${p.servings ? '\n            <p class="product-detail">' + escape(portion(p)) + '</p>' : ''}
            <div class="product-bottom">
              <p class="price${p.price == null ? ' consult' : ''}">${amount}</p>
              <button class="add-button" data-add="${p.id}" aria-label="Adicionar ${name} à seleção">+</button>
            </div>
          </div>
        </article>`;
}

function metadata() {
  const org = { '@type': 'Organization', '@id': base + '#panificadora', name: brand, url: base, telephone: '+5517981267653' };
  const list = {
    '@type': 'ItemList', '@id': base + '#catalogo', name: 'Sobremesas de Natal 2026',
    numberOfItems: products.length,
    itemListElement: products.map((p, index) => ({
      '@type': 'ListItem', position: index + 1,
      item: {
        '@type': 'MenuItem', name: p.name, url: base + '#' + p.id,
        image: photos(p).map(absolute),
        description: p.servings ? portion(p) : undefined,
        offers: p.price == null ? undefined : {
          '@type': 'Offer', price: p.price.toFixed(2), priceCurrency: 'BRL',
          seller: { '@id': org['@id'] }, url: base + '#' + p.id
        }
      }
    }))
  };
  const data = {
    '@context': 'https://schema.org', '@graph': [org, {
      '@type': 'CollectionPage', name: title, url: base, description, inLanguage: 'pt-BR',
      publisher: { '@id': org['@id'] }, image: absolute(cover), mainEntity: list
    }]
  };
  return `  <title>${escape(title)}</title>
  <meta name="description" content="${escape(description)}">
  <meta name="robots" content="index,follow,max-image-preview:large">
  <link rel="canonical" href="${base}">
  <meta property="og:type" content="website">
  <meta property="og:locale" content="pt_BR">
  <meta property="og:site_name" content="${brand}">
  <meta property="og:title" content="${escape(title)}">
  <meta property="og:description" content="${escape(description)}">
  <meta property="og:url" content="${base}">
  <meta property="og:image" content="${absolute(cover)}">
  <meta property="og:image:type" content="image/jpeg">
  <meta property="og:image:alt" content="Guirlanda de brownie com morangos e chocolate da Panificadora Pequeno Príncipe">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escape(title)}">
  <meta name="twitter:description" content="${escape(description)}">
  <meta name="twitter:image" content="${absolute(cover)}">
  <meta name="twitter:image:alt" content="Guirlanda de brownie com morangos e chocolate">
  <script type="application/ld+json">${JSON.stringify(data).replaceAll('<','\\u003c')}</script>`;
}

function catalog() {
  const filters = categories.filter(c => products.some(p => p.category === c))
    .map(c => `          <button data-category="${escape(c)}" aria-pressed="false">${escape(c)}</button>`);
  return `      <div class="catalog-tools">
        <div class="filters" role="group" aria-label="Filtrar sobremesas">
          <button class="active" data-category="Todos" aria-pressed="true">Todos <span>${products.length}</span></button>
${filters.join('\n')}
        </div>
        <p id="result-count" aria-live="polite">${products.length} sobremesas</p>
      </div>
      <div class="product-grid" id="product-grid">
${products.map(card).join('\n')}
      </div>`;
}

async function build() {
  assert.equal(new Set(products.map(p => p.id)).size, products.length);
  assert(fs.existsSync(cover));
  for (const p of products) {
    assert(/^[a-z0-9-]+$/.test(p.id) && p.name && categories.includes(p.category), p.id);
    assert(p.price === null || (Number.isFinite(p.price) && p.price > 0), p.id);
    for (const src of photos(p)) assert(fs.existsSync(src), src);
  }
  if (process.argv.includes('--photos')) {
    const sharp = require('sharp');
    fs.mkdirSync('photos/thumbs', {recursive:true});
    for (const p of products) {
      if (!fs.existsSync(thumb(p))) {
        await sharp(p.image).rotate().resize({width:600,withoutEnlargement:true}).webp({quality:83}).toFile(thumb(p));
      }
    }
  }
  let html = read('index.html');
  for (const [key, output] of [['seo', metadata()], ['catalog', catalog()]]) {
    const start = '<!-- ' + key + ':start -->', end = '<!-- ' + key + ':end -->';
    const a = html.indexOf(start), b = html.indexOf(end);
    assert(a >= 0 && b > a, key);
    html = html.slice(0, a + start.length) + '\n' + output + '\n' + (key === 'seo' ? '  ' : '      ') + html.slice(b);
  }
  for (const file of ['style.css', 'products.js', 'app.js']) {
    html = html.replace(new RegExp(file.replace('.', '\\.') + '\\?v=[a-z0-9-]+'), file + '?v=' + hash(file));
  }
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
  <url>
    <loc>${base}</loc>
${allImages.map(src => '    <image:image><image:loc>' + escape(absolute(src)) + '</image:loc></image:image>').join('\n')}
  </url>
</urlset>
`;
  for (const [file, content] of [['index.html', html], ['sitemap.xml', sitemap]]) {
    if (process.argv.includes('--check')) {
      if (read(file) !== content) throw Error('Atualize ' + file + ' com node build.cjs');
    } else fs.writeFileSync(file, content);
  }
  console.log(products.length + ' sobremesas, ' + allImages.length + ' fotos.');
}
build().catch(error => { console.error(error); process.exitCode = 1; });
