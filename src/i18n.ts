/** Order matters: English is the default language, then French, then Russian. */
export const LANGS = ['en', 'fr', 'ru'] as const;
export const DEFAULT_LANG = 'en';
export type Lang = (typeof LANGS)[number];
export type T<V = string> = Record<Lang, V>;

export const LANG_NAME: T = { en: 'English', fr: 'Français', ru: 'Русский' };
export const LOCALE: T = { fr: 'fr_FR', en: 'en_US', ru: 'ru_RU' };
export const HTML_LANG: T = { fr: 'fr-FR', en: 'en-US', ru: 'ru-RU' };

/** Every non-blog page of the site, with its (legacy, SEO-preserved) URL per language. */
export const ROUTES = {
  home: { fr: '/fr/', en: '/en/', ru: '/ru/' },
  about: { fr: '/fr/a-propos-de-nous/', en: '/en/about-us/', ru: '/ru/about-us/' },
  planning: { fr: '/fr/organisation-complete-dun-mariage/', en: '/en/full-wedding-planning/', ru: '/ru/full-wedding-planning/' },
  coordination: { fr: '/fr/organisation-de-mariages/', en: '/en/wedding-coordination/', ru: '/ru/wedding-coordination/' },
  host: { fr: '/fr/animateur-de-mariage/', en: '/en/wedding-host/', ru: '/ru/wedding-host/' },
  vendors: { fr: '/fr/prestataires-de-mariage/', en: '/en/wedding-vendors/', ru: '/ru/wedding-vendors/' },
  proposal: { fr: '/fr/proposition-a-paris/', en: '/en/proposal-in-paris/', ru: '/ru/proposal-in-paris/' },
  forTwo: { fr: '/fr/un-mariage-a-deux/', en: '/en/wedding-for-two/', ru: '/ru/wedding-for-two/' },
  weekend: { fr: '/fr/week-end-a-paris/', en: '/en/weekend-in-paris/', ru: '/ru/weekend-paris/' },
  anniversary: { fr: '/fr/anniversaire-de-mariage/', en: '/en/wedding-anniversary/', ru: '/ru/wedding-anniversary/' },
  venues: { fr: '/fr/lieux-de-mariage-en-france/', en: '/en/wedding-venues-france/', ru: '/ru/wedding-venues-france/' },
  bonnemare: {
    fr: '/fr/lieux-de-mariage-en-france/chateau-de-bonnemare/',
    en: '/en/wedding-venues-france/chateau-de-bonnemare/',
    ru: '/ru/wedding-venues-france/chateau-de-bonnemare/',
  },
  bouffemont: {
    fr: '/fr/lieux-de-mariage-en-france/chateau-de-bouffemont/',
    en: '/en/wedding-venues-france/chateau-bouffemont/',
    ru: '/ru/wedding-venues-france/chateau-bouffemont/',
  },
  aveny: {
    fr: '/fr/lieux-de-mariage-en-france/chateau-d-aveny/',
    en: '/en/wedding-venues-france/chateau-d-aveny/',
    ru: '/ru/wedding-venues-france/chateau-d-aveny/',
  },
  destination: { fr: '/fr/destination-wedding-france/', en: '/en/destination-wedding-france/', ru: '/ru/destination-wedding-france/' },
  francoRussian: { fr: '/fr/mariage-franco-russe/', en: '/en/franco-russian-wedding/', ru: '/ru/franco-russian-wedding/' },
  portfolio: { fr: '/fr/portfolio/', en: '/en/portfolio/', ru: '/ru/portfolio/' },
  galina: { fr: '/fr/portfolio/galina-et-leo/', en: '/en/portfolio/galina-and-leo/', ru: '/ru/portfolio/galina-and-leo/' },
  boryslava: { fr: '/fr/portfolio/boryslava-et-benjamin/', en: '/en/portfolio/boryslava-and-benjamin/', ru: '/ru/portfolio/boryslava-and-benjamin/' },
  alla: { fr: '/fr/portfolio/alla-et-kirill/', en: '/en/portfolio/alla-and-kirill/', ru: '/ru/portfolio/alla-and-kirill/' },
  clara: { fr: '/fr/portfolio/clara-et-kevin/', en: '/en/portfolio/clara-and-kevin/', ru: '/ru/portfolio/clara-and-kevin/' },
  valeriia: { fr: '/fr/portfolio/valeriia-et-david/', en: '/en/portfolio/valeriia-and-david/', ru: '/ru/portfolio/valeriia-and-david/' },
  ekaterina: { fr: '/fr/portfolio/ekaterina-et-christoph/', en: '/en/portfolio/ekaterina-and-christoph/', ru: '/ru/portfolio/ekaterina-and-christoph/' },
  maria: { fr: '/fr/maria-et-andre/', en: '/en/maria-and-andre/', ru: '/ru/maria-and-andre/' },
  jasmine: { fr: '/fr/jasmine-ramil/', en: '/en/jasmine-ramil/', ru: '/ru/jasmine-ramil/' },
  veronica: { fr: '/fr/veronica-mohamed/', en: '/en/veronica-mohamed/', ru: '/ru/veronica-mohamed/' },
  blog: { fr: '/fr/blog/', en: '/en/blog/', ru: '/ru/blog/' },
  legal: { fr: '/fr/mentions-legales/', en: '/en/legal-notice/', ru: '/ru/mentions-legales/' },
  privacy: { fr: '/fr/rgpd/', en: '/en/gdpr/', ru: '/ru/rgpd/' },
  cookies: { fr: '/fr/cookies/', en: '/en/cookies/', ru: '/ru/cookies/' },
} satisfies Record<string, T>;
export type RouteKey = keyof typeof ROUTES;

