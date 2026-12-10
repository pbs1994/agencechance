import { ROUTES, type Lang } from '../../i18n';
import type { Block, PageData } from '../../lib/blocks';

/** About us: portrait hero, agency + founder + quote, three areas of expertise, full-bleed team photo. */
const t = {
  en: {
    lead: 'A wedding planning agency for international couples celebrating in France.',
    name: 'Tatiana <span>Chance</span>',
    aka: '(Татьяна Шанс, Бальдюк)',
    text: '20 years in France, 14 years in events. Three cultures and a deep understanding of French codes, as well as the high standards of English-speaking clients and the traditions of Russian-speaking guests — which helps to create harmonious multilingual celebrations.',
    quote: 'Wedding planning is not about assistance, it’s about responsibility for the final result.',
    expEyebrow: 'Our expertise',
    items: [
      ['Planning', 'A seamless, custom-made organisation from the first idea to the final detail.'],
      ['Art Direction', 'Personalised wedding concept, scenography, decoration and even production.'],
      ['Wedding Hosting', 'Professional, multilingual hosting to unite guests, cultures and traditions.'],
    ],
    teamTitle: 'Our Team',
    teamText: 'A curated team of trusted professionals by your side in France.',
    teamAlt: 'The Agence Chance team in front of a French château',
  },
  fr: {
    lead: 'Une agence d’organisation de mariages pour les couples internationaux qui célèbrent leur union en France.',
    name: 'Tatiana <span>Chance</span>',
    aka: '(Татьяна Шанс, Бальдюк)',
    text: '20 ans en France, 14 ans dans l’événementiel. Trois cultures et une connaissance fine des codes français, de l’exigence de la clientèle anglophone et des traditions des invités russophones — de quoi créer des célébrations multilingues harmonieuses.',
    quote: 'Organiser un mariage, ce n’est pas assister : c’est répondre du résultat final.',
    expEyebrow: 'Notre expertise',
    items: [
      ['Organisation', 'Une organisation fluide et sur mesure, de la première idée au moindre détail.'],
      ['Direction artistique', 'Concept de mariage personnalisé, scénographie, décoration et même production.'],
      ['Maître de cérémonie', 'Une animation professionnelle et multilingue qui réunit invités, cultures et traditions.'],
    ],
    teamTitle: 'Notre équipe',
    teamText: 'Une équipe de professionnels de confiance, à vos côtés en France.',
    teamAlt: 'L’équipe d’Agence Chance devant un château français',
  },
  ru: {
    lead: 'Агентство по организации свадеб для интернациональных пар, которые празднуют во Франции.',
    name: 'Татьяна <span>Шанс</span>',
    aka: '(Tatiana Chance, Бальдюк)',
    text: '20 лет во Франции, 14 лет в event-индустрии. Три культуры и глубокое понимание французских кодов, высоких требований англоязычных клиентов и традиций русскоязычных гостей — это помогает создавать гармоничные многоязычные праздники.',
    quote: 'Организация свадьбы — это не помощь, а ответственность за конечный результат.',
    expEyebrow: 'Наша экспертиза',
    items: [
      ['Организация', 'Безупречная организация под ключ — от первой идеи до последней детали.'],
      ['Арт-дирекшн', 'Индивидуальная концепция свадьбы, сценография, декор и даже продакшн.'],
      ['Ведущий на свадьбу', 'Профессиональный многоязычный ведущий, который объединит гостей, культуры и традиции.'],
    ],
    teamTitle: 'Наша команда',
    teamText: 'Команда проверенных профессионалов рядом с вами во Франции.',
    teamAlt: 'Команда Agence Chance перед французским шато',
  },
} as const;

const icons = ['cloche', 'fan', 'mic'] as const;
const links = [ROUTES.planning, undefined, ROUTES.host];

export const about: PageData = {
  hero: {
    image: 'about-hero-tatiana',
    position: '50% 35%',
    mobileImage: 'about-hero-tatiana',
    mobilePosition: '64% 40%',
    en: { title: '<span class="hero__line">Wedding Planner</span> <span class="hero__sig">Tatiana Chance</span>' },
    fr: { title: '<span class="hero__line">Organisatrice de mariage</span> <span class="hero__sig">Tatiana Chance</span>' },
    ru: { title: '<span class="hero__line">Организатор свадеб</span> <span class="hero__sig">Татьяна Шанс</span>' },
  },
  blocks: (l: Lang): Block[] => {
    const c = t[l];
    return [
      {
        t: 'founder', eyebrow: 'Agence Chance', lead: c.lead, name: c.name, aka: c.aka, text: c.text, quote: c.quote,
        expertise: { eyebrow: c.expEyebrow, items: c.items.map(([title, text], i) => ({ icon: icons[i], title, text, href: links[i]?.[l] })) },
      },
      { t: 'team', image: 'about-team', alt: c.teamAlt, title: c.teamTitle, text: c.teamText, position: '50% 75%' },
    ];
  },
};
