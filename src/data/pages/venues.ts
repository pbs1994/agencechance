import { ROUTES, type Lang, type T } from '../../i18n';
import type { Block, PageData } from '../../lib/blocks';
import galleries from '../galleries.json';

const r = (k: keyof typeof ROUTES, l: Lang) => ROUTES[k][l];

type Venue = {
  key: 'bonnemare' | 'bouffemont' | 'aveny' | 'cascade';
  cover: string;
  /** hero photo on the venue's own page, when it differs from the cover */
  hero?: string;
  /** photo on the venues hub card, when it differs from the cover */
  card?: string;
  /** one-line description on the venues hub */
  hub: T;
  name: string;
  tagline: T;
  short: T;
  intro: T;
  /** small line above the intro text */
  introEyebrow?: T;
  /** the sections below are optional: a new venue page can start with hero + intro only */
  facts?: T<string[]>;
  /** photo next to the highlights, when the venue has no gallery images */
  factsImage?: string;
  features?: T<[string, string][]>;
  split?: { image: string; title: T; text: T<string[]> };
  credit?: T;
  /** title and description for search engines, when not in legacy-meta.json */
  meta?: T<{ title: string; description: string }>;
};

const venues: Venue[] = [
  {
    key: 'bonnemare',
    cover: '202605-0016-resized',
    hero: 'chateau-bonnemare-facade',
    name: 'Château de Bonnemare',
    tagline: { fr: 'Normandie · à 1 h 30 de Paris', en: 'Normandy · 1h30 from Paris', ru: 'Нормандия · 1,5 часа от Парижа' },
    hub: {
      fr: 'Authentique château Renaissance du XVIe siècle, classé Monument historique.',
      en: 'Authentic 16th-century Renaissance château, recognised as a French Historic Monument.',
      ru: 'Подлинный ренессансный замок XVI века, признанный историческим памятником Франции.',
    },
    short: {
      fr: 'Château du XVIe siècle classé Monument historique, suites d’époque et parc de 22 hectares.',
      en: 'A listed 16th-century château with period suites and a 22-hectare park.',
      ru: 'Замок XVI века, исторический памятник, старинные сьюты и парк 22 гектара.',
    },
    introEyebrow: { fr: 'Historique', en: 'Historical', ru: 'История' },
    intro: {
      fr: 'Une occasion rare de s’immerger dans l’art de vivre des XVIe–XVIIIe siècles.',
      en: 'A rare opportunity to immerse yourself in the art of living of the 16th–18th centuries.',
      ru: 'Редкая возможность погрузиться в art de vivre XVI–XVIII веков.',
    },
    facts: {
      fr: ['Château du XVIe siècle, Monument historique', '<em>Suites historiques des XVIIe et XVIIIe siècles pour les préparatifs des mariés</em>', 'Parc privé de 22 hectares', '<em>Chapelle privée pour une cérémonie symbolique</em>', 'Réceptions jusqu’à 300 invités', 'Hébergement jusqu’à 45 personnes', 'À seulement 1 h 30 de Paris, Dieppe ou Caen'],
      en: ['16th-century château, listed historic monument', '<em>Historic 17th and 18th-century suites for the bride and groom’s preparations</em>', 'Private 22-hectare park', '<em>Private chapel for a symbolic ceremony</em>', 'Receptions for up to 300 guests', 'On-site accommodation for up to 45', 'Just 1h30 from Paris, Dieppe or Caen'],
      ru: ['Замок XVI века, памятник истории', '<em>Исторические сьюты XVII–XVIII веков для сборов жениха и невесты</em>', 'Частный парк 22 гектара', '<em>Собственная часовня для выездной церемонии</em>', 'Банкет до 300 гостей', 'Проживание до 45 человек', 'Всего 1,5 часа от Парижа, Дьеппа или Кана'],
    },
    split: {
      image: '202605-0141-resized',
      title: { fr: 'Pourquoi nous <em>le recommandons</em>', en: 'Why we <em>recommend it</em>', ru: 'Почему мы <em>его рекомендуем</em>' },
      text: {
        fr: ['Ce château familial, remarquablement entretenu, offre une atmosphère chaleureuse et accueillante. Il s’en dégage une élégance discrète et rare — authentique, simple et raffinée à la fois, avec un véritable sens de l’art de vivre.'],
        en: ['This is a family-run château, exceptionally well maintained and filled with a warm, welcoming atmosphere. It has a rare sense of understated elegance — authentic, simple yet refined, with a genuine appreciation for the art of living.'],
        ru: ['Это семейный замок, в прекрасном состоянии и с тёплой, гостеприимной атмосферой. В нём чувствуется редкая сдержанная элегантность — подлинная, простая и в то же время утончённая, с настоящим вкусом к art de vivre.'],
      },
    },
    credit: { fr: 'Vidéo : Volodymyr Gerashchenko · Photos : Fox Slav', en: 'Video: Volodymyr Gerashchenko · Photos: Fox Slav', ru: 'Видео: Volodymyr Gerashchenko · Фото: Fox Slav' },
  },
  {
    key: 'bouffemont',
    cover: '202605-chateau-bouffemont-france-demi-s-design-333',
    card: 'chateau-bouffemont-aerial',
    hero: 'bouffemont-facade',
    name: 'Château Bouffémont',
    tagline: { fr: 'Aux portes de Paris', en: 'At the gates of Paris', ru: 'У ворот Парижа' },
    hub: {
      fr: 'Élégant château du XIXe siècle, entre grandeur historique et luxe contemporain.',
      en: 'Elegant 19th-century château blending historic grandeur with contemporary luxury.',
      ru: 'Элегантный замок XIX века, где историческое величие сочетается с современной роскошью.',
    },
    short: {
      fr: 'Château Belle Époque privatisable, escaliers monumentaux et parc — à 30 minutes de Paris.',
      en: 'A private Belle Époque château with monumental staircases and a park — 30 minutes from Paris.',
      ru: 'Замок эпохи Belle Époque с монументальными лестницами и парком — в 30 минутах от Парижа.',
    },
    introEyebrow: { fr: 'Luxe', en: 'Luxury', ru: 'Люкс' },
    intro: {
      fr: 'Un château-hôtel Belle Époque, cadre intime et raffiné pour un mariage d’exception près de Paris.',
      en: 'A Belle Époque château hotel offering an intimate and refined setting for an exceptional wedding near Paris.',
      ru: 'Отель-замок эпохи Belle Époque — камерное и изысканное место для исключительной свадьбы под Парижем.',
    },
    facts: {
      fr: ['Château Belle Époque <em>à 30 minutes de Paris</em>', '<em>Escaliers monumentaux iconiques</em>', 'Salons spacieux et parc pour une cérémonie en extérieur', 'Esthétique mode et éditoriale', 'Réceptions jusqu’à 150 invités', 'Hébergement sur place jusqu’à 30 personnes'],
      en: ['Belle Époque château <em>30 minutes from Paris</em>', '<em>Iconic monumental staircases</em>', 'Spacious salons and a park for an outdoor ceremony', 'Fashion and editorial aesthetic', 'Receptions for up to 150 guests', 'On-site accommodation for up to 30'],
      ru: ['Замок Belle Époque <em>в 30 минутах от Парижа</em>', '<em>Знаменитые монументальные лестницы</em>', 'Просторные салоны и парк для церемонии на улице', 'Эстетика fashion и editorial', 'Банкет до 150 гостей', 'Проживание до 30 человек'],
    },
    split: {
      image: 'bouffemont-side',
      title: { fr: 'Pourquoi nous <em>le recommandons</em>', en: 'Why we <em>recommend it</em>', ru: 'Почему мы <em>его рекомендуем</em>' },
      text: {
        fr: ['Le château offre une expérience de mariage complète et soigneusement pensée, alliant la grandeur d’un domaine français au confort et au service d’un hôtel de luxe. Sa proximité avec Paris et l’aéroport Charles-de-Gaulle le rend aussi particulièrement pratique pour les invités internationaux qui viennent en France.'],
        en: ['The château offers a complete and beautifully curated wedding experience, combining the grandeur of a French estate with the comfort and service of a luxury hotel. Its proximity to Paris and Charles de Gaulle Airport also makes it particularly convenient for international guests travelling to France.'],
        ru: ['Замок предлагает цельный, продуманный до деталей свадебный опыт: величие французского поместья в сочетании с комфортом и сервисом роскошного отеля. Близость к Парижу и аэропорту Шарль-де-Голль делает его особенно удобным для гостей, прилетающих во Францию из других стран.'],
      },
    },
    credit: { fr: 'Vidéo : Keeley Wedding Films · Photos : Demi’s Design', en: 'Video: Keeley Wedding Films · Photos: Demi’s Design', ru: 'Видео: Keeley Wedding Films · Фото: Demi’s Design' },
  },
  {
    key: 'aveny',
    cover: 'chateau-aveny-hero',
    hero: 'chateau-aveny-sunny-2',
    // sunny aerial is only 800 px wide: fine on the small hub card, too soft for the hero
    card: 'chateau-aveny-cover',
    name: 'Château d’Aveny',
    tagline: { fr: 'Normandie · à 1 h 30 de Paris', en: 'Normandy · 1h30 from Paris', ru: 'Нормандия · 1,5 часа от Парижа' },
    hub: {
      fr: 'Château du XVIIIe siècle à l’élégante architecture classique, avec une belle capacité d’accueil.',
      en: '18th-century château with elegant classical architecture and generous guest capacity.',
      ru: 'Замок XVIII века с изящной классической архитектурой и большой вместимостью для гостей.',
    },
    short: {
      fr: 'Château du XVIIIe siècle à l’élégante architecture classique, avec une belle capacité d’accueil.',
      en: '18th-century château with elegant classical architecture and generous guest capacity.',
      ru: 'Замок XVIII века с изящной классической архитектурой и большой вместимостью для гостей.',
    },
    introEyebrow: { fr: 'Hospitalité', en: 'Hospitality', ru: 'Гостеприимство' },
    intro: {
      fr: 'Un domaine de château historique offrant un hébergement hôtelier prestigieux pour tous vos invités, avec l’espace et le confort nécessaires pour vivre ensemble un week-end de mariage immersif.',
      en: 'A historic château estate offering prestigious hotel accommodation for all your guests, with the space and comfort to enjoy an immersive wedding weekend together.',
      ru: 'Историческое поместье с замком и престижным гостиничным размещением для всех ваших гостей — достаточно простора и комфорта, чтобы вместе провести свадебный уикенд с полным погружением.',
    },
    factsImage: 'aveny-bride-roses',
    facts: {
      fr: ['Un véritable joyau architectural du XVIIIe siècle', 'À 1 h 30 de Paris et à 30 minutes de Giverny', '<em>Réception de mariage et soirée organisées au sein du château</em>', 'Réceptions jusqu’à 200 invités', '<em>Hébergement sur place jusqu’à 94 invités</em>', 'Une expérience complète de week-end de mariage, hébergement et festivités réunis en un seul lieu'],
      en: ['A true architectural jewel of the 18th century', 'Just 1h30 from Paris and 30 minutes from Giverny', '<em>Wedding reception and evening celebrations hosted within the château</em>', 'Reception capacity for up to 200 guests', '<em>On-site accommodation for up to 94 guests</em>', 'A complete wedding weekend experience, with accommodation and celebrations all in one place'],
      ru: ['Настоящая архитектурная жемчужина XVIII века', '1,5 часа от Парижа и 30 минут от Живерни', '<em>Свадебный приём и вечерний праздник — в стенах замка</em>', 'Банкет до 200 гостей', '<em>Проживание на месте до 94 гостей</em>', 'Полноценный свадебный уикенд: проживание и праздник в одном месте'],
    },
    split: {
      image: 'chateau-aveny-hero',
      title: { fr: 'Pourquoi nous <em>le recommandons</em>', en: 'Why we <em>recommend it</em>', ru: 'Почему мы <em>его рекомендуем</em>' },
      text: {
        fr: ['Le château réunit tout ce qu’il faut pour une célébration mémorable de trois à quatre jours : l’hébergement de vos invités sur place, le dîner de bienvenue, la réception de mariage, une journée détente le lendemain et le brunch d’au revoir — autant de moments partagés, réunis dans un cadre d’exception.'],
        en: ['The château offers everything needed for a memorable three- to four-day celebration: on-site accommodation for your guests, the welcome dinner, the wedding reception, a relaxed after-party day and a farewell brunch — a variety of shared moments, all in one exceptional setting.'],
        ru: ['В замке есть всё для незабываемого праздника на три-четыре дня: проживание гостей на месте, приветственный ужин, свадебный банкет, спокойный день после праздника и прощальный бранч — множество общих моментов в одном исключительном месте.'],
      },
    },
    meta: {
      fr: { title: 'Lieu de mariage Château d’Aveny | Agence Chance', description: 'Lieu de mariage Château d’Aveny : un domaine historique avec hébergement hôtelier pour tous vos invités, idéal pour un week-end de mariage en France.' },
      en: { title: 'Wedding venue Château d’Aveny | Agence Chance', description: 'Wedding venue Château d’Aveny: a historic château estate with hotel accommodation for all your guests, ideal for a wedding weekend in France.' },
      ru: { title: 'Свадебная площадка Château d’Aveny | Agence Chance', description: 'Свадебная площадка Château d’Aveny: историческое поместье с гостиничным размещением для всех гостей — идеально для свадебного уикенда во Франции.' },
    },
  },
  {
    key: 'cascade',
    cover: '202605-001151',
    name: 'La Grande Cascade',
    tagline: { fr: 'Paris · Bois de Boulogne', en: 'Paris · Bois de Boulogne', ru: 'Париж · Булонский лес' },
    hub: {
      fr: 'Restaurant étoilé au Guide Michelin, pour une expérience gastronomique d’exception dans un lieu emblématique de Paris.',
      en: 'Michelin-starred restaurant offering an exceptional gastronomic experience in an iconic Parisian setting.',
      ru: 'Ресторан со звездой Michelin — исключительный гастрономический опыт в легендарном парижском месте.',
    },
    short: {
      fr: 'Restaurant Belle Époque étoilé au Guide Michelin, pour un dîner de mariage intimiste jusqu’à 30 invités.',
      en: 'A Michelin-starred Belle Époque restaurant for an intimate wedding dinner of up to 30 guests.',
      ru: 'Ресторан Belle Époque со звездой Michelin — камерный свадебный ужин до 30 гостей.',
    },
    intro: {
      fr: 'Au cœur du Bois de Boulogne, la haute gastronomie parisienne dans un décor Belle Époque : l’adresse d’un <em>dîner de mariage</em> d’exception.',
      en: 'In the heart of the Bois de Boulogne, Parisian haute cuisine in a Belle Époque setting: the address for an exceptional <em>wedding dinner</em>.',
      ru: 'В сердце Булонского леса — высокая парижская кухня в интерьерах Belle Époque: адрес для исключительного <em>свадебного ужина</em>.',
    },
    facts: {
      fr: ['Restaurant étoilé au Guide Michelin', 'Architecture Belle Époque', 'Dîner de mariage gastronomique', 'Mariages intimistes jusqu’à 30 invités', 'Parking privé pour les invités'],
      en: ['Michelin-starred restaurant', 'Belle Époque architecture', 'Gastronomic wedding dinner', 'Intimate weddings up to 30 guests', 'Private parking for guests'],
      ru: ['Ресторан со звездой Michelin', 'Архитектура Belle Époque', 'Гастрономический свадебный ужин', 'Камерные свадьбы до 30 гостей', 'Частная парковка для гостей'],
    },
    features: {
      fr: [['Gastronomie Michelin', 'Une cuisine française d’exception, un service à la française.'], ['Élégance parisienne', 'Verrière, dorures et lumière douce du Bois de Boulogne.'], ['Mariage intimiste', 'Le format idéal pour un dîner avec vos proches.']],
      en: [['Michelin gastronomy', 'Exceptional French cuisine and classic French service.'], ['Parisian elegance', 'Glass canopy, gilding and the soft light of the Bois de Boulogne.'], ['Intimate wedding', 'The ideal format for a dinner with your closest.']],
      ru: [['Кухня Michelin', 'Исключительная французская кухня и классический сервис.'], ['Парижская элегантность', 'Стеклянный купол, позолота и мягкий свет Булонского леса.'], ['Камерная свадьба', 'Идеальный формат для ужина с самыми близкими.']],
    },
    split: {
      image: '202605-001370',
      title: { fr: 'Pourquoi nous <em>la recommandons</em>', en: 'Why we <em>recommend it</em>', ru: 'Почему мы <em>её рекомендуем</em>' },
      text: {
        fr: ['Pour les couples qui placent la table au centre de la fête : une expérience parisienne authentique, à quelques minutes des grands hôtels.', 'Nous orchestrons l’accueil, le déroulé et la séance photo dans Paris.'],
        en: ['For couples who put the table at the heart of the celebration: an authentic Parisian experience, minutes from the grand hotels.', 'We orchestrate the welcome, the timeline and the photo session in Paris.'],
        ru: ['Для пар, у которых в центре праздника — стол: настоящий парижский опыт в нескольких минутах от лучших отелей.', 'Мы берём на себя встречу гостей, тайминг и фотосессию в Париже.'],
      },
    },
    credit: { fr: 'Photos : Mila Shoot', en: 'Photos: Mila Shoot', ru: 'Фото: Mila Shoot' },
  },
];

