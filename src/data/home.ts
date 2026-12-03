export interface NavItem {
  label: string;
  to: string;
}

export interface SuitePhotoMeta {
  id: string;
  key:
    | 'deluxe-capa'
    | 'deluxe-varanda'
    | 'deluxe-estar'
    | 'deluxe-banheiro'
    | 'deluxe-closet'
    | 'master-capa'
    | 'master-mar'
    | 'master-varanda'
    | 'master-quarto'
    | 'master-suite';
  caption: string;
  alt: string;
  orientation: 'landscape' | 'portrait';
}

export interface AccommodationItem {
  id: 'suite-deluxe' | 'suite-master';
  index: string;
  name: string;
  area: string;
  badgeText: string;
  locationNote: string;
  viewNote: string;
  description: string;
  photos: SuitePhotoMeta[];
}

export interface ExperienceItem {
  id: string;
  title: string;
  subtitle: string;
  alt: string;
  imageKey: 'praia' | 'cachoeira' | 'surf' | 'barco';
}

export type InternalPageSlug =
  | 'o-resort'
  | 'acomodacoes'
  | 'experiencias'
  | 'gastronomia';

export interface InternalPageData {
  slug: InternalPageSlug;
  navLabel: string;
  eyebrow: string;
  title: string;
  lead: string;
  description: string;
  highlights: {
    title: string;
    detail: string;
  }[];
  relatedSlugs: InternalPageSlug[];
  metaTitle: string;
  metaDescription: string;
}

const RAW_SITE_URL =
  import.meta.env.VITE_SITE_URL || 'https://www.itacareecoresort.com.br';

export const SITE_URL = RAW_SITE_URL.startsWith('http://')
  ? `https://${RAW_SITE_URL.slice('http://'.length)}`
  : RAW_SITE_URL;

export const OG_IMAGE_PATH = '/og-itacare-eco-resort.jpg';
export const OG_IMAGE_ALT =
  'Itacaré Eco Resort na Praia de São José, Bahia — deck cercado pela Mata Atlântica com vista para o mar';

export const OMNIBEES_URL =
  import.meta.env.VITE_OMNIBEES_URL ||
  'https://book.omnibees.com/hotelresults?q=8187&lang=pt-BR&version=3&CheckIn=&CheckOut=&NRooms=1&ad=2&ch=0&ag=&Code=';

export const GOOGLE_MAPS_URL = 'https://maps.app.goo.gl/MZwgbgAkbRPr4pjr9';

export const CONTACT_INFO = {
  address:
    'Rodovia BA-001, Km 64 Condomínio Villa de São José, Itacaré - BA, 45530-000',
  mapsUrl: GOOGLE_MAPS_URL,
  emails: [
    'reservas@itacareecoresort.com.br',
    'recepcao@itacareecoresort.com.br',
  ],
  phones: [
    {
      display: '+55 (73) 3251-3133',
      telHref: 'tel:+557332513133',
      type: 'WhatsApp',
      whatsappHref: 'https://wa.me/557332513133',
    },
    {
      display: '+55 (73) 3251-3366',
      telHref: 'tel:+557332513366',
      type: 'WhatsApp',
      whatsappHref: 'https://wa.me/557332513366',
    },
    {
      display: '+55 (73) 3251-3493',
      telHref: 'tel:+557332513493',
      type: 'Telefone',
      whatsappHref: null,
    },
  ],
} as const;

export const NAV_ITEMS: NavItem[] = [
  { label: 'O Resort', to: '/o-resort' },
  { label: 'Acomodações', to: '/acomodacoes' },
  { label: 'Experiências', to: '/experiencias' },
  { label: 'Gastronomia', to: '/gastronomia' },
];

export const FOOTER_NAV_ITEMS: NavItem[] = [
  { label: 'Início', to: '/' },
  ...NAV_ITEMS,
  { label: 'Dúvidas frequentes', to: '/duvidas-frequentes' },
];

export const SOCIAL_LINKS = [
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/itacareecoresort/',
    ariaLabel: 'Instagram do Itacaré Eco Resort',
  },
  {
    name: 'Facebook',
    href: 'https://www.facebook.com/itacareecoresort/',
    ariaLabel: 'Facebook do Itacaré Eco Resort',
  },
] as const;

