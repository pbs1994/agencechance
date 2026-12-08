import { ROUTES, type Lang } from '../../i18n';
import type { Block, PageData } from '../../lib/blocks';

/** Franco-Russian (multicultural) weddings: video first, then intro and the four must-haves. */
const t = {
  en: {
    eyebrow: 'Multicultural weddings',
    title: 'Franco-Russian <em>weddings</em>',
    intro: [
      'One of Agence Chance’s core specialisations is multicultural weddings in which at least one partner is Russian-speaking (originally from Ukraine, Russia, Belarus, Kazakhstan or elsewhere).',
      'We create a cultural bridge between couples, vendors and guests, bringing together different languages and traditions in a harmonious celebration where everyone — from family members to guests travelling from abroad — feels welcome and comfortable.',
    ],
    mustEyebrow: 'Our approach',
    mustTitle: 'The must-haves of a <em>multicultural wedding</em>',
    items: [
      ['French art de vivre', 'French Art de Vivre', 'We embrace the French art of celebration, drawing on its elegance, gastronomy and savoir-faire to create an authentic French wedding atmosphere. Our celebrations are primarily built around French venues, catering, décor and the traditional French reception style, providing an elegant French foundation for the wedding.'],
      ['Slavic traditions', 'Slavic Traditions', 'We thoughtfully incorporate touches of Slavic wedding traditions into the celebration, such as the traditional karavay ceremony or the veil ceremony. Each element is chosen to reflect the couple’s cultural heritage, create meaningful moments for their families and enrich the French foundation of the celebration.'],
      ['Wedding host', 'Wedding Host & Celebrant', 'Our master of ceremonies and wedding host brings both cultures together through multilingual hosting and translation in French, Russian and English. The host explains traditions, translates speeches, creates smooth transitions throughout the celebration and incorporates traditional wedding activities, making sure parents, family members and guests feel comfortable and included — even if they don’t speak French.'],
      ['Multilingual vendors', 'Multilingual Vendors', 'We work with a carefully selected network of wedding professionals who speak French, English and Russian. This makes communication smoother throughout the planning process and ensures that couples and their families feel understood and supported at every stage.'],
    ],
  },
  fr: {
    eyebrow: 'Mariages multiculturels',
    title: 'Mariage <em>franco-russe</em>',
    intro: [
      'L’une des grandes spécialités d’Agence Chance est le mariage multiculturel, lorsque l’un des futurs époux au moins est russophone (originaire d’Ukraine, de Russie, de Biélorussie, du Kazakhstan ou d’ailleurs).',
      'Nous créons un pont culturel entre les mariés, les prestataires et les invités, en réunissant différentes langues et traditions dans une célébration harmonieuse où chacun — des membres de la famille aux invités venus de l’étranger — se sent accueilli et à l’aise.',
    ],
    mustEyebrow: 'Notre approche',
    mustTitle: 'Les incontournables d’un <em>mariage multiculturel</em>',
    items: [
      ['Art de vivre à la française', 'L’art de vivre à la française', 'Nous puisons dans l’art de recevoir à la française, son élégance, sa gastronomie et son savoir-faire, pour créer une atmosphère de mariage authentiquement française. Nos célébrations s’articulent avant tout autour de lieux, de traiteurs et de décors français, ainsi que de la réception à la française, qui donnent au mariage un socle élégant.'],
      ['Traditions slaves', 'Les traditions slaves', 'Nous intégrons avec délicatesse des touches de traditions slaves, comme la cérémonie du karavaï ou celle du voile. Chaque élément est choisi pour refléter l’héritage culturel du couple, offrir des moments forts aux familles et enrichir le socle français de la célébration.'],
      ['Maître de cérémonie', 'Maître de cérémonie & officiant', 'Notre maître de cérémonie réunit les deux cultures grâce à une animation multilingue et à la traduction en français, en russe et en anglais. Les traditions sont expliquées, les discours traduits, les transitions restent fluides tout au long de la célébration et les animations traditionnelles trouvent leur place : parents, familles et invités se sentent à l’aise et impliqués, même sans parler français.'],
      ['Prestataires multilingues', 'Des prestataires multilingues', 'Nous travaillons avec un réseau de professionnels du mariage soigneusement sélectionnés, qui parlent français, anglais et russe. La communication est ainsi plus fluide tout au long de la préparation, et les mariés comme leurs familles se sentent compris et accompagnés à chaque étape.'],
    ],
  },
  ru: {
    eyebrow: 'Мультикультурные свадьбы',
    title: 'Франко-русская <em>свадьба</em>',
    intro: [
      'Одна из главных специализаций Agence Chance — мультикультурные свадьбы, где хотя бы один из партнёров русскоязычный (родом из Украины, России, Беларуси, Казахстана и других стран).',
      'Мы выстраиваем культурный мост между парой, подрядчиками и гостями, объединяя разные языки и традиции в гармоничный праздник, где каждому — от членов семьи до гостей, приехавших из-за границы, — легко и комфортно.',
    ],
    mustEyebrow: 'Наш подход',
    mustTitle: 'Главное в <em>мультикультурной свадьбе</em>',
    items: [
      ['Французский art de vivre', 'Французское искусство праздника', 'Мы опираемся на французское искусство праздника — его элегантность, гастрономию и мастерство, — чтобы создать подлинно французскую свадебную атмосферу. В основе наших праздников — французские площадки, кейтеринг, декор и традиционный французский формат банкета: элегантная французская основа свадьбы.'],
      ['Славянские традиции', 'Славянские традиции', 'Мы бережно добавляем в праздник элементы славянских свадебных традиций, например встречу с караваем или обряд снятия фаты. Каждый элемент выбираем так, чтобы он отражал культурные корни пары, дарил семьям значимые моменты и дополнял французскую основу праздника.'],
      ['Ведущий', 'Ведущий и церемониймейстер', 'Наш ведущий объединяет две культуры: ведёт праздник и переводит на французском, русском и английском. Ведущий объясняет традиции, переводит речи, связывает все части праздника и включает традиционные свадебные активности, чтобы родители, родственники и гости чувствовали себя комфортно и вовлечённо — даже если не говорят по-французски.'],
      ['Многоязычные подрядчики', 'Многоязычные подрядчики', 'Мы работаем с тщательно отобранной сетью свадебных профессионалов, которые говорят на французском, английском и русском. Это упрощает общение на всех этапах подготовки, а пара и их семьи чувствуют, что их понимают и поддерживают.'],
    ],
  },
} as const;