const c = {
  fr: { highlights: 'Les points forts', gallery: 'L’atmosphère', film: 'Le film', ask: 'Vous envisagez <em>ce lieu</em> ?', btn: 'Demander une consultation', other: 'Autres lieux', more: 'Découvrir' },
  en: { highlights: 'Highlights', gallery: 'The atmosphere', film: 'The film', ask: 'Considering <em>this venue</em>?', btn: 'Request a consultation', other: 'Other venues', more: 'Discover' },
  ru: { highlights: 'Главное', gallery: 'Атмосфера', film: 'Фильм', ask: 'Рассматриваете <em>эту площадку</em>?', btn: 'Записаться на консультацию', other: 'Другие площадки', more: 'Подробнее' },
};

export const venuesHub = {
  hero: {
    image: 'venues-hero-bouffemont',
    position: '50% 60%',
    align: 'center',
    fr: { title: 'Lieux de mariage en France' },
    en: { title: 'Wedding venues in France' },
    ru: { title: 'Свадебные площадки во Франции' },
  },
  blocks: (l: Lang): Block[] => {
    const cards = venues.map((v) => ({ image: v.card ?? v.cover, name: v.name, tagline: v.tagline[l], text: v.hub[l], href: r(v.key, l) }));
    return [
    {
      t: 'intro',
      eyebrow: { fr: 'La sélection Agence Chance', en: 'Agence Chance selection', ru: 'Подборка Agence Chance' }[l],
      text: {
        fr: '<p>Chaque lieu de notre sélection est choisi autant pour sa <em>beauté</em> que pour <em>l’expérience</em> qu’il offre à nos invités internationaux.</p><p>Notre sélection réunit des propriétés d’exception à Paris et en Normandie, tout en restant ouverte à des lieux remarquables partout en France, selon la vision de votre mariage.</p>',
        en: '<p>Every venue in our selection is chosen as much for its <em>beauty</em> as for the <em>experience</em> it offers our international guests.</p><p>Our selection features exceptional properties in Paris and Normandy, while remaining open to remarkable venues throughout France, depending on your wedding vision.</p>',
        ru: '<p>Каждую площадку в нашей подборке мы выбираем не только за <em>красоту</em>, но и за <em>впечатления</em>, которые она дарит нашим гостям из разных стран.</p><p>В подборке — исключительные места в Париже и Нормандии, но мы открыты и другим замечательным площадкам по всей Франции, в зависимости от того, какой вы видите свою свадьбу.</p>',
      }[l],
    },
    ...cards.map((v, i): Block => ({
      t: 'split', image: v.image, alt: v.name, eyebrow: v.tagline, title: v.name, text: [v.text], ratio: 'land',
      reverse: i % 2 === 1, tone: i % 2 === 0 ? 'ivory' : undefined, cta: { label: c[l].more, href: v.href },
    })),
    ];
  },
} as unknown as PageData;

