// Quando as fotos chegarem, salve-as em photos/ e preencha image com o caminho.
// Valores null são exibidos como "Preço sob consulta".
window.PRODUCTS = [
  { id: 'torta-pistache', name: 'Torta de pistache', category: 'Tortas', price: 80, tone: 'pistachio', image: 'photos/torta-pistache-ilustrativa.webp', imagePosition: '50% 56%', source: { credit: 'Beyza · Pexels', url: 'https://www.pexels.com/photo/a-cheesecake-with-pistachios-candles-and-cup-of-coffee-on-the-table-17165028/' } },
  { id: 'torta-limao', name: 'Torta de limão', category: 'Tortas', price: 80, tone: 'lemon', image: 'photos/torta-limao-ilustrativa.webp', imagePosition: '50% 56%', source: { credit: 'Unaizat Abdulgamidova · Pexels', url: 'https://www.pexels.com/photo/lemon-meringue-pie-with-sliced-lemons-37174473/' } },
  { id: 'torta-maracuja', name: 'Torta de maracujá', category: 'Tortas', price: 80, tone: 'passion', image: 'photos/torta-maracuja-ilustrativa.webp', imagePosition: '50% 51%', source: { credit: 'Silvana Mool · Unsplash', url: 'https://unsplash.com/photos/a-delicious-passion-fruit-cake-is-beautifully-decorated-FSJQJ8pyChs' } },
  { id: 'torta-morango', name: 'Torta de morango', category: 'Tortas', price: 80, tone: 'berry', image: 'photos/torta-morango.jpg', imagePosition: '50% 50%' },
  { id: 'mousse-limao', name: 'Mousse de limão trufado', category: 'Mousses', price: 90, tone: 'lemon', image: 'photos/mousse-limao.webp', fit: 'contain' },
  { id: 'mousse-maracuja', name: 'Mousse de maracujá', category: 'Mousses', price: 80, tone: 'passion', image: 'photos/mousse-maracuja.webp', fit: 'contain' },
  { id: 'mousse-morango', name: 'Mousse de morango', category: 'Mousses', price: null, tone: 'berry', image: 'photos/mousse-morango.webp', fit: 'contain' },
  { id: 'mousse-chocolate', name: 'Mousse de chocolate meio amargo', category: 'Mousses', price: null, tone: 'chocolate', image: 'photos/mousse-chocolate.webp', fit: 'contain' },
  { id: 'pave-ninho', name: 'Pavê de Ninho com Nutella', category: 'Pavês', price: 110, tone: 'chocolate', image: 'photos/pave-ninho.webp' },
  { id: 'pave-chocotone', name: 'Pavê de chocotone', category: 'Pavês', price: 90, tone: 'passion', image: 'photos/pave-chocotone.webp', fit: 'contain' },
  { id: 'pudim', name: 'Pudim de leite condensado', detail: 'Pequeno', category: 'Outros doces', price: 30, tone: 'passion', image: 'photos/pudim-ilustrativa.webp', imagePosition: '50% 55%', source: { credit: 'Beatriz Haiana · Pexels', url: 'https://www.pexels.com/photo/brazilian-pudim-de-leite-on-rustic-wooden-table-34234278/' } },
  { id: 'guirlanda', name: 'Guirlanda de brownie', category: 'Outros doces', price: null, tone: 'chocolate', image: 'photos/guirlanda-brownie.jpg', imagePosition: '50% 75%' },
  { id: 'piscininha', name: 'Piscininha', category: 'Outros doces', price: null, tone: 'berry', image: 'photos/piscininha.jpg', imagePosition: '50% 65%' },
  { id: 'chocotone-ninho', name: 'Chocotone trufado de Ninho', category: 'Chocotones', price: null, tone: 'passion', image: 'photos/chocotone-ninho-ilustrativa.webp', imagePosition: '50% 64%', source: { credit: 'Alina Zahorulko · Pexels', url: 'https://www.pexels.com/nl-nl/foto/heerlijke-feestelijke-panettone-met-glazuur-en-noten-36910346/' } },
  { id: 'chocotone-ninho-morango', name: 'Chocotone trufado de Ninho com morango', category: 'Chocotones', price: null, tone: 'berry', image: 'photos/chocotone-ninho-morango-ilustrativa.webp', imagePosition: '50% 37%', source: { credit: 'Jacqueline Goncalves · Pexels', url: 'https://www.pexels.com/pt-br/foto/delicioso-panetone-italiano-com-decoracao-festiva-34771250/' } },
  { id: 'chocotone-dois-amores', name: 'Chocotone trufado dois amores', category: 'Chocotones', price: null, tone: 'chocolate', image: 'photos/chocotone-dois-amores-ilustrativa.webp', imagePosition: '50% 52%', source: { credit: 'Jonathan Borba · Pexels', url: 'https://www.pexels.com/photo/festive-chocolate-panettone-with-lights-28889841/' } },
  { id: 'chocotone-brigadeiro', name: 'Chocotone trufado de brigadeiro', category: 'Chocotones', price: null, tone: 'chocolate', image: 'photos/chocotone-brigadeiro.jpg', imagePosition: '50% 60%' },
  { id: 'chocotone-brigadeiro-morango', name: 'Chocotone trufado de brigadeiro com morango', category: 'Chocotones', price: null, tone: 'berry', image: 'photos/chocotone-brigadeiro-morango-ilustrativa.webp', imagePosition: '50% 60%', source: { credit: 'Tatiane Herder · Pexels', url: 'https://www.pexels.com/photo/panettone-with-melted-chocolate-10530452/' } },
  { id: 'bolo-pote-grande', name: 'Bolo no pote grande', category: 'Bolos no pote', price: 110, tone: 'passion', image: 'photos/bolo-no-pote-1.jpg', imagePosition: '50% 63%' },
  { id: 'bolo-pote-pequeno', name: 'Bolo no pote pequeno', category: 'Bolos no pote', price: 35, tone: 'berry', image: 'photos/bolo-pote-pequeno.jpg', imagePosition: '50% 58%' }
];

// Galeria compartilhada, sem atribuir as fotos a um tamanho específico.
window.CAKE_PHOTOS = [
  'photos/bolo-no-pote-1.jpg',
  'photos/bolo-no-pote-2.jpg',
  'photos/bolo-no-pote-3.jpg',
  'photos/bolo-no-pote-4.jpg',
  'photos/bolo-no-pote-5.jpg'
];
