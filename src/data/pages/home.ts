import { ROUTES, type Lang } from '../../i18n';
import type { Block, PageData } from '../../lib/blocks';

const r = (k: keyof typeof ROUTES, l: Lang) => ROUTES[k][l];

/** Agency fee block, shared by the home and destination pages. */
export const feeBlock = (l: Lang): Block => ({
  t: 'pricing',
  eyebrow: ({ en: 'Prices', fr: 'Tarifs', ru: 'Цены' } as const)[l],
  title: ({ en: 'Agency <em>fee</em>', fr: 'Nos <em>honoraires</em>', ru: 'Гонорар <em>агентства</em>' } as const)[l],
  price: ({
    en: '10% <small>of the overall wedding budget</small>',
    fr: '10 % <small>du budget global du mariage</small>',
    ru: '10 % <small>от общего бюджета свадьбы</small>',
  } as const)[l],
  text: [({
    en: 'Our wedding planning services are designed for premium celebrations in France. We recommend a budget starting at €60,000 for a one-day wedding and €100,000 for a wedding weekend, excluding attire and rings.',
    fr: 'Nos prestations de wedding planning sont pensées pour des célébrations haut de gamme en France. Nous recommandons un budget à partir de 60 000 € pour un mariage d’une journée et de 100 000 € pour un week-end de mariage, hors tenues et alliances.',
    ru: 'Наши услуги по организации свадеб рассчитаны на премиальные торжества во Франции. Мы рекомендуем бюджет от 60 000 € для однодневной свадьбы и от 100 000 € для свадебного уикенда без учёта нарядов и колец.',
  } as const)[l]],
  cta: {
    label: ({ en: 'See the detailed description of our services', fr: 'Voir le détail de nos services', ru: 'Подробнее о наших услугах' } as const)[l],
    href: ROUTES.planning[l],
  },
});