export const HOME_CONTENT = {
  seo: {
    title: 'Itacaré Eco Resort | Resort na Praia de São José, Bahia',
    description:
      'Descubra o Itacaré Eco Resort na Praia de São José, sul da Bahia. Suítes cercadas pela Mata Atlântica, praias preservadas e gastronomia baiana autoral.',
  },
  hero: {
    title: 'Onde a natureza encontra o seu tempo.',
    subtitle:
      'Entre o verde vivo da Mata Atlântica e a brisa mansa do mar da Bahia, um refúgio criado para desacelerar os sentidos.',
    ctaLabel: 'Conheça o resort',
    ctaTo: '/o-resort',
    imageAlt:
      'Deck de madeira com rede ao pôr do sol cercado por coqueiros e vista para a enseada em Itacaré, Bahia',
  },
  nossaHistoria: {
    sectionIndex: '01',
    eyebrow: 'NOSSA HISTÓRIA',
    title: 'Um refúgio nascido no ritmo da natureza.',
    body: 'Em meio à Mata Atlântica preservada de Itacaré, o Itacaré Eco Resort guarda a hospitalidade baiana em sua forma mais genuína: dias sem pressa, arquitetura acolhedora e o mar sempre por perto.',
    ctaLabel: 'Conheça nossa história',
    ctaTo: '/o-resort',
    imageAlt:
      'Varanda iluminada ao entardecer do Itacaré Eco Resort cercada por jardins tropicais, palmeiras e arquitetura acolhedora em madeira',
  },
  acomodacoes: {
    sectionIndex: '03',
    eyebrow: 'ACOMODAÇÕES',
    titleLine1: 'Seu refúgio',
    titleLine2: 'particular.',
    body: 'Desperte com o som dos pássaros e a brisa do mar em suítes criadas para acolher cada momento do seu descanso.',
    ctaLabel: 'Conheça nossas acomodações',
    ctaTo: '/acomodacoes',
    detailCtaLabel: 'Saiba mais',
    reserveLabel: 'Reservar esta suíte',
    items: [
      {
        id: 'suite-deluxe',
        index: '01',
        name: 'Suíte Deluxe',
        area: '36 m²',
        badgeText: 'Ideal para famílias',
        locationNote: 'Próxima às áreas principais do resort',
        viewNote: 'Varanda com vista para jardins e manguezal',
        description:
          'Ideal para famílias que viajam com crianças, esta suíte combina conforto e praticidade em uma localização privilegiada, próxima às principais áreas do resort. Com 36 m², os apartamentos contam com varanda e uma agradável vista para os jardins e o manguezal, proporcionando momentos de tranquilidade em meio à natureza.',
        photos: [
          {
            id: 'deluxe-capa',
            key: 'deluxe-capa',
            caption: 'Quarto amplo e acolhedor',
            alt: 'Suíte Deluxe do Itacaré Eco Resort com cama confortável, detalhes artesanais baianos e iluminação aconchegante',
            orientation: 'landscape',
          },
          {
            id: 'deluxe-varanda',
            key: 'deluxe-varanda',
            caption: 'Varanda privativa com rede entre palmeiras',
            alt: 'Varanda da Suíte Deluxe com rede branca artesanal cercada por palmeiras tropicais e vegetação nativa',
            orientation: 'landscape',
          },
          {
            id: 'deluxe-estar',
            key: 'deluxe-estar',
            caption: 'Recanto de estar integrado à varanda',
            alt: 'Área de estar da Suíte Deluxe com sofá chaise, cadeiras de fibra natural, flores tropicais e vista para o verde',
            orientation: 'landscape',
          },
          {
            id: 'deluxe-banheiro',
            key: 'deluxe-banheiro',
            caption: 'Bancada em mármore e amenities artesanais',
            alt: 'Banheiro da Suíte Deluxe com bancada em mármore claro, bandejas de fibra trançada e flores helicônias',
            orientation: 'portrait',
          },
          {
            id: 'deluxe-closet',
            key: 'deluxe-closet',
            caption: 'Closet ripado em madeira e enxoval de algodão',
            alt: 'Closet aberto em madeira ripada da Suíte Deluxe com roupões e toalhas de algodão branco',
            orientation: 'portrait',
          },
        ],
      },
      {
        id: 'suite-master',
        index: '02',
        name: 'Suíte Master',
        area: '45 m²',
        badgeText: '50 m da área central',
        locationNote: 'A 50 metros da área central do resort',
        viewNote: 'Vista parcial para o mar e a Mata Atlântica',
        description:
          'Com 45 m² cuidadosamente distribuídos, esta suíte proporciona uma experiência de hospedagem diferenciada. Sua localização privilegiada, a apenas 50 metros da área central do resort, combina conveniência e privacidade, enquanto a vista parcial para o mar e a Mata Atlântica revela um cenário singular, onde o conforto encontra a natureza.',
        photos: [
          {
            id: 'master-capa',
            key: 'master-capa',
            caption: 'Amplitude com abertura para o mar e coqueiral',
            alt: 'Suíte Master do Itacaré Eco Resort com cama principal, recanto de descanso e varanda aberta para o mar e coqueiros',
            orientation: 'landscape',
          },
          {
            id: 'master-mar',
            key: 'master-mar',
            caption: 'Varanda com rede e vista para o oceano',
            alt: 'Vista da varanda da Suíte Master com rede branca emoldurando o mar azul-turquesa e coqueiros em Itacaré',
            orientation: 'landscape',
          },
          {
            id: 'master-varanda',
            key: 'master-varanda',
            caption: 'Encontro da Mata Atlântica com o mar',
            alt: 'Vista panorâmica da varanda de madeira da Suíte Master sobre o coqueiral da Mata Atlântica com o mar ao fundo',
            orientation: 'landscape',
          },
          {
            id: 'master-quarto',
            key: 'master-quarto',
            caption: 'Conforto silencioso e luz natural',
            alt: 'Interior da Suíte Master com cama ampla, mobiliário em madeira nobre e acesso direto à varanda ensolarada',
            orientation: 'landscape',
          },
          {
            id: 'master-suite',
            key: 'master-suite',
            caption: 'Detalhes acolhedores em madeira e fibras naturais',
            alt: 'Ambiente principal da Suíte Master com luminárias artesanais, cabeceira de madeira e enxoval impecável',
            orientation: 'landscape',
          },
        ],
      },
    ] satisfies AccommodationItem[],
  },
  experiencias: {
    eyebrow: 'EXPERIÊNCIAS',
    title: 'Muito além da hospedagem.',
    body: 'Da calmaria das enseadas preservadas ao frescor das cachoeiras, cada dia em Itacaré convida a novas descobertas.',
    ctaLabel: 'Viver Itacaré',
    ctaTo: '/experiencias',
    cards: [
      {
        id: 'praias-privativas',
        title: 'Praias Privativas',
        subtitle: 'Praia de São José e enseadas preservadas',
        alt: 'Praia deserta cercada por coqueiros e mar calmo em Itacaré, Bahia',
        imageKey: 'praia',
      },
      {
        id: 'cachoeiras',
        title: 'Cachoeiras',
        subtitle: 'Trilhas e banhos na Mata Atlântica',
        alt: 'Cachoeira de águas cristalinas em meio à Mata Atlântica preservada',
        imageKey: 'cachoeira',
      },
      {
        id: 'surf',
        title: 'Surf',
        subtitle: 'Ondas consistentes ao pôr do sol baiano',
        alt: 'Silhueta de surfista caminhando na beira do mar ao pôr do sol em Itacaré',
        imageKey: 'surf',
      },
      {
        id: 'passeios-barco',
        title: 'Passeios de Barco',
        subtitle: 'Navegação tranquila pelo Rio de Contas',
        alt: 'Barco tradicional de madeira navegando por rio cercado de manguezal e mata nativa',
        imageKey: 'barco',
      },
    ] satisfies ExperienceItem[],
  },
  gastronomia: {
    eyebrow: 'GASTRONOMIA',
    title: 'Sabores da Bahia com ingredientes locais.',
    body: 'Pescados frescos do dia, temperos aromáticos e receitas afetivas servidos sob a brisa tranquila da floresta.',
    ctaLabel: 'Conheça nosso restaurante',
    ctaTo: '/gastronomia',
    imageAlt:
      'Prato de camarões frescos com ervas aromáticas servido em cerâmica artesanal sob iluminação acolhedora',
  },
  footer: {
    location: 'Itacaré - Bahia | Praia de São José',
  },
} as const;

