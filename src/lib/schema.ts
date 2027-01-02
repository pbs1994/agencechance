import { ROUTES, CONTACT, INSTAGRAM, MENU_LABELS, HTML_LANG, type Lang, type RouteKey } from '../i18n';
import videos from '../data/videos.json';

const SITE = 'https://agencechance.com';
const AGENCY = { '@id': SITE + '/#agency' };
const TATIANA = { '@id': SITE + '/#tatiana-chance' };
const WEBSITE = { '@id': SITE + '/#website' };
const abs = (p?: string) => (p ? (p.startsWith('http') ? p : SITE + p) : undefined);
const text = (html: string) => html.replace(/<\/(p|li)>/g, ' ').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();

/** Services as described on their own pages. Prices: same figures as the page (fee minimum, host "from"). */
const SERVICES = {
  planning: { name: { en: 'Full wedding planning in France', fr: 'Organisation complète de mariage en France', ru: 'Организация свадьбы под ключ во Франции' }, minPrice: 7000 },
  destination: { name: { en: 'Destination wedding weekends in France', fr: 'Destination weddings en France', ru: 'Destination wedding во Франции' }, minPrice: undefined },
  francoRussian: { name: { en: 'Franco-Russian and multicultural weddings', fr: 'Mariages franco-russes et multiculturels', ru: 'Франко-русские и мультикультурные свадьбы' }, minPrice: undefined },
  host: { name: { en: 'Multilingual wedding host', fr: 'Maître de cérémonie multilingue', ru: 'Ведущая на свадьбу на трёх языках' }, minPrice: 2000 },
} as const;
type ServiceKey = keyof typeof SERVICES;

const service = (key: ServiceKey, lang: Lang, description?: string) => {
  const s = SERVICES[key];
  const url = SITE + ROUTES[key][lang];
  return {
    '@type': 'Service',
    '@id': url + '#service',
    name: s.name[lang],
    serviceType: s.name[lang],
    url,
    ...(description && { description }),
    provider: AGENCY,
    areaServed: { '@type': 'Country', name: 'France' },
    ...(s.minPrice && {
      offers: { '@type': 'Offer', url, priceCurrency: 'EUR', priceSpecification: { '@type': 'PriceSpecification', minPrice: s.minPrice, priceCurrency: 'EUR' } },
    }),
  };
};

const agency = (lang: Lang) => ({
  '@type': 'LocalBusiness',
  ...AGENCY,
  name: 'Agence Chance',
  description: {
    fr: 'Agence de wedding planning à Paris : mariages multiculturels et destination weddings en France, en français, russe et anglais.',
    en: 'Paris wedding planning agency: multicultural and destination weddings in France, in French, Russian and English.',
    ru: 'Свадебное агентство в Париже: мультикультурные свадьбы и destination weddings во Франции на французском, русском и английском.',
  }[lang],
  url: SITE + ROUTES.home[lang],
  logo: SITE + '/icon-192.png',
  image: SITE + '/og-default.jpg',
  telephone: CONTACT.phone.replace(/\s/g, ''),
  email: CONTACT.email,
  priceRange: '€€€',
  address: { '@type': 'PostalAddress', streetAddress: '231 rue Saint-Honoré', postalCode: '75001', addressLocality: 'Paris', addressCountry: 'FR' },
  areaServed: { '@type': 'Country', name: 'France' },
  knowsLanguage: ['fr', 'ru', 'en'],
  founder: TATIANA,
  sameAs: [INSTAGRAM.en.url, INSTAGRAM.ru.url],
  makesOffer: (Object.keys(SERVICES) as ServiceKey[]).map((k) => ({
    '@type': 'Offer',
    itemOffered: { '@type': 'Service', '@id': SITE + ROUTES[k][lang] + '#service', name: SERVICES[k].name[lang], url: SITE + ROUTES[k][lang] },
  })),
});

