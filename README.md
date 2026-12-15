# Catálogo de Natal — Panificadora Pequeno Príncipe

Catálogo responsivo com 21 opções entre tortas, mousses, pavês, chocotones trufados, bolos no pote e outros doces, com filtros por categoria e uma seleção de produtos salva no navegador. Não processa pagamentos nem confirma encomendas.

## Publicação

Site estático publicado no GitHub Pages a partir da raiz da branch `main`.

## Atualizar produtos e fotos

Edite `products.js` para alterar nomes e preços. O valor `null` é exibido como “Preço sob consulta”. Preserve os identificadores dos produtos para manter as seleções salvas.

Para adicionar uma foto, salve o arquivo em `photos/` e preencha o campo `image` do produto com o caminho relativo, por exemplo `photos/torta-pistache.jpg`. Para os demais ângulos, use `additionalImages`.

Execute `node build.cjs` após editar os produtos, o CSS ou o JavaScript. O comando atualiza os cartões, os dados estruturados, as versões dos arquivos e o mapa de imagens. Preços e rendimentos ficam disponíveis também sem JavaScript. Edite o texto da página fora dos blocos gerados em `index.html`.

Para preparar miniaturas de novas fotos, execute `npm install --no-save --package-lock=false sharp` e `node build.cjs --photos`. Sem uma miniatura, o cartão usa o original. A ampliação sempre usa o original.

Antes de publicar, confira `node build.cjs --check`. Inclua `index.html`, `sitemap.xml` e as fotos alteradas no mesmo commit. Se a URL do projeto mudar, atualize a constante `base` em `build.cjs` e gere os arquivos novamente.

## Prévia local

Execute `python -m http.server 4173` nesta pasta e abra `http://localhost:4173`.

O GitHub Pages serve os arquivos estáticos diretamente. As fontes são carregadas do Google Fonts, com fontes alternativas locais.
