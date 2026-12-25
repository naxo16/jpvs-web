import { FAQS, SERVICES, SITE, type ServiceItem } from './site';

export function buildSchemaGraph(extraNodes: Record<string, unknown>[] = []) {
  const business = {
    '@type': 'Plumber',
    '@id': `${SITE.url}/#business`,
    name: SITE.name,
    alternateName: SITE.legalName,
    url: `${SITE.url}/`,
    logo: {
      '@type': 'ImageObject',
      url: `${SITE.url}/favicon-512x512.png`,
      width: 512,
      height: 512,
    },
    image: `${SITE.url}${SITE.defaultImage}`,
    description: SITE.defaultDescription,
    telephone: SITE.phoneRaw,
    priceRange: '$$',
    currenciesAccepted: 'CLP',
    address: {
      '@type': 'PostalAddress',
      addressLocality: SITE.city,
      addressRegion: SITE.region,
      addressCountry: SITE.country,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: SITE.geo.lat,
      longitude: SITE.geo.lng,
    },
    areaServed: [
      {
        '@type': 'City',
        name: SITE.city,
        containedInPlace: {
          '@type': 'AdministrativeArea',
          name: SITE.regionFull,
        },
      },
    ],
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: [
          'Monday',
          'Tuesday',
          'Wednesday',
          'Thursday',
          'Friday',
          'Saturday',
          'Sunday',
        ],
        opens: '09:00',
        closes: '17:00',
      },
    ],
    sameAs: [SITE.social.instagram, SITE.social.facebook],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: `Servicios Técnicos en ${SITE.city}`,
      itemListElement: SERVICES.map((s) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: `${s.title} en ${SITE.city}`,
          url: `${SITE.url}/servicios/${s.slug}/`,
          description: s.summary,
        },
      })),
    },
  };

  const togusaStudio = {
    '@type': 'ProfessionalService',
    '@id': 'https://togusa.cl/#estudio',
    name: 'Togusa Estudio',
    alternateName: ['Togusa', 'Togusa Estudios', 'togusa.cl'],
    url: 'https://togusa.cl/',
  };

  const website = {
    '@type': 'WebSite',
    '@id': `${SITE.url}/#website`,
    url: `${SITE.url}/`,
    name: SITE.name,
    description: SITE.defaultDescription,
    inLanguage: 'es-CL',
    publisher: { '@id': `${SITE.url}/#business` },
    creator: { '@id': 'https://togusa.cl/#estudio' },
    author: { '@id': 'https://togusa.cl/#estudio' },
  };

  return {
    '@context': 'https://schema.org',
    '@graph': [business, website, togusaStudio, ...extraNodes],
  };
}

export function buildFaqSchema() {
  return {
    '@type': 'FAQPage',
    '@id': `${SITE.url}/#faq`,
    mainEntity: FAQS.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}

export function buildServiceSchema(service: ServiceItem) {
  const url = `${SITE.url}/servicios/${service.slug}/`;
  return {
    '@type': 'Service',
    '@id': `${url}#service`,
    name: `${service.title} en ${SITE.city}`,
    serviceType: service.title,
    description: service.seoDescription,
    url,
    provider: { '@id': `${SITE.url}/#business` },
    areaServed: { '@type': 'City', name: SITE.city },
  };
}

export function buildBreadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: `${SITE.url}${item.path}`,
    })),
  };
}