type WhyItem = { title: string; text: string; tags?: string[]; stats?: { value: string; label: string }[] };
const WHY_ICONS = ['globe', 'chateau', 'cloche', 'mark'] as const;
const WHY_IMAGES = ['why-multicultural', 'why-french-market', 'why-turnkey', 'why-responsibility'];
const WHY: Record<Lang, WhyItem[]> = {
  en: [
    {
      title: 'Multicultural Expertise',
      text: 'We bridge cultures, languages and traditions, connecting couples, vendors and guests to ensure everyone feels comfortable and understood — throughout the planning process and on the wedding day.',
      tags: ['French', 'English', 'Russian', 'German'],
    },
    {
      title: 'French Market Experience',
      text: 'With 14 years of experience in event planning in France, we offer an in-depth understanding of the local market, alongside a carefully curated network of exceptional venues and trusted wedding professionals.',
      stats: [{ value: '14', label: 'years of experience' }, { value: '20+', label: 'exceptional venues' }, { value: '50+', label: 'trusted vendors' }],
    },
    {
      title: 'Turnkey Approach',
      text: 'We lead the entire process, from the initial idea and concept development to vendor selection and budget management, ensuring every element works together to deliver a harmonious final result.',
      tags: ['Planning', 'Art direction', 'Scenography', 'Decoration', 'Hosting', 'Coordination'],
    },
    {
      title: 'Responsibility & Peace of Mind',
      text: 'Wedding planning is not simply about assistance — it is about taking responsibility for the final result. We coordinate the entire process, bring together trusted professionals and oversee every detail, giving you peace of mind and confidence that your wedding in France is in safe hands, even when planning from abroad.',
    },
  ],
  fr: [
    {
      title: 'Expertise multiculturelle',
      text: 'Nous faisons le lien entre les cultures, les langues et les traditions, en réunissant mariés, prestataires et invités pour que chacun se sente à l’aise et compris — tout au long de la préparation comme le jour du mariage.',
      tags: ['Français', 'Anglais', 'Russe', 'Allemand'],
    },
    {
      title: 'Connaissance du marché français',
      text: 'Forts de 14 ans d’expérience dans l’événementiel en France, nous connaissons en profondeur le marché local et nous appuyons sur un réseau soigneusement choisi de lieux d’exception et de prestataires de confiance.',
      stats: [{ value: '14', label: 'ans d’expérience' }, { value: '20+', label: 'lieux d’exception' }, { value: '50+', label: 'prestataires de confiance' }],
    },
    {
      title: 'Une approche clé en main',
      text: 'Nous pilotons l’ensemble du projet, de l’idée initiale et de la conception au choix des prestataires et à la gestion du budget, pour que chaque élément s’accorde et donne un résultat final harmonieux.',
      tags: ['Organisation', 'Direction artistique', 'Scénographie', 'Décoration', 'Animation', 'Coordination'],
    },
    {
      title: 'Responsabilité & sérénité',
      text: 'Organiser un mariage, ce n’est pas seulement accompagner : c’est assumer la responsabilité du résultat final. Nous coordonnons l’ensemble du projet, réunissons des professionnels de confiance et veillons à chaque détail, pour que vous sachiez votre mariage en France entre de bonnes mains, même en le préparant depuis l’étranger.',
    },
  ],
  ru: [
    {
      title: 'Мультикультурная экспертиза',
      text: 'Мы соединяем культуры, языки и традиции, выстраивая общение между парой, подрядчиками и гостями, чтобы всем было комфортно и все понимали друг друга — и во время подготовки, и в день свадьбы.',
      tags: ['Французский', 'Английский', 'Русский', 'Немецкий'],
    },
    {
      title: 'Знание французского рынка',
      text: '14 лет опыта в организации мероприятий во Франции — это глубокое понимание местного рынка и тщательно отобранная сеть исключительных площадок и проверенных свадебных профессионалов.',
      stats: [{ value: '14', label: 'лет опыта' }, { value: '20+', label: 'исключительных площадок' }, { value: '50+', label: 'проверенных подрядчиков' }],
    },
    {
      title: 'Подход «под ключ»',
      text: 'Мы ведём весь процесс — от первоначальной идеи и разработки концепции до выбора подрядчиков и управления бюджетом, — чтобы все элементы складывались в гармоничный результат.',
      tags: ['Планирование', 'Арт-дирекшн', 'Сценография', 'Декор', 'Ведение', 'Координация'],
    },
    {
      title: 'Ответственность и спокойствие',
      text: 'Организация свадьбы — это не просто помощь, а ответственность за конечный результат. Мы координируем весь процесс, собираем команду проверенных профессионалов и следим за каждой деталью, чтобы вы были спокойны и уверены: ваша свадьба во Франции в надёжных руках, даже если вы готовитесь к ней из-за границы.',
    },
  ],
};

