import type { Lang } from '../../i18n';
import type { Block, PageData } from '../../lib/blocks';
import { budgetBlock } from './planning';

/** Destination wedding weekends in French châteaux: intro, three clickable days, then the day-by-day programme. */
const ul = (items: readonly string[]) => `<ul>${items.map((i) => `<li>${i}</li>`).join('')}</ul>`;

const t = {
  en: {
    eyebrow: 'Destination weddings',
    title: 'Wedding weekends in <em>French châteaux</em>',
    intro: [
      'We organise destination wedding weekends in France for couples and their guests travelling from around the world.',
      'We carefully select historic French châteaux and prestigious venues that can accommodate your guests on site, creating a beautiful celebration inspired by the French art de vivre while thoughtfully incorporating your own cultural traditions and expectations.',
    ],
    daysEyebrow: 'Weekend experience',
    daysTitle: 'Wedding weekend <em>experience</em>',
    programTitle: 'Your wedding weekend <em>programme</em>',
    days: [
      ['Day 1 — The Welcome', 'An intimate evening to gather your guests, enjoy the first moments together and set the tone for the weekend.', 'Day 1', 'Arrival & Welcome', ['Guest arrivals and transfers to the château', 'Check-in', 'Welcome dinner in a relaxed and convivial atmosphere']],
      ['Day 2 — The Celebration', 'From the ceremony to the wedding dinner and dancing, a day thoughtfully designed around your story.', 'Day 2', 'The Wedding Day', ['Breakfast and leisure time', 'Light lunch for all guests', 'Bride and groom getting ready', 'Photo sessions with bridesmaids and groomsmen', 'First look photo session', 'Guest welcome before the ceremony', 'Wedding ceremony — the defining moment of the day', 'Cocktail reception and wedding dinner', 'Dancing']],
      ['Day 3 — The Farewell', 'A relaxed brunch to share the final moments, memories and a warm goodbye.', 'Day 3', 'Farewell & Departure', ['A leisurely morning', 'Farewell brunch or pool party with guests', 'Check-out and transfers']],
    ],
  },
  fr: {
    eyebrow: 'Destination wedding',
    title: 'Week-ends de mariage dans les <em>châteaux français</em>',
    intro: [
      'Nous organisons des week-ends de mariage en France pour les couples et leurs invités venus du monde entier.',
      'Nous sélectionnons avec soin des châteaux historiques et des lieux prestigieux capables d’accueillir vos invités sur place, pour une célébration inspirée de l’art de vivre à la française, qui intègre avec délicatesse vos propres traditions culturelles et vos attentes.',
    ],
    daysEyebrow: 'L’expérience du week-end',
    daysTitle: 'Votre week-end de <em>mariage</em>',
    programTitle: 'Le programme de votre <em>week-end de mariage</em>',
    days: [
      ['Jour 1 — L’accueil', 'Une soirée intime pour réunir vos invités, partager les premiers moments ensemble et donner le ton du week-end.', 'Jour 1', 'Arrivée & bienvenue', ['Arrivée des invités et transferts vers le château', 'Installation dans les chambres', 'Dîner de bienvenue dans une ambiance détendue et conviviale']],
      ['Jour 2 — La célébration', 'De la cérémonie au dîner et à la soirée dansante, une journée pensée autour de votre histoire.', 'Jour 2', 'Le jour du mariage', ['Petit-déjeuner et temps libre', 'Déjeuner léger pour tous les invités', 'Préparatifs de la mariée et du marié', 'Séances photo avec les demoiselles et garçons d’honneur', 'Séance photo « first look »', 'Accueil des invités avant la cérémonie', 'La cérémonie — le moment fort de la journée', 'Cocktail et dîner de réception', 'Soirée dansante']],
      ['Jour 3 — Les adieux', 'Un brunch détendu pour partager les derniers moments, les souvenirs et se dire au revoir.', 'Jour 3', 'Adieux & départ', ['Une matinée tranquille', 'Brunch d’adieu ou pool party avec les invités', 'Départ et transferts']],
    ],
  },
  ru: {
    eyebrow: 'Destination wedding',
    title: 'Свадебные выходные во <em>французских замках</em>',
    intro: [
      'Мы организуем свадебные выходные во Франции для пар и их гостей, приезжающих со всего мира.',
      'Мы тщательно подбираем исторические французские шато и престижные площадки, где гости могут разместиться на месте, и создаём красивый праздник в духе французского искусства жить, бережно учитывая ваши культурные традиции и пожелания.',
    ],
    daysEyebrow: 'Свадебный уикенд',
    daysTitle: 'Три дня <em>вашей свадьбы</em>',
    programTitle: 'Программа <em>свадебного уикенда</em>',
    days: [
      ['День 1 — Встреча', 'Камерный вечер, чтобы собрать гостей, провести первые часы вместе и задать настроение всем выходным.', 'День 1', 'Приезд и welcome-ужин', ['Приезд гостей и трансфер в шато', 'Заселение', 'Приветственный ужин в непринуждённой, дружеской атмосфере']],
      ['День 2 — Торжество', 'От церемонии до свадебного ужина и танцев — день, продуманный вокруг вашей истории.', 'День 2', 'День свадьбы', ['Завтрак и свободное время', 'Лёгкий обед для всех гостей', 'Сборы невесты и жениха', 'Фотосессия с подружками невесты и друзьями жениха', 'Первая встреча пары — съёмка first look', 'Встреча гостей перед церемонией', 'Свадебная церемония — главный момент дня', 'Коктейль и праздничный ужин', 'Танцы']],
      ['День 3 — Прощание', 'Неспешный бранч, чтобы разделить последние моменты, воспоминания и тепло попрощаться.', 'День 3', 'Прощание и отъезд', ['Неспешное утро', 'Прощальный бранч или вечеринка у бассейна с гостями', 'Выезд и трансферы']],
    ],
  },
} as const;

