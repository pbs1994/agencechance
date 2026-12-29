import { ROUTES, type Lang, type T } from '../../i18n';
import type { Block, PageData } from '../../lib/blocks';
import galleries from '../galleries.json';

const r = (k: keyof typeof ROUTES, l: Lang) => ROUTES[k][l];
type G = keyof typeof galleries;

type Couple = {
  key: 'galina' | 'boryslava' | 'alla' | 'clara' | 'valeriia' | 'ekaterina' | 'maria' | 'jasmine' | 'veronica';
  cover: string;
  /** landscape hero photo on the wedding's own page, when it differs from the cover */
  hero?: string;
  position?: string;
  name: T;
  /** location: shown on the portfolio hub and the 'next wedding' card */
  place: T;
  /** small line above the names on the wedding's own page (usually the couple's cultures), instead of "Agence Chance" */
  heroLine?: T;
  story: T<string[]>;
  credit?: T;
  /** title and description for search engines, when not in legacy-meta.json */
  meta?: T<{ title: string; description: string }>;
};

const couples: Couple[] = [
  {
    key: 'clara',
    cover: 'portfolio-hero-clara-kevin',
    position: '57% 35%',
    name: { fr: 'Clara & Kevin', en: 'Clara & Kevin', ru: 'Клара и Кевин' },
    place: { fr: 'Château Bouffémont – Paris', en: 'Château Bouffémont – Paris', ru: 'Château Bouffémont – Париж' },
    heroLine: { fr: 'Elopement en France', en: 'French elopement', ru: 'Elopement во Франции' },
    story: {
      fr: ['Un mariage intimiste au château, inspiré par l’élégance et les traditions des célébrations à la française.'],
      en: ['An intimate château wedding, inspired by the elegance and traditions of French celebrations.'],
      ru: ['Камерная свадьба в замке, вдохновлённая элегантностью и традициями французских торжеств.'],
    },
    credit: { fr: 'Photos : Xenchik Wed', en: 'Photos: Xenchik Wed', ru: 'Фото: Xenchik Wed' },
    meta: {
      fr: { title: 'Mariage de Clara et Kevin | Agence Chance', description: 'L’elopement de Clara et Kevin : un mariage intimiste dans un château en France, inspiré par l’élégance et les traditions des célébrations à la française.' },
      en: { title: 'Clara and Kevin’s wedding | Agence Chance', description: 'Clara and Kevin’s French elopement: an intimate château wedding inspired by the elegance and traditions of French celebrations.' },
      ru: { title: 'Свадьба Клары и Кевина | Agence Chance', description: 'Elopement Клары и Кевина: камерная свадьба во французском замке, вдохновлённая элегантностью и традициями французских торжеств.' },
    },
  },
  {
    key: 'alla',
    cover: 'alla-kirill-cover',
    position: '54% 40%',
    name: { fr: 'Alla & Kirill', en: 'Alla & Kirill', ru: 'Алла и Кирилл' },
    place: { fr: 'Château de Bonnemare – Normandie', en: 'Château de Bonnemare – Normandy', ru: 'Château de Bonnemare – Нормандия' },
    heroLine: { fr: 'Destination wedding russe', en: 'Russian destination wedding', ru: 'Русская destination wedding' },
    story: {
      fr: ['Un mariage intimiste au château, qui a réuni amis et famille venus d’Amsterdam et de toute l’Europe pour trois jours de célébration chaleureuse, au cœur de l’élégance et des traditions du mariage à la française.'],
      en: ['An intimate château wedding bringing together friends and family travelling from Amsterdam and across Europe for three days of warm celebration, immersed in the elegance and traditions of French weddings.'],
      ru: ['Камерная свадьба в замке собрала друзей и близких из Амстердама и со всей Европы на три дня тёплого праздника в атмосфере элегантности и традиций французской свадьбы.'],
    },
    credit: { fr: 'Photos : Fox Slav', en: 'Photos: Fox Slav', ru: 'Фото: Fox Slav' },
    meta: {
      fr: { title: 'Mariage d’Alla et Kirill | Agence Chance', description: 'Le mariage d’Alla et Kirill : trois jours de célébration intimiste dans un château en France, avec des proches venus d’Amsterdam et de toute l’Europe.' },
      en: { title: 'Alla and Kirill’s wedding | Agence Chance', description: 'Alla and Kirill’s Russian destination wedding: three days of intimate château celebration in France with guests from Amsterdam and across Europe.' },
      ru: { title: 'Свадьба Аллы и Кирилла | Agence Chance', description: 'Свадьба Аллы и Кирилла: три дня камерного праздника во французском замке с друзьями и близкими из Амстердама и со всей Европы.' },
    },
  },
  {
    key: 'jasmine',
    cover: '202510-1h2a5475',
    hero: 'jasmine-ramil-cover',
    position: '48% 35%',
    name: { fr: 'Jasmine & Ramil', en: 'Jasmine & Ramil', ru: 'Жасмин и Рамиль' },
    place: { fr: 'Paris – Plaza Athénée', en: 'Paris – Plaza Athénée', ru: 'Париж – Plaza Athénée' },
    story: {
      fr: [
        'Jasmine et Ramil rêvaient d’un mariage à thème à Paris, dans le luxe et l’art des Années folles.',
        'Un voyage dans le temps, de 2025 à 1925 : un salon artistique dans l’esprit du Paris des années 20, puis un dîner dans un restaurant gastronomique.',
      ],
      en: [
        'Jasmine and Ramil dreamt of a themed wedding in Paris, in the luxury and artistry of the Roaring Twenties.',
        'A journey back in time, from 2025 to 1925: an artistic salon in the spirit of 1920s Paris, followed by dinner in a fine-dining restaurant.',
      ],
      ru: [
        'Жасмин и Рамиль мечтали о тематической свадьбе в Париже — в атмосфере роскоши и артистизма «безумных двадцатых».',
        'Путешествие во времени из 2025 года в 1925-й: артистический салон в духе Парижа эпохи Les Années Folles и ужин в гастрономическом ресторане.',
      ],
    },
    credit: {
      fr: 'Vidéo : Natalya Bogdanovska · Photos : Xenchik Wed',
      en: 'Video: Natalya Bogdanovska · Photos: Xenchik Wed',
      ru: 'Видео: Natalya Bogdanovska · Фото: Xenchik Wed',
    },
  },
  {
    key: 'ekaterina',
    cover: 'ekaterina-christoph-cover',
    // the couple sits right of centre: keep them in frame on phones
    position: '70% 35%',
    name: { fr: 'Ekaterina & Christoph', en: 'Ekaterina & Christoph', ru: 'Екатерина и Кристоф' },
    place: { fr: 'Château de la Tour – Paris', en: 'Château de la Tour – Paris', ru: 'Château de la Tour – Париж' },
    story: {
      fr: [
        'Un mariage multiculturel dans l’intimité d’un château aux portes de Paris, avec des invités venus de huit pays.',
        'Le défi : que les convives anglophones, francophones et russophones se sentent chacun à leur place — et impliqués du premier toast à la dernière danse.',
      ],
      en: [
        'A multicultural wedding in the intimacy of a château near Paris, with guests from eight countries.',
        'The challenge: making English, French and Russian-speaking guests each feel at home — and involved from the first toast to the last dance.',
      ],
      ru: [
        'Мультикультурная свадьба в камерном шато недалеко от Парижа — гости из восьми стран мира.',
        'Главная задача: чтобы англо-, франко- и русскоязычные гости чувствовали себя комфортно и были вовлечены от первого тоста до последнего танца.',
      ],
    },
    credit: { fr: 'Photo : Xenchik Wed', en: 'Photo: Xenchik Wed', ru: 'Фото: Xenchik Wed' },
  },
  {
    key: 'galina',
    cover: 'galina-leo-cover',
    position: '70% 60%',
    name: { fr: 'Galina & Léo', en: 'Galina & Léo', ru: 'Галина и Лео' },
    place: { fr: 'Château d’Osthoffen – Strasbourg', en: 'Château d’Osthoffen – Strasbourg', ru: 'Château d’Osthoffen – Страсбург' },
    heroLine: { fr: 'Mariage franco-russe', en: 'Franco-Russian wedding', ru: 'Франко-русская свадьба' },
    story: {
      fr: [
        'Un mariage traditionnel au château, où les légendaires motifs russes bleu et blanc de Gjel ont rencontré le charme du patrimoine alsacien.',
        'Un concept de décoration singulier, qui réunit deux cultures dans une célébration harmonieuse.',
      ],
      en: [
        'A traditional château wedding where legendary Russian blue-and-white Gzhel motifs met the charm of French Alsatian heritage.',
        'A distinctive decorative concept bringing two cultures together in a harmonious celebration.',
      ],
      ru: [
        'Традиционная свадьба в замке, где легендарные сине-белые узоры русской гжели встретились с очарованием французского Эльзаса.',
        'Особая концепция декора, объединившая две культуры в одном гармоничном празднике.',
      ],
    },
    credit: { fr: 'Photos : Thomas Kuchel', en: 'Photos: Thomas Kuchel', ru: 'Фото: Thomas Kuchel' },
    meta: {
      fr: { title: 'Mariage de Galina et Léo | Agence Chance', description: 'Le mariage franco-russe de Galina et Léo : une célébration au château où les motifs bleu et blanc de Gjel rencontrent le patrimoine alsacien.' },
      en: { title: 'Galina and Léo’s wedding | Agence Chance', description: 'Galina and Léo’s Franco-Russian wedding: a château celebration where blue-and-white Gzhel motifs meet French Alsatian heritage.' },
      ru: { title: 'Свадьба Галины и Лео | Agence Chance', description: 'Франко-русская свадьба Галины и Лео: праздник в замке, где сине-белые узоры гжели встретились с наследием Эльзаса.' },
    },
  },
  {
    key: 'boryslava',
    cover: 'boryslava-benjamin-cover',
    position: '52% 40%',
    name: { fr: 'Boryslava & Benjamin', en: 'Boryslava & Benjamin', ru: 'Борислава и Бенджамин' },
    place: { fr: 'Paris – Yacht', en: 'Paris – Yacht', ru: 'Париж – Яхта' },
    heroLine: { fr: 'Mariage germano-ukrainien', en: 'German-Ukrainian wedding', ru: 'Немецко-украинская свадьба' },
    story: {
      fr: [
        'Un destination wedding intimiste à Paris, à bord d’un yacht privé.',
        'Organisée en un mois seulement, la célébration a été portée par une seule et même équipe : Agence Chance a assuré l’organisation complète, la direction artistique et la production de l’événement.',
      ],
      en: [
        'An intimate destination wedding in Paris aboard a private yacht.',
        'Organised in just one month, the celebration was delivered through a seamless, one-team approach, with Agence Chance overseeing the full planning, art direction and event production.',
      ],
      ru: [
        'Камерная destination wedding в Париже на борту частной яхты.',
        'Праздник подготовили всего за месяц силами одной слаженной команды: Agence Chance взяла на себя всю организацию, арт-дирекшн и продакшн события.',
      ],
    },
    credit: { fr: 'Photos : Natalia Bogdanovska', en: 'Photos: Natalia Bogdanovska', ru: 'Фото: Natalia Bogdanovska' },
    meta: {
      fr: { title: 'Mariage de Boryslava et Benjamin | Agence Chance', description: 'Le mariage germano-ukrainien de Boryslava et Benjamin : un destination wedding intimiste à Paris, sur un yacht privé, organisé en un mois.' },
      en: { title: 'Boryslava and Benjamin’s wedding | Agence Chance', description: 'Boryslava and Benjamin’s German-Ukrainian wedding: an intimate destination wedding in Paris aboard a private yacht, organised in just one month.' },
      ru: { title: 'Свадьба Бориславы и Бенджамина | Agence Chance', description: 'Немецко-украинская свадьба Бориславы и Бенджамина: камерный праздник в Париже на борту частной яхты, организованный всего за месяц.' },
    },
  },
  {
    key: 'maria',
    cover: '202601-9p4a9802-resized',
    name: { fr: 'Maria & André', en: 'Maria & André', ru: 'Мария и Андрэ' },
    place: { fr: 'Château de Bonnemare – Normandie', en: 'Château de Bonnemare – Normandy', ru: 'Château de Bonnemare – Нормандия' },
    story: {
      fr: [
        'Un projet d’image qui résume notre approche du mariage clé en main dans un château : une journée pensée en détail, les traditions françaises et russophones, le confort des invités internationaux.',
        'Une élégance sans ostentation, une coordination précise, un accompagnement en trois langues.',
      ],
      en: [
        'An editorial project that sums up our approach to a turnkey château wedding: a carefully structured day, French and Russian traditions, comfort for international guests.',
        'Understated elegance, precise coordination, support in three languages.',
      ],
      ru: [
        'Имиджевый проект, который показывает наш подход к свадьбе под ключ в шато: продуманная структура дня, французские и русские традиции, комфорт гостей из разных стран.',
        'Элегантность без показной роскоши, чёткая координация и сопровождение на трёх языках.',
      ],
    },
    credit: { fr: 'Vidéo : Volodymyr Gerashchenko · Photos : Fox Slav', en: 'Video: Volodymyr Gerashchenko · Photos: Fox Slav', ru: 'Видео: Volodymyr Gerashchenko · Фото: Fox Slav' },
  },
  {
    key: 'veronica',
    cover: '202510-verhnyaya-2-1',
    position: '33% 50%',
    name: { fr: 'Veronika & Mohammed', en: 'Veronika & Mohammed', ru: 'Вероника и Мухаммед' },
    place: { fr: 'Paris – Normandie', en: 'Paris – Normandy', ru: 'Париж – Нормандия' },
    heroLine: { fr: 'Mariage ukraino-marocain', en: 'Ukrainian–Moroccan wedding', ru: 'Украинско-марокканская свадьба' },
    story: {
      fr: ['Une célébration multiculturelle qui réunit les traditions françaises, marocaines et ukrainiennes en un seul mariage harmonieux.'],
      en: ['A multicultural celebration blending French, Moroccan and Ukrainian traditions into one harmonious wedding.'],
      ru: ['Мультикультурный праздник, в котором французские, марокканские и украинские традиции соединились в одну гармоничную свадьбу.'],
    },
    credit: { fr: 'Vidéo : Julien Frame · Photos : Mila Shoot', en: 'Video: Julien Frame · Photos: Mila Shoot', ru: 'Видео: Julien Frame · Фото: Mila Shoot' },
  },
  {
    key: 'valeriia',
    cover: 'valeriia-david-cover',
    position: '60% 40%',
    name: { fr: 'Valeriia & David', en: 'Valeriia & David', ru: 'Валерия и Давид' },
    place: { fr: 'Paris – Manoir privé', en: 'Paris – Private manor', ru: 'Париж – Частный особняк' },
    heroLine: { fr: 'Mariage juif-ukrainien', en: 'Jewish-Ukrainian wedding', ru: 'Еврейско-украинская свадьба' },
    story: {
      fr: ['Une joyeuse célébration d’une journée près de Paris, qui marie l’élégance des traditions du mariage à la française à des éléments forts des cultures ukrainienne et juive.'],
      en: ['A joyful one-day celebration near Paris, blending the elegance of French wedding traditions with meaningful Ukrainian and Jewish cultural elements.'],
      ru: ['Радостный однодневный праздник под Парижем, в котором элегантность французских свадебных традиций соединилась со значимыми элементами украинской и еврейской культур.'],
    },
    credit: { fr: 'Vidéo : Volodymyr Gerashchenko · Photos : Mila Shoot', en: 'Video: Volodymyr Gerashchenko · Photos: Mila Shoot', ru: 'Видео: Volodymyr Gerashchenko · Фото: Mila Shoot' },
    meta: {
      fr: { title: 'Mariage de Valeriia et David | Agence Chance', description: 'Le mariage juif-ukrainien de Valeriia et David : une joyeuse journée près de Paris, entre traditions françaises, ukrainiennes et juives.' },
      en: { title: 'Valeriia and David’s wedding | Agence Chance', description: 'Valeriia and David’s Jewish-Ukrainian wedding: a joyful one-day celebration near Paris blending French, Ukrainian and Jewish traditions.' },
      ru: { title: 'Свадьба Валерии и Давида | Agence Chance', description: 'Еврейско-украинская свадьба Валерии и Давида: радостный праздник под Парижем, где встретились французские, украинские и еврейские традиции.' },
    },
  },
];

