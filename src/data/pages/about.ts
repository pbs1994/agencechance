import type { Lang } from '../../i18n';
import type { Block, PageData } from '../../lib/blocks';

/** About us: founder portrait hero, Tatiana's introduction, full-bleed team photo. */
const t = {
  en: {
    title: 'Tatiana Chance',
    sub: 'Tatiana Balduc — Founder of Agence Chance',
    text: '23 years in France, 14 years in event planning, and a diplomatic background. Tatiana combines an in-depth understanding of French culture and the wedding market with a natural sensitivity to Russian-speaking clients and an international perspective shaped by European and Anglo-American wedding codes.',
    team: 'Our team',
    teamCite: 'A curated team of trusted professionals by your side in France',
    teamAlt: 'The Agence Chance team in front of a French château',
  },
  fr: {
    title: 'Tatiana Chance',
    sub: 'Tatiana Balduc — fondatrice d’Agence Chance',
    text: '23 ans en France, 14 ans dans l’organisation d’événements et un parcours diplomatique. Tatiana allie une connaissance approfondie de la culture française et du marché du mariage à une sensibilité naturelle envers la clientèle russophone, et à un regard international nourri des codes du mariage européens et anglo-américains.',
    team: 'Notre équipe',
    teamCite: 'Une équipe de professionnels de confiance à vos côtés en France',
    teamAlt: 'L’équipe d’Agence Chance devant un château français',
  },
  ru: {
    title: 'Татьяна Шанс',
    sub: 'Татьяна Бальдюк — основательница Agence Chance',
    text: '23 года во Франции, 14 лет в организации мероприятий и дипломатический опыт. Татьяна сочетает глубокое понимание французской культуры и свадебного рынка с естественной чуткостью к русскоязычным клиентам и международным взглядом, сформированным европейскими и англо-американскими свадебными традициями.',
    team: 'Наша команда',
    teamCite: 'Команда проверенных профессионалов рядом с вами во Франции',
    teamAlt: 'Команда Agence Chance перед французским шато',
  },
} as const;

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
      { t: 'intro', title: c.title, sub: c.sub, text: `<p>${c.text}</p>` },
      { t: 'intro', title: c.team, text: `<p>${c.teamCite}.</p>`, tone: 'ivory' },
      { t: 'full', image: 'about-team', alt: c.teamAlt, position: '50% 70%', natural: true },
    ];
  },
};