const ids = ['day-1', 'day-2', 'day-3'];
const images = ['destination-day-1-2', 'destination-day-2-2', 'destination-day-3-2'];
const alts = {
  en: ['Dinner table set on a château terrace among the columns', 'Newlyweds kissing under a shower of petals in front of the château', 'Champagne and lounge seating on the château lawn'],
  fr: ['Table dressée sur la terrasse à colonnes du château', 'Baiser des mariés sous une pluie de pétales devant le château', 'Champagne et salon de jardin sur la pelouse du château'],
  ru: ['Накрытый стол на террасе шато с колоннадой', 'Поцелуй молодожёнов под дождём из лепестков у шато', 'Шампанское и лаунж-зона на лужайке у шато'],
} as const;

const cta = {
  en: { title: 'Let’s imagine <em>yours</em>', btn: 'Book a consultation' },
  fr: { title: 'Imaginons <em>le vôtre</em>', btn: 'Réserver une consultation' },
  ru: { title: 'Представим <em>вашу свадьбу</em>', btn: 'Записаться на консультацию' },
} as const;

export const destination: PageData = {
  meta: {
    en: { title: 'Destination wedding weekend in a French château | Agence Chance', description: 'Destination wedding weekends in France: historic châteaux that host your guests on site, a three-day programme from welcome dinner to farewell brunch, French art de vivre and your own traditions.' },
    fr: { title: 'Destination wedding : week-end de mariage en château en France | Agence Chance', description: 'Week-ends de mariage en France pour couples et invités venus de l’étranger : châteaux historiques avec hébergement sur place, programme sur trois jours, art de vivre à la française et vos traditions.' },
    ru: { title: 'Свадебный уикенд в шато во Франции | Agence Chance', description: 'Свадебные выходные во Франции для пар и гостей со всего мира: исторические шато с размещением гостей, программа на три дня — от welcome-ужина до прощального бранча.' },
  },
  image: 'destination-hero-3',
  hero: {
    image: 'destination-hero-3',
    position: '29% 45%',
    align: 'center',
    en: { title: '<span class="hero__brand">Agence Chance</span> <span class="hero__line">Destination Wedding Weekends in France</span>' },
    fr: { title: '<span class="hero__brand">Agence Chance</span> <span class="hero__line">Week-ends de mariage en France</span>' },
    ru: { title: '<span class="hero__brand">Agence Chance</span> <span class="hero__line">Свадебные уикенды во Франции</span>' },
  },
  blocks: (l: Lang): Block[] => {
    const c = t[l];
    return [
      { t: 'intro', eyebrow: c.eyebrow, title: c.title, text: c.intro.map((p) => `<p>${p}</p>`).join('') },
      {
        t: 'pillars', eyebrow: c.daysEyebrow, title: c.daysTitle, tone: 'ivory', cols: 3, listTitle: c.programTitle,
        items: c.days.map(([label, sub, n, title, list], i) => ({ id: ids[i], label, sub, n, title, text: ul(list), image: images[i], alt: alts[l][i] })),
      },
      budgetBlock(l, true),
      { t: 'cta', image: 'cta-destination-balloon', position: '18% 60%', title: cta[l].title, button: { label: cta[l].btn, href: '#contact' } },
    ];
  },
};