export const home = {
  meta: {
    fr: { title: 'Agence Chance | Mariage en France clé en main', description: 'Organisation de mariage en France : Paris, Normandie, châteaux. Mariages multiculturels clé en main, en français, russe et anglais.' },
    en: { title: 'Agence Chance | Turnkey wedding planner in France', description: 'Wedding planning in France: Paris, Normandy, châteaux. Turnkey multicultural weddings in French, Russian and English.' },
    ru: { title: 'Agence Chance | Свадьба во Франции под ключ', description: 'Организация свадьбы во Франции: Париж, Нормандия, замки. Мультикультурные свадьбы под ключ на французском, русском и английском.' },
  },
  hero: {
    image: 'hero-home',
    position: '50% 40%',
    align: 'center',
    en: {
      title: '<span class="hero__brand">Agence Chance</span> <span class="hero__line">Wedding in France</span>',
      links: [
        { label: 'Destination wedding', href: ROUTES.destination.en },
        { label: 'Franco-Russian wedding', href: ROUTES.francoRussian.en },
      ],
    },
    fr: {
      title: '<span class="hero__brand">Agence Chance</span> <span class="hero__line">Mariage en France</span>',
      links: [
        { label: 'Destination wedding', href: ROUTES.destination.fr },
        { label: 'Mariage franco-russe', href: ROUTES.francoRussian.fr },
      ],
    },
    ru: {
      title: '<span class="hero__brand">Agence Chance</span> <span class="hero__line">Свадьба во Франции</span>',
      links: [
        { label: 'Destination wedding', href: ROUTES.destination.ru },
        { label: 'Франко-русская свадьба', href: ROUTES.francoRussian.ru },
      ],
    },
  },
  blocks: (l: Lang): Block[] => {
    const t = {
      fr: {
        introEyebrow: 'Agence Chance',
        intro: 'Agence de wedding planning pour les couples internationaux qui célèbrent leur mariage en France. Nous créons des mariages et des week-ends de destination wedding dans des châteaux d’exception et des lieux prestigieux, à Paris, en Normandie et au-delà, en anglais, en français et en russe.',
        founderEyebrow: 'La fondatrice',
        founderTitle: 'Tatiana <em>Chance</em>',
        founder: [
          '23 ans en France, 14 ans dans l’événementiel et un parcours dans la diplomatie. Tatiana allie une connaissance approfondie de la culture française et du marché du mariage à une sensibilité naturelle envers la clientèle russophone et à un regard international, nourri des codes du mariage européens et anglo-américains.',
          'Elle dirige personnellement chaque projet — et limite volontairement le nombre de mariages par an.',
        ],
        founderSub: 'Tatiana Balduc — fondatrice d’Agence Chance',
        servicesEyebrow: 'Nos services',
        servicesTitle: 'Trois façons de <em>vous accompagner</em>',
        services: [
          ['Organisation clé en main', 'Vous nous confiez votre histoire, nous orchestrons tout : concept, lieu, prestataires, jour J.', r('planning', l), '202510-polnoe-soprovozhdenie-1'],
          ['Maître de cérémonie & coordination', 'Vous organisez, nous conduisons la soirée en trois langues et tenons le timing du jour J.', r('host', l), '202601-cmi-7241'],
          ['Moments parisiens', 'Demande en mariage, mariage à deux, anniversaire : des formats intimes au cœur de Paris.', r('services', l) + '#paris', '202510-dm9a6853'],
        ],
        more: 'En savoir plus',
        quote: 'Les différences culturelles ne sont pas une contrainte, mais une <em>véritable richesse</em>.',
        whyEyebrow: 'Pourquoi nous',
        whyTitle: 'Ce que les couples <em>nous confient</em>',
        why: [
          ['Expertise multiculturelle', 'Nous connaissons les codes français et russophones et savons les accorder — du scénario à l’atmosphère.'],
          ['Lieux & équipe', 'Châteaux, adresses emblématiques et prestataires testés sur le terrain, dont des experts bilingues.'],
          ['Un seul interlocuteur', 'Une personne pilote tout le projet et en répond. Vous, vous profitez de chaque instant.'],
        ],
        forEyebrow: 'Pour qui',
        forTitle: 'Ici ou <em>à distance</em>',
        for: [
          ['Vous vivez en France', 'Couple franco-russe ou international, invités venus de plusieurs pays : une célébration où chacun comprend et participe.', r('planning', l), '202510-2-2'],
          ['Vous vivez à l’étranger', 'Destination wedding : nous organisons tout à distance, du choix du lieu à l’accueil de vos invités.', r('venues', l), '202510-img-7746-2'],
        ],
        venuesEyebrow: 'Lieux',
        venuesTitle: 'Notre <em>sélection</em>',
        venues: [
          ['Château de Bonnemare', 'Normandie · XVIe siècle', r('bonnemare', l), '202605-0016-resized'],
          ['Château Bouffémont', 'Aux portes de Paris', r('bouffemont', l), '202605-chateau-bouffemont-france-demi-s-design-333'],
          ['Château d’Aveny', 'Normandie · XVIIIe siècle', r('aveny', l), 'chateau-aveny-cover'],
        ],
        allVenues: 'Tous les lieux',
        weddingsEyebrow: 'Portfolio',
        weddingsTitle: 'Nos <em>mariages</em>',
        weddings: [
          ['Galina & Léo', 'Mariage franco-russe', r('galina', l), 'galina-leo-cover'],
          ['Boryslava & Benjamin', 'Mariage germano-ukrainien', r('boryslava', l), 'boryslava-benjamin-cover'],
          ['Clara & Kevin', 'Elopement en France', r('clara', l), 'portfolio-hero-clara-kevin'],
          ['Alla & Kirill', 'Destination wedding russe', r('alla', l), 'alla-kirill-cover'],
          ['Valeriia & David', 'Près de Paris', r('valeriia', l), 'valeriia-david-cover'],
          ['Ekaterina & Christoph', 'Château · 8 pays', r('ekaterina', l), 'ekaterina-christoph-cover'],
          ['Maria & André', 'Château de Bonnemare', r('maria', l), '202601-9p4a9802-resized'],
          ['Jasmine & Ramil', 'Paris · Années folles', r('jasmine', l), '202510-1h2a5475'],
          ['Veronika & Mohammed', 'Normandie', r('veronica', l), '202510-verhnyaya-2-1'],
        ],
        stepsEyebrow: 'Comment ça se passe',
        stepsTitle: 'Simple, <em>dès le premier échange</em>',
        steps: [
          ['Consultation en ligne', '30 à 45 minutes pour parler de votre projet, de vos envies et du format.'],
          ['Proposition détaillée', 'Vous recevez notre proposition de collaboration, claire et chiffrée.'],
          ['Préparation', 'Lieu, prestataires, scénario, invités : chaque étape est structurée et suivie.'],
          ['Le jour J', 'Nous coordonnons tout sur place. Vous vivez votre journée.'],
        ],
        ctaTitle: 'Parlons de <em>votre mariage</em>',
        ctaText: 'Paris, Normandie, partout en France.',
        ctaBtn: 'Prendre rendez-vous',
      },
      en: {
        introEyebrow: 'Agence Chance',
        intro: 'A wedding planning agency for international couples celebrating in France. We create weddings and destination wedding weekends in exceptional châteaux and prestigious venues across Paris, Normandy and beyond, in English, French and Russian.',
        founderEyebrow: 'The founder',
        founderTitle: 'Tatiana <em>Chance</em>',
        founder: [
          '23 years in France, 14 years in event planning, and a diplomatic background. Tatiana combines an in-depth understanding of French culture and the wedding market with a natural sensitivity to Russian-speaking clients and an international perspective shaped by European and Anglo-American wedding codes.',
          'She personally leads every project — and deliberately limits the number of weddings each year.',
        ],
        founderSub: 'Tatiana Balduc — Founder of Agence Chance',
        servicesEyebrow: 'Our services',
        servicesTitle: 'Three ways <em>we can help</em>',
        services: [
          ['Full wedding planning', 'You tell us your story, we orchestrate everything: concept, venue, vendors, the day itself.', r('planning', l), '202510-polnoe-soprovozhdenie-1'],
          ['Wedding host & coordination', 'You plan, we lead the evening in three languages and keep the day on time.', r('host', l), '202601-cmi-7241'],
          ['Parisian moments', 'Proposal, wedding for two, anniversary: intimate formats in the heart of Paris.', r('services', l) + '#paris', '202510-dm9a6853'],
        ],
        more: 'Learn more',
        quote: 'Cultural differences are not a constraint, but a <em>true richness</em>.',
        whyEyebrow: 'Why us',
        whyTitle: 'Why couples <em>choose us</em>',
        why: [
          ['Multicultural expertise', 'We know French and Russian-speaking codes and how to bring them together — from the script to the atmosphere.'],
          ['Venues & team', 'Châteaux, iconic addresses and field-tested vendors, including bilingual experts.'],
          ['One point of contact', 'One person runs the whole project and is accountable for it. You simply enjoy every moment.'],
        ],
        forEyebrow: 'Who we work with',
        forTitle: 'Here or <em>from afar</em>',
        for: [
          ['You live in France', 'French-Russian or international couple, guests from several countries: a celebration everyone understands and shares.', r('planning', l), '202510-2-2'],
          ['You live abroad', 'Destination wedding: we organise everything remotely, from choosing the venue to welcoming your guests.', r('venues', l), '202510-img-7746-2'],
        ],
        venuesEyebrow: 'Venues',
        venuesTitle: 'Our <em>selection</em>',
        venues: [
          ['Château de Bonnemare', 'Normandy · 16th century', r('bonnemare', l), '202605-0016-resized'],
          ['Château Bouffémont', 'At the gates of Paris', r('bouffemont', l), '202605-chateau-bouffemont-france-demi-s-design-333'],
          ['Château d’Aveny', 'Normandy · 18th century', r('aveny', l), 'chateau-aveny-cover'],
        ],
        allVenues: 'All venues',
        weddingsEyebrow: 'Portfolio',
        weddingsTitle: 'Our <em>weddings</em>',
        weddings: [
          ['Galina & Léo', 'Franco-Russian wedding', r('galina', l), 'galina-leo-cover'],
          ['Boryslava & Benjamin', 'German-Ukrainian wedding', r('boryslava', l), 'boryslava-benjamin-cover'],
          ['Clara & Kevin', 'French elopement', r('clara', l), 'portfolio-hero-clara-kevin'],
          ['Alla & Kirill', 'Russian destination wedding', r('alla', l), 'alla-kirill-cover'],
          ['Valeriia & David', 'Near Paris', r('valeriia', l), 'valeriia-david-cover'],
          ['Ekaterina & Christoph', 'Château · 8 countries', r('ekaterina', l), 'ekaterina-christoph-cover'],
          ['Maria & André', 'Château de Bonnemare', r('maria', l), '202601-9p4a9802-resized'],
          ['Jasmine & Ramil', 'Paris · Roaring Twenties', r('jasmine', l), '202510-1h2a5475'],
          ['Veronika & Mohammed', 'Normandy', r('veronica', l), '202510-verhnyaya-2-1'],
        ],
        stepsEyebrow: 'How it works',
        stepsTitle: 'Simple, <em>from the first call</em>',
        steps: [
          ['Online consultation', '30–45 minutes to talk about your project, your wishes and the format.'],
          ['Detailed proposal', 'You receive a clear, fully priced proposal.'],
          ['Preparation', 'Venue, vendors, script, guests: every step is structured and followed.'],
          ['The day', 'We coordinate everything on site. You live your day.'],
        ],
        ctaTitle: 'Let’s talk about <em>your wedding</em>',
        ctaText: 'Paris, Normandy, anywhere in France.',
        ctaBtn: 'Get in touch',
      },
      ru: {
        introEyebrow: 'Agence Chance',
        intro: 'Свадебное агентство для международных пар, которые празднуют свадьбу во Франции. Мы организуем свадьбы и свадебные выходные в формате destination wedding в великолепных замках и на престижных площадках Парижа, Нормандии и других регионов — на английском, французском и русском языках.',
        founderEyebrow: 'Основательница',
        founderTitle: 'Татьяна <em>Шанс</em>',
        founder: [
          '23 года во Франции, 14 лет в организации мероприятий и дипломатический опыт. Татьяна сочетает глубокое понимание французской культуры и свадебного рынка с природной чуткостью к русскоязычным клиентам и международным взглядом, сформированным европейскими и англо-американскими свадебными традициями.',
          'Она лично ведёт каждый проект — и сознательно ограничивает число свадеб в год.',
        ],
        founderSub: 'Татьяна Бальдюк — основательница Agence Chance',
        servicesEyebrow: 'Услуги',
        servicesTitle: 'Три формата <em>сопровождения</em>',
        services: [
          ['Свадьба под ключ', 'Вы рассказываете свою историю — мы берём на себя всё: концепцию, площадку, подрядчиков, день свадьбы.', r('planning', l), '202510-polnoe-soprovozhdenie-1'],
          ['Ведущий и координация', 'Вы готовите свадьбу сами, а мы ведём вечер на трёх языках и держим тайминг дня.', r('host', l), '202601-cmi-7241'],
          ['Парижские моменты', 'Предложение руки и сердца, свадьба для двоих, годовщина — камерные форматы в сердце Парижа.', r('services', l) + '#paris', '202510-dm9a6853'],
        ],
        more: 'Подробнее',
        quote: 'Культурные различия — не препятствие, а <em>настоящее богатство</em>.',
        whyEyebrow: 'Почему мы',
        whyTitle: 'Почему пары <em>выбирают нас</em>',
        why: [
          ['Мультикультурная экспертиза', 'Мы знаем французские и русские традиции и умеем гармонично их соединить — от сценария до атмосферы.'],
          ['Площадки и команда', 'Замки, знаковые места Франции и проверенные подрядчики, в том числе двуязычные.'],
          ['Один ответственный', 'Весь проект ведёт и отвечает за результат один человек. А вы просто наслаждаетесь каждым моментом.'],
        ],
        forEyebrow: 'Для кого',
        forTitle: 'Во Франции или <em>на расстоянии</em>',
        for: [
          ['Вы живёте во Франции', 'Франко-русская или международная пара, гости из разных стран: праздник, который понятен каждому.', r('planning', l), '202510-2-2'],
          ['Вы живёте за границей', 'Destination wedding: организуем всё дистанционно — от выбора площадки до встречи гостей.', r('venues', l), '202510-img-7746-2'],
        ],
        venuesEyebrow: 'Площадки',
        venuesTitle: 'Наша <em>подборка</em>',
        venues: [
          ['Château de Bonnemare', 'Нормандия · XVI век', r('bonnemare', l), '202605-0016-resized'],
          ['Château Bouffémont', 'В 30 минутах от Парижа', r('bouffemont', l), '202605-chateau-bouffemont-france-demi-s-design-333'],
          ['Château d’Aveny', 'Нормандия · XVIII век', r('aveny', l), 'chateau-aveny-cover'],
        ],
        allVenues: 'Все площадки',
        weddingsEyebrow: 'Портфолио',
        weddingsTitle: 'Наши <em>свадьбы</em>',
        weddings: [
          ['Галина и Лео', 'Франко-русская свадьба', r('galina', l), 'galina-leo-cover'],
          ['Борислава и Бенджамин', 'Немецко-украинская свадьба', r('boryslava', l), 'boryslava-benjamin-cover'],
          ['Клара и Кевин', 'Elopement во Франции', r('clara', l), 'portfolio-hero-clara-kevin'],
          ['Алла и Кирилл', 'Русская destination wedding', r('alla', l), 'alla-kirill-cover'],
          ['Валерия и Давид', 'Под Парижем', r('valeriia', l), 'valeriia-david-cover'],
          ['Екатерина и Кристоф', 'Замок · 8 стран', r('ekaterina', l), 'ekaterina-christoph-cover'],
          ['Мария и Андрэ', 'Château de Bonnemare', r('maria', l), '202601-9p4a9802-resized'],
          ['Жасмин и Рамиль', 'Париж · «Ревущие двадцатые»', r('jasmine', l), '202510-1h2a5475'],
          ['Вероника и Мухаммед', 'Нормандия', r('veronica', l), '202510-verhnyaya-2-1'],
        ],
        stepsEyebrow: 'Как мы работаем',
        stepsTitle: 'Просто — <em>с первого звонка</em>',
        steps: [
          ['Онлайн-консультация', '30–45 минут, чтобы обсудить проект, ваши пожелания и формат.'],
          ['Подробное предложение', 'Вы получаете понятное предложение с расчётом стоимости.'],
          ['Подготовка', 'Площадка, подрядчики, сценарий, гости — каждый этап структурирован и под контролем.'],
          ['День свадьбы', 'Мы координируем всё на месте. Вы проживаете свой день.'],
        ],
        ctaTitle: 'Обсудим <em>вашу свадьбу</em>',
        ctaText: 'Париж, Нормандия, вся Франция.',
        ctaBtn: 'Связаться с нами',
      },
    }[l];

    return [
      { t: 'intro', eyebrow: t.introEyebrow, text: t.intro },
      {
        t: 'video', youtube: 'https://www.youtube.com/watch?v=PBzarYCaO1o', poster: 'video-presentation-2', tone: 'ivory',
        eyebrow: ({ en: 'Video presentation', fr: 'Présentation vidéo', ru: 'Видеопрезентация' } as const)[l],
      },
      {
        t: 'why',
        eyebrow: ({ en: 'Why choose', fr: 'Pourquoi choisir', ru: 'Почему выбирают' } as const)[l],
        title: 'Agence <em>Chance</em>',
        items: WHY[l].map((it, i) => ({ ...it, icon: WHY_ICONS[i], image: WHY_IMAGES[i] })),
        cta: { label: ({ en: 'More about us', fr: 'En savoir plus sur nous', ru: 'Подробнее о нас' } as const)[l], href: r('about', l) },
      },
      feeBlock(l),
      {
        t: 'carousel', eyebrow: t.weddingsEyebrow, title: t.weddingsTitle,
        items: t.weddings.map(([title, , href, image]) => ({ title, href, image })),
        label: ({ en: 'View the wedding', fr: 'Voir le mariage', ru: 'Смотреть свадьбу' } as const)[l],
        prev: ({ en: 'Previous', fr: 'Précédent', ru: 'Назад' } as const)[l],
        next: ({ en: 'Next', fr: 'Suivant', ru: 'Вперёд' } as const)[l],
      },
      { t: 'reviews' },
      {
        t: 'faq',
        eyebrow: 'FAQ',
        title: ({ en: 'Frequently asked <em>questions</em>', fr: 'Questions <em>fréquentes</em>', ru: 'Часто задаваемые <em>вопросы</em>' } as const)[l],
        items: ({
          en: [
            ['How do you tailor your wedding planning to international and multicultural couples?', '<p>We combine the French art de vivre, historic venues and gastronomic traditions with the couple’s cultural heritage and personal expectations. From meaningful traditions to multilingual guest support, we make sure everyone feels welcome and included.</p>'],
            ['In which languages do you work?', '<p>We provide full wedding planning support in English, French and Russian. German-speaking support is also available through our team. For ceremonies and entertainment, we can source specialists in other languages to suit your celebration.</p>'],
            ['Where in France do you organise weddings?', '<p>Our main areas of expertise are Paris and Normandy, but we organise weddings throughout France, travelling with our trusted team or selecting the right local professionals.</p>'],
            ['How much does a wedding in France cost?', '<p>For a premium wedding in France, we recommend budgeting €600–€1,000 per guest. A destination wedding weekend typically ranges from €1,000–€1,500 per guest.</p><p>As a guideline:</p><ul><li>One-day château wedding (100 guests): from €60,000.</li><li>Wedding weekend: from €100,000.</li></ul><p>Our full wedding planning fee is 10% of the overall wedding budget, excluding wedding attire, rings and travel expenses. We help you establish a realistic budget from the outset, either through our full planning service or an individual Roadmap Consultation.</p>'],
            ['How far in advance should we contact you?', '<p>For a wedding in France, 3 to 6 months is usually enough to create a beautiful celebration, subject to our availability and venue availability.</p><p>For destination wedding weekends, we recommend starting 12 to 18 months in advance to secure your preferred venue, plan one or two trips to France and organise the logistics for your guests.</p>'],
            ['Can you organise our wedding if we live abroad?', '<p>Absolutely. We manage the entire planning process remotely, from venue visits and vendor selection to creative direction, decoration, scenography and event production, keeping you informed at every stage.</p>'],
          ],
          fr: [
            ['Comment adaptez-vous l’organisation du mariage aux couples internationaux et multiculturels ?', '<p>Nous associons l’art de vivre à la française, les lieux chargés d’histoire et les traditions gastronomiques à l’héritage culturel du couple et à ses attentes. Des traditions qui ont du sens à l’accompagnement des invités dans plusieurs langues, nous veillons à ce que chacun se sente accueilli et inclus.</p>'],
            ['Dans quelles langues travaillez-vous ?', '<p>Nous assurons l’organisation complète du mariage en français, en anglais et en russe. Notre équipe peut également vous accompagner en allemand. Pour la cérémonie et les animations, nous pouvons trouver des intervenants dans d’autres langues selon votre célébration.</p>'],
            ['Dans quelles régions de France organisez-vous des mariages ?', '<p>Nos principaux terrains d’expertise sont Paris et la Normandie, mais nous organisons des mariages partout en France, en nous déplaçant avec notre équipe de confiance ou en sélectionnant les bons professionnels sur place.</p>'],
            ['Combien coûte un mariage en France ?', '<p>Pour un mariage haut de gamme en France, nous recommandons de prévoir 600 à 1 000 € par invité. Un week-end de mariage à destination se situe généralement entre 1 000 et 1 500 € par invité.</p><p>À titre indicatif :</p><ul><li>Mariage d’une journée dans un château (100 invités) : à partir de 60 000 €.</li><li>Week-end de mariage : à partir de 100 000 €.</li></ul><p>Nos honoraires pour l’organisation complète représentent 10 % du budget global du mariage, hors tenues, alliances et frais de déplacement. Nous vous aidons à définir un budget réaliste dès le départ, dans le cadre de l’organisation complète ou d’une consultation individuelle « Roadmap ».</p>'],
            ['Combien de temps à l’avance faut-il vous contacter ?', '<p>Pour un mariage en France, 3 à 6 mois suffisent généralement pour créer une belle célébration, sous réserve de nos disponibilités et de celles du lieu.</p><p>Pour un week-end de mariage à destination, nous recommandons de commencer 12 à 18 mois à l’avance afin de réserver le lieu de vos rêves, de prévoir un ou deux séjours en France et d’organiser la logistique de vos invités.</p>'],
            ['Pouvez-vous organiser notre mariage si nous vivons à l’étranger ?', '<p>Absolument. Nous gérons toute la préparation à distance, des visites de lieux et du choix des prestataires à la direction artistique, à la décoration, à la scénographie et à la production de l’événement, en vous tenant informés à chaque étape.</p>'],
          ],
          ru: [
            ['Как вы подстраиваете организацию свадьбы под международные и мультикультурные пары?', '<p>Мы соединяем французский art de vivre, исторические площадки и гастрономические традиции с культурными корнями пары и её личными ожиданиями. От значимых традиций до сопровождения гостей на нескольких языках — мы делаем всё, чтобы каждый чувствовал себя желанным и вовлечённым.</p>'],
            ['На каких языках вы работаете?', '<p>Мы полностью ведём организацию свадьбы на русском, английском и французском. В нашей команде также можно получить поддержку на немецком. Для церемонии и развлекательной программы мы можем подобрать специалистов, говорящих на других языках, — под ваш праздник.</p>'],
            ['В каких регионах Франции вы организуете свадьбы?', '<p>Наша основная специализация — Париж и Нормандия, но мы организуем свадьбы по всей Франции: выезжаем с нашей проверенной командой или подбираем подходящих местных профессионалов.</p>'],
            ['Сколько стоит свадьба во Франции?', '<p>На премиальную свадьбу во Франции мы рекомендуем закладывать 600–1 000 € на гостя. Свадебные выходные (destination wedding) обычно обходятся в 1 000–1 500 € на гостя.</p><p>Для ориентира:</p><ul><li>однодневная свадьба в замке (100 гостей): от 60 000 €;</li><li>свадебные выходные: от 100 000 €.</li></ul><p>Гонорар за полную организацию свадьбы — 10 % от общего бюджета без учёта нарядов, колец и расходов на дорогу. Мы с самого начала помогаем определить реалистичный бюджет — в рамках полной организации или на индивидуальной консультации Roadmap.</p>'],
            ['За сколько времени до свадьбы к вам обращаться?', '<p>Для свадьбы во Франции обычно достаточно 3–6 месяцев, чтобы создать красивый праздник, — при условии, что у нас и у площадки есть свободные даты.</p><p>Для свадебных выходных (destination wedding) мы рекомендуем начинать подготовку за 12–18 месяцев: так можно забронировать желаемую площадку, запланировать одну-две поездки во Францию и организовать логистику для гостей.</p>'],
            ['Можете ли вы организовать нашу свадьбу, если мы живём за границей?', '<p>Конечно. Мы ведём всю подготовку удалённо — от осмотра площадок и выбора подрядчиков до креативной концепции, декора, сценографии и продакшна мероприятия — и держим вас в курсе на каждом этапе.</p>'],
          ],
        } as const)[l].map(([q, a]) => ({ q, a })),
      },
    ];
  },
} satisfies PageData;
