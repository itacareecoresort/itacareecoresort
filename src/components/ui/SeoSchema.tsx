import {
  GOOGLE_MAPS_URL,
  HOME_CONTENT,
  OG_IMAGE_ALT,
  OG_IMAGE_PATH,
  SITE_URL,
  SOCIAL_LINKS,
} from '../../data/home';

export interface BreadcrumbItem {
  name: string;
  path: string;
}

interface SeoSchemaProps {
  title?: string;
  description?: string;
  path?: string;
  includeResortSchema?: boolean;
  breadcrumbs?: BreadcrumbItem[];
}

function normalizeBaseUrl(rawUrl: string): string {
  const trimmed = rawUrl.trim().replace(/\/+$/, '');
  if (trimmed.startsWith('http://')) {
    return `https://${trimmed.slice('http://'.length)}`;
  }
  return trimmed.startsWith('https://') ? trimmed : `https://${trimmed}`;
}

function buildCanonicalUrl(baseUrl: string, path: string): string {
  const cleanPath = path.trim();
  if (!cleanPath || cleanPath === '/') {
    return `${baseUrl}/`;
  }
  const normalizedSlug = cleanPath.replace(/^\/+|\/+$/g, '').toLowerCase();
  return `${baseUrl}/${normalizedSlug}`;
}

const HTTPS_BASE_URL = normalizeBaseUrl(SITE_URL);
const OG_IMAGE_URL = `${HTTPS_BASE_URL}${OG_IMAGE_PATH}`;

const RESORT_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'Resort',
  name: 'Itacaré Eco Resort',
  description: HOME_CONTENT.seo.description,
  url: `${HTTPS_BASE_URL}/`,
  image: OG_IMAGE_URL,
  hasMap: GOOGLE_MAPS_URL,
  telephone: '+55-73-3251-3493',
  email: 'reservas@itacareecoresort.com.br',
  priceRange: '$$$$',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Rodovia BA-001, Km 64 Condomínio Villa de São José',
    addressLocality: 'Itacaré',
    addressRegion: 'BA',
    postalCode: '45530-000',
    addressCountry: 'BR',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: -14.3036,
    longitude: -39.0007,
  },
  sameAs: SOCIAL_LINKS.map((item) => item.href),
  amenityFeature: [
    { '@type': 'LocationFeatureSpecification', name: 'Praia Privativa de São José', value: true },
    { '@type': 'LocationFeatureSpecification', name: 'Reserva Particular de Mata Atlântica', value: true },
    { '@type': 'LocationFeatureSpecification', name: 'Restaurante de Cozinha Baiana Autoral', value: true },
    { '@type': 'LocationFeatureSpecification', name: 'Suíte Deluxe 36 m² e Suíte Master 45 m²', value: true },
  ],
};

export function SeoSchema({
  title = HOME_CONTENT.seo.title,
  description = HOME_CONTENT.seo.description,
  path = '/',
  includeResortSchema = false,
  breadcrumbs,
}: SeoSchemaProps) {
  const canonicalUrl = buildCanonicalUrl(HTTPS_BASE_URL, path);

  const breadcrumbSchema =
    breadcrumbs && breadcrumbs.length > 0
      ? {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: breadcrumbs.map((crumb, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: crumb.name,
            item: buildCanonicalUrl(HTTPS_BASE_URL, crumb.path),
          })),
        }
      : null;

  return (
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta
        name="robots"
        content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
      />
      <link rel="canonical" href={canonicalUrl} />

      <meta property="og:type" content="website" />
      <meta property="og:locale" content="pt_BR" />
      <meta property="og:site_name" content="Itacaré Eco Resort" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:image" content={OG_IMAGE_URL} />
      <meta property="og:image:secure_url" content={OG_IMAGE_URL} />
      <meta property="og:image:type" content="image/jpeg" />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content={OG_IMAGE_ALT} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={OG_IMAGE_URL} />
      <meta name="twitter:image:alt" content={OG_IMAGE_ALT} />

      {includeResortSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(RESORT_SCHEMA) }}
        />
      )}

      {breadcrumbSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
        />
      )}
    </>
  );
}