const ids = ['art-de-vivre', 'slavic-traditions', 'wedding-host', 'multilingual-vendors'];
const hostLink = { en: 'Discover our wedding host service', fr: 'Découvrir notre maître de cérémonie', ru: 'Подробнее о ведущем на свадьбу' } as const;
const images = ['fr-ru-art-de-vivre-2', 'fr-ru-slavic-traditions-3', 'fr-ru-wedding-host-3', 'fr-ru-multilingual-vendors-3'];
const offer = { en: 'Discover our <em>special offer</em>', fr: 'Découvrez notre <em>offre spéciale</em>', ru: 'Узнайте о нашем <em>специальном предложении</em>' } as const;

export const francoRussian: PageData = {
  meta: {
    en: { title: 'Franco-Russian wedding in France | Agence Chance', description: 'Franco-Russian and multicultural weddings in France: French art de vivre, Slavic traditions, a multilingual wedding host and vendors who speak French, English and Russian.' },
    fr: { title: 'Mariage franco-russe en France | Agence Chance', description: 'Mariages franco-russes et multiculturels en France : art de vivre à la française, traditions slaves, maître de cérémonie et prestataires en français, anglais et russe.' },
    ru: { title: 'Франко-русская свадьба во Франции | Agence Chance', description: 'Франко-русские и мультикультурные свадьбы во Франции: французский art de vivre, славянские традиции, ведущий и подрядчики, говорящие на французском, английском и русском.' },
  },
  image: 'fr-ru-hero-3',
  hero: {
    image: 'fr-ru-hero-3',
    position: '70% 5%',
    align: 'center',
    en: { title: '<span class="hero__brand">Agence Chance</span> <span class="hero__line">Franco-Russian weddings</span>' },
    fr: { title: '<span class="hero__brand">Agence Chance</span> <span class="hero__line">Mariages franco-russes</span>' },
    ru: { title: '<span class="hero__brand">Agence Chance</span> <span class="hero__line">Франко-русские свадьбы</span>' },
  },
  blocks: (l: Lang): Block[] => {
    const c = t[l];
    return [
      { t: 'intro', eyebrow: c.eyebrow, text: c.intro.map((p) => `<p>${p}</p>`).join('') },
      {
        t: 'pillars', eyebrow: c.mustEyebrow, title: c.mustTitle, tone: 'ivory',
        items: c.items.map(([label, title, text], i) => ({ id: ids[i], label, title, text: `<p>${text}</p>`, image: images[i], cta: ids[i] === 'wedding-host' ? { label: hostLink[l], href: ROUTES.host[l] } : undefined })),
      },
      { t: 'video', youtube: 'https://www.youtube.com/watch?v=nDkbvONIVek', poster: 'video-franco-russian-2', title: offer[l], tone: 'sand' },
    ];
  },
};