export const BLOG_BASE: T = { fr: '/fr/blog/info/', en: '/en/blog/information/', ru: '/ru/blog/info/' };

export const CONTACT = {
  phone: '+33 7 57 53 24 91',
  phoneHref: 'tel:+33757532491',
  whatsapp: 'https://wa.me/33757532491',
  telegram: 'https://t.me/agencechance',
  email: 'contact@agencechance.com',
  instagram: 'https://instagram.com/agence.chance/',
  address: '231 rue Saint-Honoré, 75001 Paris',
};

export const UI = {
  nav: {
    fr: { about: 'Agence', services: 'Services', venues: 'Lieux', portfolio: 'Mariages', blog: 'Journal', contacts: 'Contact', menu: 'Menu', close: 'Fermer', prices: 'Tarifs', portfolioShort: 'Portfolio', contactUs: 'Nous contacter', language: 'Langue' },
    en: { about: 'Agency', services: 'Services', venues: 'Venues', portfolio: 'Weddings', blog: 'Journal', contacts: 'Contact', menu: 'Menu', close: 'Close', prices: 'Prices', portfolioShort: 'Portfolio', contactUs: 'Contact us', language: 'Language' },
    ru: { about: 'Агентство', services: 'Услуги', venues: 'Площадки', portfolio: 'Свадьбы', blog: 'Журнал', contacts: 'Контакты', menu: 'Меню', close: 'Закрыть', prices: 'Цены', portfolioShort: 'Портфолио', contactUs: 'Связаться', language: 'Язык' },
  },
  cta: {
    fr: { consult: 'Consultation', book: 'Réserver une consultation', talk: 'Parlons de votre mariage', more: 'Découvrir', read: 'Lire', all: 'Voir tout', back: 'Retour' },
    en: { consult: 'Consultation', book: 'Book a consultation', talk: 'Let’s talk about your wedding', more: 'Discover', read: 'Read', all: 'View all', back: 'Back' },
    ru: { consult: 'Консультация', book: 'Записаться на консультацию', talk: 'Обсудить вашу свадьбу', more: 'Подробнее', read: 'Читать', all: 'Смотреть все', back: 'Назад' },
  },
  footer: {
    fr: { tagline: 'Mariages multiculturels en France', rights: 'Tous droits réservés', legal: 'Mentions légales', privacy: 'RGPD', cookies: 'Cookies', follow: 'Suivez-nous', write: 'Écrivez-nous' },
    en: { tagline: 'Multicultural weddings in France', rights: 'All rights reserved', legal: 'Legal notice', privacy: 'GDPR', cookies: 'Cookies', follow: 'Follow us', write: 'Write to us' },
    ru: { tagline: 'Мультикультурные свадьбы во Франции', rights: 'Все права защищены', legal: 'Правовая информация', privacy: 'Конфиденциальность', cookies: 'Cookies', follow: 'Мы в соцсетях', write: 'Напишите нам' },
  },
  form: {
    fr: {
      title: 'Parlons de votre mariage',
      lead: 'Un premier échange en ligne de 30 à 45 minutes, puis nous vous envoyons une proposition détaillée.',
      name: 'Nom et prénom', email: 'E-mail', phone: 'Téléphone / WhatsApp', date: 'Date envisagée', guests: 'Nombre d’invités',
      place: 'Lieu ou région', message: 'Votre projet en quelques mots', consent: 'J’accepte que mes données soient utilisées pour être recontacté(e).',
      send: 'Envoyer la demande', sending: 'Envoi…', ok: 'Merci. Nous vous répondrons sous 24 heures.', error: 'Votre demande n’a pas pu être envoyée. Écrivez-nous sur WhatsApp ou par e-mail.',
      country: 'Pays de résidence', langGroom: 'Langues du marié', langBride: 'Langues de la mariée', langGuests: 'Langues des invités', budget: 'Budget estimé',
      budgetOpts: ['Choisir…', '60 000 – 100 000 €', '100 000 – 200 000 €', 'Plus de 200 000 €', 'Pas encore défini'],
      drawerLead: 'Où que vous soyez, nous vous répondons en français, en anglais ou en russe. Écrivez-nous directement ou parlez-nous de votre mariage.',
      formTitle: 'Votre mariage', close: 'Fermer',
      or: 'ou directement',
    },
    en: {
      title: 'Let’s talk about your wedding',
      lead: 'We start with a 30–45 minute online call, then send you a detailed proposal.',
      name: 'Full name', email: 'Email', phone: 'Phone / WhatsApp', date: 'Planned date', guests: 'Number of guests',
      place: 'Venue or region', message: 'Tell us a little about your plans', consent: 'I agree to my details being used to contact me.',
      send: 'Send request', sending: 'Sending…', ok: 'Thank you. We will get back to you within 24 hours.', error: 'Your request could not be sent. Please contact us on WhatsApp or by email.',
      country: 'Country of residence', langGroom: 'Groom’s languages', langBride: 'Bride’s languages', langGuests: 'Guests’ languages', budget: 'Estimated budget',
      budgetOpts: ['Select…', '€60,000 – 100,000', '€100,000 – 200,000', 'Over €200,000', 'Not decided yet'],
      drawerLead: 'Wherever you are, we answer in English, French or Russian. Write to us directly or tell us about your wedding.',
      formTitle: 'Your wedding', close: 'Close',
      or: 'or directly',
    },
    ru: {
      title: 'Расскажите о вашей свадьбе',
      lead: 'Первая встреча — онлайн, 30–45 минут. После неё вы получите подробное предложение.',
      name: 'Имя и фамилия', email: 'E-mail', phone: 'Телефон / WhatsApp', date: 'Планируемая дата', guests: 'Количество гостей',
      place: 'Площадка или регион', message: 'Несколько слов о вашей свадьбе', consent: 'Я согласен(на) на обработку данных для обратной связи.',
      send: 'Отправить заявку', sending: 'Отправка…', ok: 'Спасибо. Мы свяжемся с вами в течение 24 часов.', error: 'Не удалось отправить. Напишите нам в WhatsApp или на e-mail.',
      country: 'Страна проживания', langGroom: 'Языки жениха', langBride: 'Языки невесты', langGuests: 'Языки гостей', budget: 'Предполагаемый бюджет',
      budgetOpts: ['Выберите…', '60 000 – 100 000 €', '100 000 – 200 000 €', 'Более 200 000 €', 'Пока не определён'],
      drawerLead: 'Где бы вы ни находились, мы ответим на русском, французском или английском. Напишите нам напрямую или расскажите о вашей свадьбе.',
      formTitle: 'Ваша свадьба', close: 'Закрыть',
      or: 'или напрямую',
    },
  },
  blog: {
    fr: { title: 'Journal', lead: 'Tout ce qu’il faut savoir pour se marier en France', minutes: 'min de lecture', related: 'À lire aussi', updated: 'Mis à jour le' },
    en: { title: 'Journal', lead: 'All you need to know about weddings in France', minutes: 'min read', related: 'Read next', updated: 'Updated' },
    ru: { title: 'Журнал', lead: 'Всё, что нужно знать о свадьбе во Франции', minutes: 'мин чтения', related: 'Читайте также', updated: 'Обновлено' },
  },
} as const;

export const path = (key: RouteKey, lang: Lang) => ROUTES[key][lang];

/** Main menu: shared by the header menu and the footer so that both always match. */
export const MENU_FEATURED = ['destination', 'francoRussian'] as const;
export const MENU_MAIN = ['about', 'planning', 'venues', 'portfolio', 'blog'] as const;
export type MenuKey = (typeof MENU_FEATURED)[number] | (typeof MENU_MAIN)[number];
export const MENU_LABELS: Record<Lang, Record<MenuKey, string>> = {
  en: { destination: 'Destination Wedding Weekend', francoRussian: 'Franco-Russian Weddings', about: 'About Us', planning: 'Services', venues: 'Venues', portfolio: 'Portfolio', blog: 'Blog' },
  fr: { destination: 'Destination Wedding Weekend', francoRussian: 'Mariages franco-russes', about: 'À propos', planning: 'Services', venues: 'Lieux', portfolio: 'Portfolio', blog: 'Blog' },
  ru: { destination: 'Destination Wedding Weekend', francoRussian: 'Франко-русские свадьбы', about: 'О нас', planning: 'Услуги', venues: 'Площадки', portfolio: 'Портфолио', blog: 'Блог' },
};
