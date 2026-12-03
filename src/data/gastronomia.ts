export type GastronomyCategory = 'pratos' | 'ambiente' | 'manha-drinks';

export interface GastronomyPhoto {
  id: string;
  src: string;
  alt: string;
  width: number;
  height: number;
  category: GastronomyCategory;
}

const webpModules = import.meta.glob<string>(
  '../assets/images/gastronomia/*.webp',
  { eager: true, import: 'default' },
);

function resolveGastroPhoto(file: string): string {
  return webpModules[`../assets/images/gastronomia/${file}`] ?? '';
}

export const GASTRONOMY_PHOTOS: GastronomyPhoto[] = [
  {
    id: 'gastro-08',
    src: resolveGastroPhoto('gastronomia-08.webp'),
    alt: 'Moqueca baiana de camarão fumegante servida na panela de barro tradicional no Restaurante Mãe Josefa',
    width: 1600,
    height: 1067,
    category: 'pratos',
  },
  {
    id: 'gastro-10',
    src: resolveGastroPhoto('gastronomia-10.webp'),
    alt: 'Drink tropical refrescante servido em bandeja de madeira com abacaxi, coco e frutas frescas da Bahia',
    width: 1600,
    height: 1067,
    category: 'manha-drinks',
  },
  {
    id: 'gastro-02',
    src: resolveGastroPhoto('gastronomia-02.webp'),
    alt: 'Salão aberto do Restaurante Mãe Josefa com mesas postas em linho branco, cadeiras de fibra natural e vista para a Mata Atlântica',
    width: 1920,
    height: 1280,
    category: 'ambiente',
  },
  {
    id: 'gastro-09',
    src: resolveGastroPhoto('gastronomia-09.webp'),
    alt: 'Moqueca baiana servida com acompanhamentos tradicionais e taça de vinho branco gelado à beira da piscina',
    width: 1600,
    height: 1067,
    category: 'pratos',
  },
  {
    id: 'gastro-04',
    src: resolveGastroPhoto('gastronomia-04.webp'),
    alt: 'Mesa farta de café da manhã no Restaurante Mãe Josefa com frutas tropicais frescas, queijos e flores da estação',
    width: 1600,
    height: 1067,
    category: 'manha-drinks',
  },
  {
    id: 'gastro-01',
    src: resolveGastroPhoto('gastronomia-01.webp'),
    alt: 'Varanda do Restaurante Mãe Josefa iluminada pela luz dourada do entardecer cercada por palmeiras',
    width: 1600,
    height: 1066,
    category: 'ambiente',
  },
  {
    id: 'gastro-06',
    src: resolveGastroPhoto('gastronomia-06.webp'),
    alt: 'Salada fresca de frutos do mar com camarões, polvo e folhas aromáticas servida em cerâmica artesanal',
    width: 1600,
    height: 1067,
    category: 'pratos',
  },
  {
    id: 'gastro-03',
    src: resolveGastroPhoto('gastronomia-03.webp'),
    alt: 'Fachada acolhedora do Restaurante Mãe Josefa iluminada ao anoitecer em meio aos coqueiros do Itacaré Eco Resort',
    width: 1600,
    height: 1066,
    category: 'ambiente',
  },
  {
    id: 'gastro-05',
    src: resolveGastroPhoto('gastronomia-05.webp'),
    alt: 'Tapioca preparada na hora na chapa quente para o café da manhã do Itacaré Eco Resort',
    width: 1600,
    height: 1067,
    category: 'manha-drinks',
  },
  {
    id: 'gastro-07',
    src: resolveGastroPhoto('gastronomia-07.webp'),
    alt: 'Iscas crocantes de peixe fresco com limão, chips de banana da terra e vinho branco servidos junto à piscina',
    width: 1600,
    height: 1067,
    category: 'pratos',
  },
];

export const GASTRONOMY_PAGE_DATA = {
  slug: 'gastronomia',
  navLabel: 'Gastronomia',
  metaTitle: 'Gastronomia e Restaurante Mãe Josefa | Itacaré Eco Resort, Bahia',
  metaDescription:
    'Saboreie a cozinha baiana do Restaurante Mãe Josefa no Itacaré Eco Resort: café da manhã farto, moquecas na panela de barro, frutos do mar frescos e drinks tropicais em Itacaré, Bahia.',
  heroTitleLine1: 'Sabores que',
  heroTitleLine2Start: 'contam ',
  heroTitleLine2Italic: 'histórias.',
  heroBody:
    'No Itacaré Eco Resort, cada refeição celebra a cozinha baiana com ingredientes frescos da região, receitas preparadas na hora e a brisa da Mata Atlântica à mesa.',
  heroCta: 'Conheça o restaurante',
  heroPhoto: GASTRONOMY_PHOTOS[2], // gastronomia-02 (terraço sob pergolado de madeira)
  restaurantLabel: 'Restaurante Mãe Josefa',
  restaurantTitleLine1: 'Uma cozinha',
  restaurantTitleLine2Start: 'com alma ',
  restaurantTitleLine2Italic: 'baiana.',
  restaurantBody1:
    'Do café da manhã farto com frutas da estação e tapiocas feitas na chapa às moquecas servidas fumegantes na panela de barro, o Restaurante Mãe Josefa transforma cada pausa em memória afetiva.',
  restaurantBody2:
    'Aberto para o café da manhã, almoço e jantar, une o tempero autêntico do sul da Bahia a um salão acolhedor, arejado e completamente integrado à natureza.',
  featuredDishPhoto: GASTRONOMY_PHOTOS[0], // gastronomia-08 (moqueca na panela de barro)
  featuredDrinkPhoto: GASTRONOMY_PHOTOS[1], // gastronomia-10 (drink tropical com frutas frescas)
  pillars: [
    { id: 'ingredientes', label: 'Ingredientes locais' },
    { id: 'culinaria', label: 'Culinária regional' },
    { id: 'natureza', label: 'Ambiente integrado à natureza' },
  ] as const,
  galleryLabel: 'Nossa gastronomia',
  galleryTitle: 'Descubra o sabor de Itacaré.',
  galleryLead:
    'Explore os pratos preparados na panela de barro, os aromas do café da manhã e o clima acolhedor do Restaurante Mãe Josefa em cada detalhe.',
  closingTitle: 'A mesa está posta para a sua próxima viagem.',
  closingBody:
    'Garanta sua hospedagem no Itacaré Eco Resort e viva dias completos entre a Praia de São José e a cozinha afetiva do Restaurante Mãe Josefa.',
} as const;