export const LOCATION_CONTENT = {
  sectionIndex: '02',
  eyebrow: 'LOCALIZAÇÃO',
  titleLines: ['Itacaré, Bahia.', 'Um paraíso', 'ao seu alcance.'],
  body: 'Entre o abraço da Mata Atlântica e as águas claras da Praia de São José, nosso resort guarda a serenidade de uma enseada preservada, a poucos minutos da energia encantadora da vila de Itacaré.',
  ctaLabel: 'Como chegar',
  mapUrl: GOOGLE_MAPS_URL,
  imageAlt:
    'Vista aérea da Praia de São José e do Itacaré Eco Resort cercado por coqueiros, Mata Atlântica preservada e mar azul-esverdeado em Itacaré, Bahia',
} as const;

export interface FaqItem {
  id: string;
  question: string;
  paragraphs?: readonly string[];
  list?: readonly string[];
}

export const FAQ_PAGE_DATA = {
  slug: 'duvidas-frequentes',
  navLabel: 'Dúvidas frequentes',
  eyebrow: 'FAQ · ORIENTAÇÕES',
  titleLine1: 'Dúvidas frequentes',
  titleLine2: 'estamos aqui para você',
  lead: 'Tudo o que você precisa saber sobre horários, reservas, políticas, localização e estrutura do Itacaré Eco Resort.',
  quote:
    '«Acreditamos que sua viagem deve começar leve, muito antes do primeiro passo na areia.»',
  imageAlt:
    'Vista aérea do Itacaré Eco Resort cercado por coqueiros, jardins tropicais, piscina azul e Mata Atlântica preservada em Itacaré, Bahia',
  closingBannerTitle: 'Seu refúgio na Praia de São José',
  closingBannerItalic: 'espera por você.',
  metaTitle: 'Dúvidas Frequentes (FAQ) | Itacaré Eco Resort, Bahia',
  metaDescription:
    'Consulte horários de check-in e check-out, tarifas, política de cancelamento, localização, estrutura, restaurante Mãe Josefa e serviço de praia no Itacaré Eco Resort.',
  items: [
    {
      id: 'checkin-checkout',
      question: 'Qual é o horário de check-in e check-out?',
      paragraphs: [
        'O check-in começa a partir das 14h e o check-out é realizado até as 12h.',
      ],
    },
    {
      id: 'cobranca-tarifas',
      question: 'Como são cobradas as tarifas?',
      paragraphs: [
        'Trabalhamos com tarifas flutuantes conforme a sazonalidade e datas específicas — por isso, os valores das diárias podem sofrer alterações.',
        'Para consultar o valor atualizado do seu período, faça uma cotação diretamente pelos nossos canais oficiais de atendimento ou pelo botão Reservar.',
      ],
    },
    {
      id: 'desistencia-apos-entrada',
      question: 'Posso desistir depois da entrada?',
      paragraphs: [
        'Sim. No entanto, a desistência da estada na chegada ou após o check-in, bem como a saída antecipada por qualquer motivo, não dá direito a restituição, reembolso em dinheiro ou crédito em novas diárias — acarretando a perda total da quantia paga pelo pacote ou diária.',
      ],
    },
    {
      id: 'politica-cancelamento',
      question: 'Qual é a política de cancelamento?',
      list: [
        'Cancelamento com mais de 30 dias de antecedência do check-in: estorno de 100% do valor pago, sem qualquer multa ou cobrança extra.',
        'Cancelamento com até 30 dias de antecedência do check-in: multa de 30% (estorno de 70% do valor pago) ou opção de crédito de 90% do valor pago para uso em outra data dentro de 12 meses.',
        'Cancelamento com até 14 dias de antecedência do check-in: multa de 50% (estorno de 50% do valor pago) ou opção de crédito de 90% do valor pago para uso em outra data dentro de 12 meses.',
        'Cancelamento com menos de 7 dias de antecedência do check-in: multa de 100% do valor pago, com concessão de crédito de 50% do total da estadia, válido por 6 meses.',
        'No-Show: reservas que não comparecerem em até 24h após a data do check-in são consideradas No-Show, com multa de 100%, sem estorno ou crédito.',
        'Saída antecipada: em caso de saída antes do término das diárias contratadas, não há devolução do valor pago antecipadamente.',
        'Uso do crédito: como nosso tarifário muda sazonalmente e em feriados, o crédito corresponde ao valor pago — e não necessariamente ao mesmo número de diárias.',
        'Emissão do voucher: o voucher de crédito para futuras viagens é emitido somente após o recebimento da última parcela do cartão de crédito.',
      ],
    },
    {
      id: 'localizacao',
      question: 'Onde fica localizado?',
      paragraphs: [
        'Estamos localizados no Condomínio Villas de São José, na Reserva da Serra Grande, em Itacaré – BA.',
        'Endereço: Rodovia BA-001, Km 64, Condomínio Villas de São José, Itacaré – BA, CEP 45530-000.',
      ],
    },
    {
      id: 'tarifa-crianca',
      question: 'Qual é a tarifa para crianças?',
      paragraphs: [
        'Oferecemos gratuidade para crianças de até 10 anos, limitado a duas crianças hospedadas no quarto dos pais.',
        'A partir dos 10 anos, a tarifa é cobrada como adulta.',
      ],
    },
    {
      id: 'politica-pets',
      question: 'Posso levar meu pet?',
      paragraphs: [
        'Infelizmente não aceitamos pets, pois estamos inseridos dentro de uma reserva ambiental preservada.',
      ],
    },
    {
      id: 'estrutura-resort',
      question: 'Qual é a estrutura do local?',
      paragraphs: [
        'Nosso resort foi preparado para oferecer o melhor em conforto, bem-estar e lazer em meio à Mata Atlântica.',
        'Contamos com piscina de água natural, salão de jogos, espaço de massagem, sauna, playground, copa baby, brinquedoteca, deck para saída de caiaque e stand up paddle, bar com drinks especiais e diversas áreas de convivência.',
      ],
    },
    {
      id: 'restaurante-local',
      question: 'Tem restaurante no local?',
      paragraphs: [
        'Sim. Todos os dias você aproveita um café da manhã completo e diversificado.',
        'Para o almoço e o jantar, o Restaurante Mãe Josefa serve pratos tradicionais da culinária local preparados com ingredientes frescos e sazonais.',
      ],
    },
    {
      id: 'servico-praia',
      question: 'Tem serviço de praia?',
      paragraphs: [
        'Sim. Localizado a apenas 100 metros da Praia de São José, o Itacaré Eco Resort oferece serviço exclusivo de praia para tornar seus dias à beira-mar ainda mais leves.',
        'No charmoso Oxente Bar — nossa barraca artesanal na areia — você encontra água mineral, refrigerantes, cervejas geladas e drinks refrescantes, além de cadeiras, espreguiçadeiras e mesas com ombrelones.',
        'Nossos garçons de praia atendem diariamente na areia, acolhendo tanto os hóspedes do resort quanto visitantes que passeiam pela praia.',
      ],
    },
  ] satisfies FaqItem[],
} as const;