const tatiana = (lang: Lang) => ({
  '@type': 'Person',
  ...TATIANA,
  name: 'Tatiana Chance',
  ...(lang === 'ru' && { alternateName: 'Татьяна Шанс' }),
  jobTitle: { en: 'Wedding planner, founder of Agence Chance', fr: 'Wedding planner, fondatrice d’Agence Chance', ru: 'Организатор свадеб, основательница Agence Chance' }[lang],
  worksFor: AGENCY,
  knowsLanguage: ['fr', 'ru', 'en'],
  url: SITE + ROUTES.about[lang],
});

const website = () => ({ '@type': 'WebSite', ...WEBSITE, name: 'Agence Chance', url: SITE + '/', publisher: AGENCY, inLanguage: Object.values(HTML_LANG) });

const breadcrumb = (items: [string, string][]) => ({
  '@type': 'BreadcrumbList',
  '@id': SITE + items.at(-1)![1] + '#breadcrumb',
  itemListElement: items.map(([name, url], i) => ({ '@type': 'ListItem', position: i + 1, name, item: SITE + url })),
});

/** Hub page between the home page and a wedding or a château, taken from the URL tree. */
const parentCrumb = (key: RouteKey, lang: Lang): [string, string][] =>
  (['portfolio', 'venues'] as const)
    .filter((hub) => hub !== key && ROUTES[key][lang].startsWith(ROUTES[hub][lang]))
    .map((hub) => [MENU_LABELS[lang][hub], ROUTES[hub][lang]]);

const itemList = (items: [string, string][]) => ({
  '@type': 'ItemList',
  numberOfItems: items.length,
  itemListElement: items.map(([name, url], i) => ({ '@type': 'ListItem', position: i + 1, name, url: SITE + url })),
});

/** Region and guest capacity as stated on each venue page. */
const VENUES = {
  bonnemare: { name: 'Château de Bonnemare', region: 'Normandie', capacity: 300 },
  bouffemont: { name: 'Château Bouffémont', region: 'Île-de-France', capacity: 150 },
  aveny: { name: 'Château d’Aveny', region: 'Normandie', capacity: 200 },
} as const;
type VenueKey = keyof typeof VENUES;
/** Weddings celebrated in one of the venues above */
const WEDDING_VENUE: Partial<Record<RouteKey, VenueKey>> = { clara: 'bouffemont', alla: 'bonnemare', maria: 'bonnemare' };

const venue = (key: VenueKey, lang: Lang) => ({
  '@type': 'EventVenue',
  '@id': SITE + ROUTES[key].en + '#venue',
  name: VENUES[key].name,
  url: SITE + ROUTES[key][lang],
  address: { '@type': 'PostalAddress', addressRegion: VENUES[key].region, addressCountry: 'FR' },
  maximumAttendeeCapacity: VENUES[key].capacity,
});

const graph = (nodes: object[]) => [{ '@context': 'https://schema.org', '@graph': nodes }];

export function pageSchema(p: { key: RouteKey; lang: Lang; title: string; name: string; description: string; image?: string; list?: [string, string][] }) {
  const { key, lang } = p;
  const path = ROUTES[key][lang];
  const url = SITE + path;
  const crumbs = key === 'home' ? undefined : breadcrumb([['Agence Chance', ROUTES.home[lang]], ...parentCrumb(key, lang), [p.name, path]]);
  const isWedding = key !== 'portfolio' && ROUTES[key].en.startsWith(ROUTES.portfolio.en);
  const main = key in SERVICES ? service(key as ServiceKey, lang, p.description) : key in VENUES ? { ...venue(key as VenueKey, lang), description: p.description, image: abs(p.image) } : undefined;
  const at = WEDDING_VENUE[key];
  const type = key === 'about' ? 'ProfilePage' : ['portfolio', 'venues', 'blog'].includes(key) ? 'CollectionPage' : isWedding ? 'ImageGallery' : 'WebPage';
  return graph([
    {
      '@type': type,
      '@id': url + '#webpage',
      url,
      name: p.title,
      description: p.description,
      inLanguage: HTML_LANG[lang],
      isPartOf: WEBSITE,
      ...(p.image && { primaryImageOfPage: { '@type': 'ImageObject', url: abs(p.image) } }),
      ...(crumbs && { breadcrumb: { '@id': crumbs['@id'] } }),
      ...(key === 'home' && { about: AGENCY }),
      ...(key === 'about' ? { mainEntity: TATIANA } : main ? { mainEntity: { '@id': main['@id'] } } : p.list ? { mainEntity: itemList(p.list) } : {}),
      ...(isWedding && { creator: AGENCY }),
      ...(at && { contentLocation: venue(at, lang) }),
    },
    ...(crumbs ? [crumbs] : []),
    ...(main ? [main] : []),
    website(),
    agency(lang),
    tatiana(lang),
  ]);
}

