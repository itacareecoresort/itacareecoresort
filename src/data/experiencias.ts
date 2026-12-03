export type ExperienceSlug =
  | 'academia'
  | 'brinquedoteca'
  | 'copa-baby'
  | 'deck-caiaque-stand-up-paddle'
  | 'piscina'
  | 'playground'
  | 'recepcao'
  | 'salao-azul'
  | 'salao-de-jogos'
  | 'spa';

export type PhotoOrientation = 'landscape' | 'portrait' | 'square';

export interface ExperiencePhoto {
  id: string;
  src: string;
  alt: string;
  width: number;
  height: number;
  orientation: PhotoOrientation;
}

export interface ExperienceSpace {
  slug: ExperienceSlug;
  title: string;
  navLabel: string;
  description: string;
  metaTitle: string;
  metaDescription: string;
  coverIndex: number;
  photos: ExperiencePhoto[];
}

// Importação estática otimizada pelo Vite de todas as 43 fotografias WebP já deduplicadas
const webpModules = import.meta.glob<string>(
  '../assets/images/experiencias/**/*.webp',
  { eager: true, import: 'default' },
);

interface RawPhotoMeta {
  file: string;
  width: number;
  height: number;
  orientation: PhotoOrientation;
  alt: string;
}

function resolvePhotos(
  slug: ExperienceSlug,
  items: RawPhotoMeta[],
): ExperiencePhoto[] {
  return items.map((item, idx) => {
    const key = `../assets/images/experiencias/${slug}/${item.file}`;
    const src = webpModules[key] ?? '';
    return {
      id: `${slug}-${String(idx + 1).padStart(2, '0')}`,
      src,
      alt: item.alt,
      width: item.width,
      height: item.height,
      orientation: item.orientation,
    };
  });
}