export interface SuiteGalleryEntry {
  id: string;
  key: SuitePhotoMeta['key'];
  suiteId: AccommodationItem['id'];
  suiteName: string;
  area: string;
  caption: string;
  alt: string;
  space: 'varandas' | 'interiores';
  bentoSpan: 'hero' | 'tall' | 'wide' | 'standard';
}

export const ACCOMMODATIONS_PAGE_DATA = {
  slug: 'acomodacoes',
  navLabel: 'Acomodações',
  heroTitle: 'Suítes abraçadas pela mata e pela brisa do mar.',
  heroSubtitle:
    'Varandas com rede, luz filtrada pelas palmeiras e o silêncio preservado da Praia de São José.',
  metaTitle: 'Suítes Deluxe e Master em Itacaré | Itacaré Eco Resort',
  metaDescription:
    'Explore a Suíte Deluxe (36 m²) e a Suíte Master (45 m²) do Itacaré Eco Resort em Itacaré, Bahia. Galeria fotográfica interativa, varandas com rede e reservas diretas.',
  compareTitle: 'Escolha o espaço ideal para o ritmo da sua viagem',
  compareLead:
    'Duas categorias pensadas para diferentes momentos, com o mesmo cuidado artesanal, privacidade e contato próximo com a Mata Atlântica.',
  comparisonRows: [
    {
      label: 'Metragem privativa',
      deluxe: '36 m² integrados à varanda',
      master: '45 m² com amplitude superior',
    },
    {
      label: 'Localização no resort',
      deluxe: 'Próxima às principais áreas de lazer e convivência',
      master: 'A 50 metros da área central, unindo privacidade e conveniência',
    },
    {
      label: 'Vista da varanda',
      deluxe: 'Jardins tropicais e manguezal preservado',
      master: 'Vista parcial para o mar e a Mata Atlântica',
    },
    {
      label: 'Perfil ideal',
      deluxe: 'Famílias com crianças que buscam praticidade',
      master: 'Casais e viajantes em busca de horizonte e espaço',
    },
    {
      label: 'Política para crianças',
      deluxe: 'Gratuidade para até 2 crianças de até 10 anos no quarto dos pais',
      master: 'Gratuidade para até 2 crianças de até 10 anos no quarto dos pais',
    },
  ],
  galleryTitle: 'Cada ambiente revelado em detalhes',
  galleryLead:
    'Navegue livremente pelos quartos, varandas com rede e acabamentos naturais das nossas suítes. Alterne filtros, mude a visualização ou abra em tela cheia.',
  galleryEntries: [
    {
      id: 'gal-master-mar',
      key: 'master-mar',
      suiteId: 'suite-master',
      suiteName: 'Suíte Master',
      area: '45 m²',
      caption: 'Varanda com rede emoldurando o mar de Itacaré',
      alt: 'Vista da varanda da Suíte Master com rede branca emoldurando o mar azul-turquesa e coqueiros em Itacaré',
      space: 'varandas',
      bentoSpan: 'hero',
    },
    {
      id: 'gal-deluxe-banheiro',
      key: 'deluxe-banheiro',
      suiteId: 'suite-deluxe',
      suiteName: 'Suíte Deluxe',
      area: '36 m²',
      caption: 'Bancada em mármore claro e detalhes artesanais',
      alt: 'Banheiro da Suíte Deluxe com bancada em mármore claro, bandejas de fibra trançada e flores helicônias',
      space: 'interiores',
      bentoSpan: 'tall',
    },
    {
      id: 'gal-deluxe-capa',
      key: 'deluxe-capa',
      suiteId: 'suite-deluxe',
      suiteName: 'Suíte Deluxe',
      area: '36 m²',
      caption: 'Quarto acolhedor com iluminação suave e fibras naturais',
      alt: 'Suíte Deluxe do Itacaré Eco Resort com cama confortável, detalhes artesanais baianos e iluminação aconchegante',
      space: 'interiores',
      bentoSpan: 'standard',
    },
    {
      id: 'gal-master-varanda',
      key: 'master-varanda',
      suiteId: 'suite-master',
      suiteName: 'Suíte Master',
      area: '45 m²',
      caption: 'Encontro da Mata Atlântica com o oceano ao fundo',
      alt: 'Vista panorâmica da varanda de madeira da Suíte Master sobre o coqueiral da Mata Atlântica com o mar ao fundo',
      space: 'varandas',
      bentoSpan: 'standard',
    },
    {
      id: 'gal-deluxe-estar',
      key: 'deluxe-estar',
      suiteId: 'suite-deluxe',
      suiteName: 'Suíte Deluxe',
      area: '36 m²',
      caption: 'Recanto de estar integrado ao verde dos jardins',
      alt: 'Área de estar da Suíte Deluxe com sofá chaise, cadeiras de fibra natural, flores tropicais e vista para o verde',
      space: 'varandas',
      bentoSpan: 'standard',
    },
    {
      id: 'gal-deluxe-closet',
      key: 'deluxe-closet',
      suiteId: 'suite-deluxe',
      suiteName: 'Suíte Deluxe',
      area: '36 m²',
      caption: 'Closet em madeira ripada e enxoval de algodão',
      alt: 'Closet aberto em madeira ripada da Suíte Deluxe com roupões e toalhas de algodão branco',
      space: 'interiores',
      bentoSpan: 'tall',
    },
    {
      id: 'gal-deluxe-varanda',
      key: 'deluxe-varanda',
      suiteId: 'suite-deluxe',
      suiteName: 'Suíte Deluxe',
      area: '36 m²',
      caption: 'Varanda privativa com rede entre palmeiras tropicais',
      alt: 'Varanda da Suíte Deluxe com rede branca artesanal cercada por palmeiras tropicais e vegetação nativa',
      space: 'varandas',
      bentoSpan: 'wide',
    },
    {
      id: 'gal-master-capa',
      key: 'master-capa',
      suiteId: 'suite-master',
      suiteName: 'Suíte Master',
      area: '45 m²',
      caption: 'Amplitude com abertura direta para o coqueiral e o mar',
      alt: 'Suíte Master do Itacaré Eco Resort com cama principal, recanto de descanso e varanda aberta para o mar e coqueiros',
      space: 'interiores',
      bentoSpan: 'standard',
    },
    {
      id: 'gal-master-quarto',
      key: 'master-quarto',
      suiteId: 'suite-master',
      suiteName: 'Suíte Master',
      area: '45 m²',
      caption: 'Conforto silencioso e luz natural durante todo o dia',
      alt: 'Interior da Suíte Master com cama ampla, mobiliário em madeira nobre e acesso direto à varanda ensolarada',
      space: 'interiores',
      bentoSpan: 'standard',
    },
    {
      id: 'gal-master-suite',
      key: 'master-suite',
      suiteId: 'suite-master',
      suiteName: 'Suíte Master',
      area: '45 m²',
      caption: 'Mobiliário em madeira nobre e luminárias artesanais',
      alt: 'Ambiente principal da Suíte Master com luminárias artesanais, cabeceira de madeira e enxoval impecável',
      space: 'interiores',
      bentoSpan: 'standard',
    },
  ] satisfies SuiteGalleryEntry[],
  closingTitle: 'Reserve seus dias entre a floresta e o mar.',
  closingBody:
    'Consulte disponibilidade em tempo real e garanta sua estadia diretamente em nossa central oficial de reservas.',
  relatedLinks: [
    { label: 'O Resort', to: '/o-resort', note: 'Arquitetura e reserva privativa' },
    { label: 'Experiências', to: '/experiencias', note: 'Praias, trilhas e surf' },
    { label: 'Gastronomia', to: '/gastronomia', note: 'Restaurante Mãe Josefa' },
    { label: 'Dúvidas frequentes', to: '/duvidas-frequentes', note: 'Horários e políticas' },
  ],
} as const;