const common = {
  fr: { film: 'Le film', gallery: 'Galerie', next: 'Mariage suivant', plan: 'Imaginons <em>le vôtre</em>', planBtn: 'Réserver une consultation', all: 'Tous nos mariages' },
  en: { film: 'The film', gallery: 'Gallery', next: 'Next wedding', plan: 'Let’s imagine <em>yours</em>', planBtn: 'Book a consultation', all: 'All our weddings' },
  ru: { film: 'Фильм', gallery: 'Галерея', next: 'Следующая свадьба', plan: 'Представим <em>вашу</em>', planBtn: 'Записаться на консультацию', all: 'Все наши свадьбы' },
};

// Same hero as the home, About and venue pages: small brand line, couple's names centred
const heroTitle = (name: string, line = 'Agence Chance') => `<span class="hero__brand">${line}</span> <span class="hero__line">${name}</span>`;

export const portfolio = {
  hero: {
    image: 'clara-kevin-cover',
    position: '55.5% 25%',
    align: 'center',
    fr: { title: heroTitle('Portfolio') },
    en: { title: heroTitle('Portfolio') },
    ru: { title: heroTitle('Портфолио') },
  },
  blocks: (l: Lang): Block[] => [
    ...couples.map((c, i): Block => ({
      t: 'split',
      image: c.cover,
      alt: c.name[l],
      eyebrow: c.place[l],
      title: c.name[l],
      // the story stays on the wedding's own page
      text: [],
      reverse: i % 2 === 1,
      tone: i % 2 === 1 ? 'ivory' : undefined,
      cta: { label: { fr: 'Voir le mariage', en: 'View the wedding', ru: 'Смотреть свадьбу' }[l], href: r(c.key, l) },
    })),
    { t: 'cta', image: 'cta-tatiana', position: '70% 30%', title: common[l].plan, button: { label: common[l].planBtn, href: '#contact' } },
  ],
} satisfies Omit<PageData, 'meta'> as unknown as PageData;

