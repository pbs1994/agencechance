import { ROUTES, type Lang } from '../../i18n';
import type { Block, PageData } from '../../lib/blocks';

/** About us: founder portrait hero, agency lead, Tatiana, her quote, three areas of expertise, full-bleed team photo. */
const t = {
  en: {
    lead: 'A wedding planning agency for international couples celebrating in France.',
    title: 'Tatiana Chance',
    sub: 'Tatiana Balduc — Founder of Agence Chance',
    text: '23 years in France, 14 years in event planning, and a diplomatic background. Tatiana combines an in-depth understanding of French culture and the wedding market with a natural sensitivity to Russian-speaking clients and an international perspective shaped by European and Anglo-American wedding codes.',
    quote: 'Wedding planning is not about assistance, it’s about responsibility for the final result.',
    expEyebrow: 'Our expertise',
    items: [
      ['Planning', 'A seamless, custom-made organisation from the first idea to the final detail.'],
      ['Art Direction', 'Personalised wedding concept, scenography, decoration and even production.'],
      ['Wedding Hosting', 'Professional, multilingual hosting to unite guests, cultures and traditions.'],
    ],
    team: 'Our team',
    teamText: 'A curated team of trusted professionals by your side in France.',
    teamAlt: 'The Agence Chance team in front of a French château',
  },
  fr: {
    lead: 'Une agence d’organisation de mariages pour les couples internationaux qui célèbrent leur union en France.',
    title: 'Tatiana Chance',
    sub: 'Tatiana Balduc — fondatrice d’Agence Chance',
    text: '23 ans en France, 14 ans dans l’organisation d’événements et un parcours diplomatique. Tatiana allie une connaissance approfondie de la culture française et du marché du mariage à une sensibilité naturelle envers la clientèle russophone, et à un regard international nourri des codes du mariage européens et anglo-américains.',
    quote: 'Organiser un mariage, ce n’est pas assister : c’est répondre du résultat final.',
    expEyebrow: 'Notre expertise',
    items: [
      ['Organisation', 'Une organisation fluide et sur mesure, de la première idée au moindre détail.'],
      ['Direction artistique', 'Concept de mariage personnalisé, scénographie, décoration et même production.'],
      ['Maître de cérémonie', 'Une animation professionnelle et multilingue qui réunit invités, cultures et traditions.'],
    ],
    team: 'Notre équipe',
    teamText: 'Une équipe de professionnels de confiance, choisis avec soin, à vos côtés en France.',
    teamAlt: 'L’équipe d’Agence Chance devant un château français',
  },
  ru: {
    lead: 'Агентство по организации свадеб для интернациональных пар, которые празднуют во Франции.',
    title: 'Татьяна Шанс',
    sub: 'Татьяна Бальдюк — основательница Agence Chance',
    text: '23 года во Франции, 14 лет в организации мероприятий и дипломатический опыт. Татьяна сочетает глубокое понимание французской культуры и свадебного рынка с естественной чуткостью к русскоязычным клиентам и международным взглядом, сформированным европейскими и англо-американскими свадебными традициями.',
    quote: 'Организация свадьбы — это не помощь, а ответственность за конечный результат.',
    expEyebrow: 'Наша экспертиза',
    items: [
      ['Организация', 'Безупречная организация под ключ — от первой идеи до последней детали.'],
      ['Арт-дирекшн', 'Индивидуальная концепция свадьбы, сценография, декор и даже продакшн.'],
      ['Ведущий на свадьбу', 'Профессиональный многоязычный ведущий, который объединит гостей, культуры и традиции.'],
    ],
    team: 'Наша команда',
    teamText: 'Тщательно подобранная команда проверенных профессионалов рядом с вами во Франции.',
    teamAlt: 'Команда Agence Chance перед французским шато',
  },
} as const;

const icons = ['cloche', 'fan', 'mic'] as const;
const links = [ROUTES.planning, undefined, ROUTES.host];

export const about: PageData = {
  hero: {
    image: 'about-hero-tatiana',
    position: '62% 30%',
    mobileImage: 'about-hero-tatiana',
    mobilePosition: '64% 40%',
    align: 'center',
    en: { title: '<span class="hero__brand">Agence Chance</span> <span class="hero__line">About us</span>' },
    fr: { title: '<span class="hero__brand">Agence Chance</span> <span class="hero__line">À propos de nous</span>' },
    ru: { title: '<span class="hero__brand">Agence Chance</span> <span class="hero__line">О нас</span>' },
  },
  blocks: (l: Lang): Block[] => {
    const c = t[l];
    return [
      { t: 'intro', eyebrow: 'Agence Chance', text: `<p>${c.lead}</p>` },
      { t: 'intro', title: c.title, sub: c.sub, text: `<p>${c.text}</p>`, tone: 'ivory' },
      { t: 'quote', text: c.quote, cite: c.title },
      {
        t: 'icons', eyebrow: c.expEyebrow, tone: 'ivory',
        items: c.items.map(([title, text], i) => ({ icon: icons[i], title, text, href: links[i]?.[l] })),
      },
      { t: 'intro', title: c.team, text: `<p>${c.teamText}</p>` },
      { t: 'full', image: 'about-team', alt: c.teamAlt, position: '50% 70%', natural: true },
    ];
  },
};
