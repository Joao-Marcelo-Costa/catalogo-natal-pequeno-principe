// Depois de alterar o catálogo, execute node build.cjs para atualizar o HTML e o mapa do site.
// Valores null são exibidos como "Preço sob consulta".
window.PRODUCTS = [
  { id: 'torta-pistache', name: 'Torta de pistache com morango', category: 'Tortas', price: 80, tone: 'pistachio', image: 'photos/torta-pistache.jpg', imagePosition: '50% 74%' },
  { id: 'torta-limao', name: 'Torta de limão', category: 'Tortas', price: 80, tone: 'lemon', image: 'photos/torta-limao.webp', fit: 'contain' },
  { id: 'torta-maracuja', name: 'Torta de maracujá', category: 'Tortas', price: 80, tone: 'passion', image: 'photos/torta-maracuja.jpg', imagePosition: '50% 55%', source: { credit: 'ConfeitAmor', url: 'https://confeitamor.com.br/doce/torta-de-maracuja' } },
  { id: 'torta-morango', name: 'Torta de morango', category: 'Tortas', price: 80, tone: 'berry', image: 'photos/torta-morango.jpg', imagePosition: '50% 50%' },
  { id: 'mousse-limao', name: 'Mousse de limão', category: 'Mousses', servings: '12 a 15', price: 80, tone: 'lemon', image: 'photos/mousse-limao.webp', fit: 'contain' },
  { id: 'mousse-maracuja', name: 'Mousse de maracujá', category: 'Mousses', servings: '12 a 15', price: 80, tone: 'passion', image: 'photos/mousse-maracuja.webp', fit: 'contain' },
  { id: 'mousse-morango', name: 'Mousse de morango', category: 'Mousses', servings: '12 a 15', price: 80, tone: 'berry', image: 'photos/mousse-morango.webp', fit: 'contain' },
  { id: 'mousse-chocolate', name: 'Mousse de chocolate meio amargo', category: 'Mousses', servings: '12 a 15', price: 80, tone: 'chocolate', image: 'photos/mousse-chocolate.webp', fit: 'contain' },
  { id: 'pave-ninho', name: 'Pavê de Ninho com Nutella', category: 'Pavês', servings: '12 a 15', price: 110, tone: 'chocolate', image: 'photos/pave-ninho.webp' },
  { id: 'pave-chocotone', name: 'Pavê de chocotone', category: 'Pavês', servings: '12 a 15', price: 90, tone: 'passion', image: 'photos/pave-chocotone-403f15f6.webp', imagePosition: '50% 40%' },
  { id: 'pudim', name: 'Pudim de leite condensado', detail: 'Pequeno', category: 'Outros doces', servings: '5 a 7', price: 30, tone: 'passion', image: 'photos/pudim.jpg', imagePosition: '50% 44%' },
  { id: 'guirlanda', name: 'Guirlanda de brownie', category: 'Outros doces', servings: '15 a 18', price: 95, tone: 'chocolate', image: 'photos/guirlanda-brownie.jpg', imagePosition: '50% 75%' },
  { id: 'piscininha', name: 'Piscininha', category: 'Outros doces', price: 35, tone: 'berry', image: 'photos/piscininha.jpg', imagePosition: '50% 65%' },
  { id: 'chocotone-ninho-morango', name: 'Chocotone trufado de Ninho com morango', category: 'Chocotones', price: 85, tone: 'berry', image: 'photos/chocotone-ninho-morango.jpg', imagePosition: '50% 20%' },
  { id: 'chocotone-dois-amores', name: 'Chocotone trufado dois amores', category: 'Chocotones', price: 85, tone: 'chocolate', image: 'photos/chocotone-dois-amores-ilustrativa.webp', imagePosition: '50% 52%', source: { credit: 'Jonathan Borba · Pexels', url: 'https://www.pexels.com/photo/festive-chocolate-panettone-with-lights-28889841/' } },
  { id: 'chocotone-brigadeiro', name: 'Chocotone trufado de brigadeiro', category: 'Chocotones', price: 85, tone: 'chocolate', image: 'photos/chocotone-trufado-brigadeiro.jpg', imagePosition: '50% 18%' },
  { id: 'chocotone-brigadeiro-morango', name: 'Chocotone trufado de brigadeiro com morango', category: 'Chocotones', price: 85, tone: 'berry', image: 'photos/chocotone-brigadeiro-morango-ilustrativa.webp', imagePosition: '50% 60%', source: { credit: 'Tatiane Herder · Pexels', url: 'https://www.pexels.com/photo/panettone-with-melted-chocolate-10530452/' } },
  { id: 'chocotone-ouro-branco', name: 'Chocotone trufado de Ouro Branco', category: 'Chocotones', price: 85, tone: 'chocolate', image: 'photos/chocotone-ouro-branco.jpg', imagePosition: '50% 18%' },
  { id: 'panetone-prestigio', name: 'Chocotone trufado de Prestígio', category: 'Chocotones', price: 85, tone: 'chocolate', image: 'photos/panetone-prestigio.webp', imagePosition: '50% 34%' },
  { id: 'bolo-pote-grande', name: 'Bolo no pote grande', category: 'Bolos no pote', servings: '12 a 15', price: 110, tone: 'passion', image: 'photos/bolo-no-pote-1.jpg', imagePosition: '50% 63%',
    additionalImages: [
      'photos/bolo-no-pote-2.jpg',
      'photos/bolo-no-pote-3.jpg',
      'photos/bolo-no-pote-4.jpg',
      'photos/bolo-no-pote-5.jpg'
    ]
  },
  { id: 'bolo-pote-pequeno', name: 'Bolo no pote pequeno', category: 'Bolos no pote', servings: '4 a 5', price: 35, tone: 'berry', image: 'photos/bolo-pote-pequeno.jpg', imagePosition: '50% 58%' }
];
