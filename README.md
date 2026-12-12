# Catálogo de Natal — Panificadora Pequeno Príncipe

Catálogo responsivo com 22 opções entre tortas, mousses, pavês, chocotones e panetones trufados, bolos no pote e outros doces, com filtros por categoria e uma seleção de produtos salva no navegador. Não processa pagamentos nem confirma encomendas.

## Publicação

Site estático publicado no GitHub Pages a partir da raiz da branch `main`.

## Atualizar produtos e fotos

Edite `products.js` para alterar nomes e preços. O valor `null` é exibido como “Preço sob consulta”.

Para adicionar uma foto, salve o arquivo em `photos/` e preencha o campo `image` do produto com o caminho relativo, por exemplo `photos/torta-pistache.jpg`.

## Prévia local

Execute `python -m http.server 4173` nesta pasta e abra `http://localhost:4173`.

HTML, CSS e JavaScript puros, sem etapa de compilação. As fontes são carregadas do Google Fonts, com fontes alternativas locais.