export const EXPERIENCE_SPACES: ExperienceSpace[] = [
  {
    slug: 'academia',
    title: 'Academia',
    navLabel: 'Academia',
    description:
      'Espaço climatizado e bem iluminado para manter sua rotina de treinos em dia, com equipamentos de musculação, aeróbicos e vista para o verde dos jardins.',
    metaTitle: 'Academia | Experiências | Itacaré Eco Resort',
    metaDescription:
      'Conheça a academia do Itacaré Eco Resort: ambiente climatizado, equipamentos completos de musculação e cardio integrados aos jardins do resort em Itacaré, Bahia.',
    coverIndex: 0,
    photos: resolvePhotos('academia', [
      {
        file: 'academia-01.webp',
        width: 1600,
        height: 1067,
        orientation: 'landscape',
        alt: 'Academia do Itacaré Eco Resort com aparelhos de musculação, luz natural e vista para a vegetação',
      },
      {
        file: 'academia-02.webp',
        width: 1600,
        height: 1067,
        orientation: 'landscape',
        alt: 'Área de treinos da academia equipada com esteiras, bicicletas e pesos livres',
      },
      {
        file: 'academia-03.webp',
        width: 1600,
        height: 1067,
        orientation: 'landscape',
        alt: 'Detalhe dos equipamentos de musculação na academia do Itacaré Eco Resort',
      },
      {
        file: 'academia-04.webp',
        width: 1600,
        height: 966,
        orientation: 'landscape',
        alt: 'Vista panorâmica da academia climatizada cercada pelos jardins tropicais do resort',
      },
    ]),
  },
  {
    slug: 'brinquedoteca',
    title: 'Brinquedoteca',
    navLabel: 'Brinquedoteca',
    description:
      'Um ambiente acolhedor e colorido pensado para as crianças brincarem com segurança e criatividade, em qualquer momento do dia.',
    metaTitle: 'Brinquedoteca | Experiências | Itacaré Eco Resort',
    metaDescription:
      'Veja a brinquedoteca do Itacaré Eco Resort: espaço seguro, lúdico e acolhedor preparado para crianças em Itacaré, Bahia.',
    coverIndex: 0,
    photos: resolvePhotos('brinquedoteca', [
      {
        file: 'brinquedoteca-01.webp',
        width: 1600,
        height: 1066,
        orientation: 'landscape',
        alt: 'Brinquedoteca do Itacaré Eco Resort com jogos educativos, mobiliário infantil e cores alegres',
      },
      {
        file: 'brinquedoteca-02.webp',
        width: 1600,
        height: 1066,
        orientation: 'landscape',
        alt: 'Cantinho de leitura e atividades criativas na brinquedoteca do resort',
      },
      {
        file: 'brinquedoteca-03.webp',
        width: 1600,
        height: 1067,
        orientation: 'landscape',
        alt: 'Área interna da brinquedoteca preparada para receber crianças de todas as idades',
      },
      {
        file: 'brinquedoteca-04.webp',
        width: 1600,
        height: 1067,
        orientation: 'landscape',
        alt: 'Espaço lúdico da brinquedoteca com brinquedos e mesas de atividades no Itacaré Eco Resort',
      },
    ]),
  },
  {
    slug: 'copa-baby',
    title: 'Copa Baby',
    navLabel: 'Copa Baby',
    description:
      'Cozinha de apoio exclusiva para famílias com bebês e crianças pequenas, equipada para o preparo prático de mamadeiras, papinhas e refeições leves.',
    metaTitle: 'Copa Baby | Experiências | Itacaré Eco Resort',
    metaDescription:
      'Conheça a Copa Baby do Itacaré Eco Resort: espaço completo e prático para o preparo de refeições de bebês e crianças pequenas durante a estadia.',
    coverIndex: 2,
    photos: resolvePhotos('copa-baby', [
      {
        file: 'copa-baby-03.webp',
        width: 1600,
        height: 1066,
        orientation: 'landscape',
        alt: 'Bancada organizada da Copa Baby do Itacaré Eco Resort equipada para famílias com crianças pequenas',
      },
      {
        file: 'copa-baby-01.webp',
        width: 1280,
        height: 1920,
        orientation: 'portrait',
        alt: 'Detalhe dos utensílios e eletrodomésticos disponíveis na Copa Baby do resort',
      },
      {
        file: 'copa-baby-02.webp',
        width: 1280,
        height: 1920,
        orientation: 'portrait',
        alt: 'Área de preparo limpa e funcional da Copa Baby para mamadeiras e papinhas',
      },
      {
        file: 'copa-baby-06.webp',
        width: 1600,
        height: 1067,
        orientation: 'landscape',
        alt: 'Visão ampla da Copa Baby com bancada, pia e equipamentos de apoio',
      },
      {
        file: 'copa-baby-04.webp',
        width: 1280,
        height: 1920,
        orientation: 'portrait',
        alt: 'Espaço de apoio para preparo de refeições infantis na Copa Baby do Itacaré Eco Resort',
      },
      {
        file: 'copa-baby-05.webp',
        width: 1280,
        height: 1920,
        orientation: 'portrait',
        alt: 'Detalhes práticos da estrutura da Copa Baby pensados para o conforto das famílias',
      },
    ]),
  },
  {
    slug: 'deck-caiaque-stand-up-paddle',
    title: 'Deck - Caiaque e Stand up paddle',
    navLabel: 'Deck - Caiaque e Stand up paddle',
    description:
      'Ponto de saída em madeira cercado pela vegetação nativa, onde os hóspedes embarcam em caiaques e pranchas de stand up paddle pelas águas calmas da reserva.',
    metaTitle: 'Deck - Caiaque e Stand up paddle | Experiências | Itacaré Eco Resort',
    metaDescription:
      'Explore o deck de saída para caiaque e stand up paddle do Itacaré Eco Resort, cercado pela Mata Atlântica preservada em Itacaré, Bahia.',
    coverIndex: 0,
    photos: resolvePhotos('deck-caiaque-stand-up-paddle', [
      {
        file: 'deck-caiaque-stand-up-paddle-01.webp',
        width: 1600,
        height: 1066,
        orientation: 'landscape',
        alt: 'Deck de madeira do Itacaré Eco Resort cercado por mata nativa para saída de caiaque e stand up paddle',
      },
      {
        file: 'deck-caiaque-stand-up-paddle-02.webp',
        width: 1280,
        height: 1920,
        orientation: 'portrait',
        alt: 'Acesso ao deck de madeira sobre as águas tranquilas da reserva ecológica',
      },
      {
        file: 'deck-caiaque-stand-up-paddle-03.webp',
        width: 1600,
        height: 1066,
        orientation: 'landscape',
        alt: 'Caiaques e pranchas de stand up paddle prontos para passeio no deck do resort',
      },
    ]),
  },
  {
    slug: 'piscina',
    title: 'Piscina',
    navLabel: 'Piscina',
    description:
      'Piscina de água natural cercada por coqueiros e espreguiçadeiras, ideal para longos banhos de sol e pausas refrescantes entre a mata e a praia.',
    metaTitle: 'Piscina | Experiências | Itacaré Eco Resort',
    metaDescription:
      'Conheça a piscina de água natural do Itacaré Eco Resort cercada por jardins tropicais e coqueiros em Itacaré, Bahia.',
    coverIndex: 0,
    photos: resolvePhotos('piscina', [
      {
        file: 'piscina-01.webp',
        width: 1600,
        height: 1067,
        orientation: 'landscape',
        alt: 'Piscina de água natural do Itacaré Eco Resort cercada por coqueiros e espreguiçadeiras',
      },
      {
        file: 'piscina-06.webp',
        width: 1280,
        height: 1920,
        orientation: 'portrait',
        alt: 'Reflexo dos coqueiros e da Mata Atlântica nas águas calmas da piscina',
      },
      {
        file: 'piscina-05.webp',
        width: 1600,
        height: 1067,
        orientation: 'landscape',
        alt: 'Vista ampla da área de piscina com deck, ombrelones e jardins preservados',
      },
      {
        file: 'piscina-07.webp',
        width: 1600,
        height: 1067,
        orientation: 'landscape',
        alt: 'Espreguiçadeiras à beira da piscina sob o sol da Bahia no Itacaré Eco Resort',
      },
      {
        file: 'piscina-08.webp',
        width: 1600,
        height: 1067,
        orientation: 'landscape',
        alt: 'Ambiente relaxante da piscina integrado à arquitetura acolhedora do resort',
      },
      {
        file: 'piscina-09.webp',
        width: 1600,
        height: 1067,
        orientation: 'landscape',
        alt: 'Entorno arborizado da piscina de água natural em Itacaré',
      },
      {
        file: 'piscina-02.webp',
        width: 1600,
        height: 1067,
        orientation: 'landscape',
        alt: 'Detalhe da borda e das águas límpidas da piscina do Itacaré Eco Resort',
      },
      {
        file: 'piscina-03.webp',
        width: 1600,
        height: 1067,
        orientation: 'landscape',
        alt: 'Espaço de descanso junto à piscina cercado pela flora baiana',
      },
      {
        file: 'piscina-04.webp',
        width: 1600,
        height: 1067,
        orientation: 'landscape',
        alt: 'Piscina iluminada pela luz suave do fim de tarde no Itacaré Eco Resort',
      },
    ]),
  },
  {
    slug: 'playground',
    title: 'Playground',
    navLabel: 'Playground',
    description:
      'Área ao ar livre sob a sombra das árvores, com brinquedos em madeira que convidam as crianças a explorar e gastar energia em contato com a natureza.',
    metaTitle: 'Playground | Experiências | Itacaré Eco Resort',
    metaDescription:
      'Conheça o playground ao ar livre do Itacaré Eco Resort: brinquedos de madeira em meio ao jardim tropical para diversão das crianças em Itacaré, Bahia.',
    coverIndex: 3,
    photos: resolvePhotos('playground', [
      {
        file: 'playground-04.webp',
        width: 1920,
        height: 1280,
        orientation: 'landscape',
        alt: 'Playground de madeira ao ar livre cercado pelo gramado e árvores do Itacaré Eco Resort',
      },
      {
        file: 'playground-01.webp',
        width: 1600,
        height: 1066,
        orientation: 'landscape',
        alt: 'Brinquedos infantis integrados ao jardim natural do resort',
      },
      {
        file: 'playground-03.webp',
        width: 1600,
        height: 1067,
        orientation: 'landscape',
        alt: 'Área externa de lazer para crianças sob sombra natural no playground',
      },
      {
        file: 'playground-02.webp',
        width: 1280,
        height: 720,
        orientation: 'landscape',
        alt: 'Vista geral do playground rodeado pela vegetação nativa de Itacaré',
      },
    ]),
  },
  {
    slug: 'recepcao',
    title: 'Recepção',
    navLabel: 'Recepção',
    description:
      'O primeiro ponto de encontro com a hospitalidade do resort. Um espaço amplo e arejado em madeira e fibras naturais, onde nossa equipe acompanha toda a sua estadia.',
    metaTitle: 'Recepção | Experiências | Itacaré Eco Resort',
    metaDescription:
      'Conheça a recepção do Itacaré Eco Resort: arquitetura aberta em madeira natural e atendimento acolhedor desde a sua chegada à Praia de São José.',
    coverIndex: 0,
    photos: resolvePhotos('recepcao', [
      {
        file: 'recepcao-01.webp',
        width: 1600,
        height: 1066,
        orientation: 'landscape',
        alt: 'Recepção ampla do Itacaré Eco Resort com estrutura em madeira, iluminação acolhedora e jardim ao redor',
      },
      {
        file: 'recepcao-02.webp',
        width: 1600,
        height: 1066,
        orientation: 'landscape',
        alt: 'Área de boas-vindas e estar da recepção decorada com elementos artesanais baianos',
      },
      {
        file: 'recepcao-03.webp',
        width: 1600,
        height: 1066,
        orientation: 'landscape',
        alt: 'Detalhes arquitetônicos da recepção aberta à brisa da Mata Atlântica',
      },
    ]),
  },
  {
    slug: 'salao-azul',
    title: 'Salão Azul',
    navLabel: 'Salão Azul',
    description:
      'Ambiente amplo e versátil com pé-direito generoso e iluminação natural, preparado para receber encontros, reuniões e momentos de convivência em grupo.',
    metaTitle: 'Salão Azul | Experiências | Itacaré Eco Resort',
    metaDescription:
      'Conheça o Salão Azul do Itacaré Eco Resort: espaço amplo, iluminado e versátil para convivência e encontros em Itacaré, Bahia.',
    coverIndex: 0,
    photos: resolvePhotos('salao-azul', [
      {
        file: 'salao-azul-01.webp',
        width: 1600,
        height: 1067,
        orientation: 'landscape',
        alt: 'Salão Azul do Itacaré Eco Resort com amplo espaço interno e janelas voltadas para o verde',
      },
      {
        file: 'salao-azul-02.webp',
        width: 1600,
        height: 1067,
        orientation: 'landscape',
        alt: 'Interior do Salão Azul destacando o pé-direito alto e o acabamento acolhedor',
      },
      {
        file: 'salao-azul-03.webp',
        width: 1600,
        height: 1067,
        orientation: 'landscape',
        alt: 'Disposição versátil do Salão Azul para recepções e encontros no resort',
      },
      {
        file: 'salao-azul-04.webp',
        width: 1600,
        height: 1067,
        orientation: 'landscape',
        alt: 'Iluminação natural preenchendo o ambiente do Salão Azul',
      },
      {
        file: 'salao-azul-05.webp',
        width: 1600,
        height: 1067,
        orientation: 'landscape',
        alt: 'Perspectiva completa do Salão Azul no Itacaré Eco Resort',
      },
    ]),
  },
  {
    slug: 'salao-de-jogos',
    title: 'Salão de Jogos',
    navLabel: 'Salão de Jogos',
    description:
      'Espaço descontraído para reunir família e amigos em partidas de sinuca e jogos de mesa, perfeito para fins de tarde tranquilos.',
    metaTitle: 'Salão de Jogos | Experiências | Itacaré Eco Resort',
    metaDescription:
      'Conheça o Salão de Jogos do Itacaré Eco Resort: ambiente descontraído para partidas de sinuca e momentos em família em Itacaré, Bahia.',
    coverIndex: 0,
    photos: resolvePhotos('salao-de-jogos', [
      {
        file: 'salao-de-jogos-01.webp',
        width: 1600,
        height: 1066,
        orientation: 'landscape',
        alt: 'Salão de Jogos do Itacaré Eco Resort com mesa de sinuca e área de convivência descontraída',
      },
    ]),
  },
  {
    slug: 'spa',
    title: 'Spa',
    navLabel: 'Spa',
    description:
      'Recanto silencioso dedicado ao descanso do corpo e da mente, com sala de massagens e sauna integradas à tranquilidade da Mata Atlântica.',
    metaTitle: 'Spa | Experiências | Itacaré Eco Resort',
    metaDescription:
      'Relaxe no Spa do Itacaré Eco Resort: ambiente silencioso com sala de massagem e sauna em meio à Mata Atlântica na Praia de São José.',
    coverIndex: 2,
    photos: resolvePhotos('spa', [
      {
        file: 'spa-03.webp',
        width: 1600,
        height: 1067,
        orientation: 'landscape',
        alt: 'Ambiente sereno do Spa do Itacaré Eco Resort preparado para massagens relaxantes',
      },
      {
        file: 'spa-01.webp',
        width: 1280,
        height: 1920,
        orientation: 'portrait',
        alt: 'Detalhes naturais e iluminação suave no espaço de bem-estar do Spa',
      },
      {
        file: 'spa-02.webp',
        width: 1600,
        height: 1066,
        orientation: 'landscape',
        alt: 'Sala de massagem integrada à tranquilidade da mata preservada',
      },
      {
        file: 'spa-04.webp',
        width: 1600,
        height: 1067,
        orientation: 'landscape',
        alt: 'Espaço de descanso e sauna do Spa no Itacaré Eco Resort',
      },
    ]),
  },
];

export const EXPERIENCE_BY_SLUG: Record<ExperienceSlug, ExperienceSpace> =
  EXPERIENCE_SPACES.reduce(
    (acc, item) => {
      acc[item.slug] = item;
      return acc;
    },
    {} as Record<ExperienceSlug, ExperienceSpace>,
  );

export function getExperienceBySlug(slug: string | undefined): ExperienceSpace | undefined {
  if (!slug) return undefined;
  return EXPERIENCE_BY_SLUG[slug as ExperienceSlug];
}