export const couplePages = Object.fromEntries(
  couples.map((c, i) => {
    const g = galleries[c.key as G];
    const next = couples[(i + 1) % couples.length];
    const page = {
      hero: {
        image: c.hero ?? c.cover,
        position: c.position,
        // a landscape hero is cropped to portrait on phones: this makes them load a larger file
        mobileImage: c.hero,
        mobilePosition: c.hero ? c.position : undefined,
        align: 'center',
        fr: { title: heroTitle(c.name.fr, c.heroLine?.fr) },
        en: { title: heroTitle(c.name.en, c.heroLine?.en) },
        ru: { title: heroTitle(c.name.ru, c.heroLine?.ru) },
      },
      meta: c.meta,
      blocks: (l: Lang): Block[] => [
        // the hero already shows this line when heroLine is set
        { t: 'intro', eyebrow: c.heroLine ? undefined : c.place[l], text: c.story[l].join(' ') },
        ...(g.videos.length ? [{ t: 'video', youtube: g.videos[0], title: common[l].film, credit: c.credit?.[l] } as Block] : []),
        { t: 'gallery', eyebrow: common[l].gallery, images: g.gallery, alt: c.name[l], credit: g.videos.length ? undefined : c.credit?.[l] },
        {
          t: 'cards', eyebrow: common[l].next, layout: 'two',
          items: [
            { image: next.cover, title: next.name[l], meta: next.place[l], href: r(next.key, l) },
            // Jasmine & Ramil's hero is this same photo: show another one there
            { image: c.key === 'jasmine' ? 'clara-kevin-cover' : '202510-portfolio-hab-verhnee-foto', title: common[l].all, href: r('portfolio', l) },
          ],
          tone: 'ivory',
        },
        { t: 'cta', image: 'cta-tatiana', position: '70% 30%', title: common[l].plan, button: { label: common[l].planBtn, href: '#contact' } },
      ],
    } as unknown as PageData;
    return [c.key, page];
  }),
) as Record<Couple['key'], PageData>;

export { couples };