export const INTERNAL_PAGES: Record<InternalPageSlug, InternalPageData> = {
  'o-resort': {
    slug: 'o-resort',
    navLabel: 'O Resort',
    eyebrow: 'O RESORT',
    title: 'Preservação e hospitalidade baiana em harmonia.',
    lead: 'Nascido em uma reserva particular de Mata Atlântica junto à Praia de São José, o Itacaré Eco Resort preserva o ritmo contemplativo do sul da Bahia.',
    description:
      'Entre trilhas ecológicas, arquitetura integrada à paisagem e hospitalidade genuinamente baiana, cada espaço foi pensado para desacelerar os sentidos sem abrir mão do conforto.',
    highlights: [
      {
        title: 'Reserva Natural Privativa',
        detail: 'Hectares de Mata Atlântica preservada conectados à Praia de São José.',
      },
      {
        title: 'Arquitetura Acolhedora',
        detail: 'Espaços amplos em madeira, fibras naturais e luz filtrada pelas árvores.',
      },
      {
        title: 'Bem-Estar & Contemplação',
        detail: 'Piscina integrada ao verde, spa ao ar livre e serviços sob medida.',
      },
    ],
    relatedSlugs: ['acomodacoes', 'experiencias', 'gastronomia'],
    metaTitle: 'O Resort na Praia de São José | Itacaré Eco Resort, Bahia',
    metaDescription:
      'Conheça a história, a arquitetura integrada à Mata Atlântica e a reserva privativa do Itacaré Eco Resort na Praia de São José, sul da Bahia.',
  },
  acomodacoes: {
    slug: 'acomodacoes',
    navLabel: 'Acomodações',
    eyebrow: 'ACOMODAÇÕES',
    title: 'Suítes abraçadas pela floresta e pela brisa do mar.',
    lead: 'Varandas generosas com rede, enxovais de algodão natural e o som constante das folhas e das ondas.',
    description:
      'Projetadas para oferecer privacidade absoluta, nossas acomodações unem elegância descomplicada e luz natural em todos os ambientes.',
    highlights: [
      {
        title: 'Suíte Deluxe · 36 m²',
        detail: 'Ideal para famílias, próxima às principais áreas do resort, com varanda e vista para os jardins e o manguezal.',
      },
      {
        title: 'Suíte Master · 45 m²',
        detail: 'A 50 metros da área central do resort, unindo privacidade e vista parcial para o mar e a Mata Atlântica.',
      },
      {
        title: 'Conforto Silencioso',
        detail: 'Varandas com rede artesanal, enxovais de algodão natural e imersão serena na natureza baiana.',
      },
    ],
    relatedSlugs: ['o-resort', 'experiencias', 'gastronomia'],
    metaTitle: 'Suítes Deluxe e Master em Itacaré | Itacaré Eco Resort',
    metaDescription:
      'Conheça a Suíte Deluxe (36 m²) e a Suíte Master (45 m²) do Itacaré Eco Resort em Itacaré, Bahia. Varandas com rede, privacidade e vista para a natureza.',
  },
  experiencias: {
    slug: 'experiencias',
    navLabel: 'Experiências',
    eyebrow: 'EXPERIÊNCIAS',
    title: 'O melhor de Itacaré em roteiros exclusivos.',
    lead: 'Do surf nas praias preservadas às trilhas para cachoeiras escondidas e passeios de barco ao entardecer.',
    description:
      'Nossa equipe de concierge cria roteiros personalizados para que você viva a natureza e a cultura do sul da Bahia no seu próprio tempo.',
    highlights: [
      {
        title: 'Praia de São José & Trilha das 4 Praias',
        detail: 'Acesso privilegiado a enseadas quase intocadas com apoio completo do resort.',
      },
      {
        title: 'Cachoeiras & Trilhas Ecológicas',
        detail: 'Caminhadas guiadas pela Mata Atlântica preservada e banhos de água cristalina.',
      },
      {
        title: 'Surf & Rio de Contas',
        detail: 'Aulas particulares, stand-up paddle e navegação tranquila pelos manguezais.',
      },
    ],
    relatedSlugs: ['acomodacoes', 'gastronomia', 'o-resort'],
    metaTitle: 'Praias Privativas, Surf e Cachoeiras | Itacaré Eco Resort',
    metaDescription:
      'Viva experiências exclusivas em Itacaré: Praia de São José, Trilha das 4 Praias, cachoeiras na Mata Atlântica, surf e passeios de barco no Rio de Contas.',
  },
  gastronomia: {
    slug: 'gastronomia',
    navLabel: 'Gastronomia',
    eyebrow: 'GASTRONOMIA',
    title: 'Cozinha autoral com alma baiana.',
    lead: 'Pescados frescos do dia, frutas da estação e temperos da terra preparados com técnica contemporânea.',
    description:
      'Do café da manhã demorado sob a brisa da mata aos jantares à luz de velas, nosso restaurante valoriza produtores locais e receitas afetivas.',
    highlights: [
      {
        title: 'Ingredientes Regionais Frescos',
        detail: 'Parceria direta com pescadores artesanais e agricultores familiares da região.',
      },
      {
        title: 'Carta de Vinhos & Coquetelaria',
        detail: 'Drinks autorais com frutas tropicais da estação e rótulos selecionados.',
      },
      {
        title: 'Experiências Privativas',
        detail: 'Jantares exclusivos ao ar livre sob reserva antecipada.',
      },
    ],
    relatedSlugs: ['acomodacoes', 'experiencias', 'o-resort'],
    metaTitle: 'Restaurante Baiano em Itacaré | Gastronomia | Itacaré Eco Resort',
    metaDescription:
      'Saboreie a cozinha autoral baiana do Itacaré Eco Resort com pescados frescos, frutas da estação e ingredientes locais em Itacaré, Bahia.',
  },
};