export const venuePages = Object.fromEntries(
  venues.map((v) => {
    const g = (galleries as Record<string, { images: string[]; gallery: string[]; videos: string[] } | undefined>)[v.key];
    const others = venues.filter((o) => o.key !== v.key);
    // Same hero as the home and About pages: small brand line, venue name centred
    const heroTitle = `<span class="hero__brand">Agence Chance</span> <span class="hero__line">${v.name}</span>`;
    const page = {
      hero: {
        image: v.hero ?? v.cover,
        align: 'center',
        fr: { title: heroTitle },
        en: { title: heroTitle },
        ru: { title: heroTitle },
      },
      meta: v.meta,
      blocks: (l: Lang): Block[] => [
        { t: 'intro', eyebrow: v.introEyebrow?.[l], text: v.intro[l] },
        ...(v.facts ? [{ t: 'split', image: v.factsImage ?? g?.images[0] ?? v.cover, title: c[l].highlights, list: v.facts[l], ratio: 'tall' } as Block] : []),
        ...(v.features ? [{ t: 'features', title: v.name, items: v.features[l].map(([title, text]) => ({ title, text })), tone: 'ivory' } as Block] : []),
        // without the features block, this section takes the ivory background so two white sections don't meet
        ...(v.split ? [{ t: 'split', image: v.split.image, title: v.split.title[l], text: v.split.text[l], reverse: true, ratio: 'land', tone: v.features ? undefined : 'ivory', cta: { label: c[l].btn, href: '#contact' } } as Block] : []),
        ...(g?.videos.length ? [{ t: 'video', youtube: g.videos[0], title: c[l].film } as Block] : []),
        ...(g?.gallery.length ? [{ t: 'gallery', eyebrow: c[l].gallery, images: g.gallery, alt: v.name, credit: v.credit?.[l] } as Block] : []),
        // ivory, unless it would directly follow the ivory 'Why we recommend it' (no video or gallery in between)
        { t: 'cards', eyebrow: c[l].other, layout: others.length === 3 ? 'three' : 'two', tone: g?.videos.length || g?.gallery.length || !v.split || v.features ? 'ivory' : undefined, items: others.map((o) => ({ image: o.card ?? o.cover, title: o.name, meta: o.tagline[l], href: r(o.key, l) })) },
        { t: 'cta', image: v.cover, title: c[l].ask, button: { label: c[l].btn, href: '#contact' } },
      ],
    } as unknown as PageData;
    return [v.key, page];
  }),
) as Record<Venue['key'], PageData>;