export function postSchema(p: { lang: Lang; path: string; title: string; metaTitle: string; description: string; date: string; updated?: string; image?: string; body?: string; blogTitle: string }) {
  const url = SITE + p.path;
  const crumbs = breadcrumb([['Agence Chance', ROUTES.home[p.lang]], [p.blogTitle, ROUTES.blog[p.lang]], [p.title, p.path]]);
  const faq = faqFromMarkdown(p.body);
  return graph([
    {
      '@type': 'BlogPosting',
      '@id': url + '#article',
      headline: p.title,
      description: p.description,
      datePublished: p.date,
      dateModified: p.updated || p.date,
      inLanguage: HTML_LANG[p.lang],
      ...(p.image && { image: abs(p.image) }),
      wordCount: (p.body ?? '').split(/\s+/).length,
      author: TATIANA,
      publisher: AGENCY,
      mainEntityOfPage: { '@id': url + '#webpage' },
    },
    { '@type': 'WebPage', '@id': url + '#webpage', url, name: p.metaTitle, description: p.description, inLanguage: HTML_LANG[p.lang], isPartOf: WEBSITE, breadcrumb: { '@id': crumbs['@id'] } },
    crumbs,
    ...(faq.length ? [{ '@type': 'FAQPage', '@id': url + '#faq', isPartOf: { '@id': url + '#webpage' }, mainEntity: faq.map(([q, a]) => question(q, a)) }] : []),
    website(),
    agency(p.lang),
    tatiana(p.lang),
  ]);
}

const question = (q: string, a: string) => ({ '@type': 'Question', name: text(q), acceptedAnswer: { '@type': 'Answer', text: text(a) } });
export const faqSchema = (items: { q: string; a: string }[]) => ({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: items.map((i) => question(i.q, i.a)) });

/** Questions and answers of an article's own, visible FAQ section (### question or **question** on its own line). */
function faqFromMarkdown(md = ''): [string, string][] {
  const section = md.match(/^## (?:Frequently asked|Questions fréquentes|Частые вопросы|Ответы на частые).*\n([\s\S]*?)(?=^## |(?![\s\S]))/m)?.[1];
  if (!section) return [];
  const plain = (s: string) => s.replace(/!\[[^\]]*\]\([^)]*\)/g, '').replace(/\[([^\]]+)\]\([^)]*\)/g, '$1').replace(/\*+/g, '').replace(/^\s*[-–]\s+/gm, '').replace(/\\([.)])/g, '$1').replace(/\s+/g, ' ').trim();
  const parts = section.split(/^(?:### (.+)|\*\*([^*\n]+\?)\*\*)\s*$/m);
  const out: [string, string][] = [];
  for (let i = 1; i + 2 < parts.length + 1; i += 3) {
    const q = plain(parts[i] ?? parts[i + 1] ?? ''), a = plain(parts[i + 2] ?? '');
    if (q && a) out.push([q, a]);
  }
  return out;
}

export function videoSchema(id: string, name: string, lang: Lang, thumbnail?: string) {
  const v = (videos as Record<string, { uploadDate: string; duration: string }>)[id];
  if (!v) return undefined;
  return {
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    name,
    description: name,
    thumbnailUrl: [abs(thumbnail), `https://i.ytimg.com/vi/${id}/maxresdefault.jpg`].filter(Boolean),
    uploadDate: v.uploadDate,
    duration: v.duration,
    embedUrl: `https://www.youtube-nocookie.com/embed/${id}`,
    inLanguage: HTML_LANG[lang],
    publisher: AGENCY,
  };
}
