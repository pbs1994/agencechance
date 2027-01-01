import { ROUTES, type Lang } from '../../i18n';
import type { Block, PageData } from '../../lib/blocks';
import { feeBlock } from './home';

/** Full wedding planning: photo hero, six planning areas with icons, agency fee, in-house extras as tiles, budget recommendation. */
const ul = (items: readonly string[]) => `<ul>${items.map((i) => `<li>${i}</li>`).join('')}</ul>`;

const t = {
  en: {
    hero: 'Full Wedding Planning',
    intro: 'We take care of every detail, from the first idea to the final celebration.',
    planEyebrow: 'Full wedding planning',
    plan: [
      ['Budget & Planning', 'Wedding budget development and management, planning strategy and overall project coordination.'],
      ['Venue & Vendor Selection', 'Selection of the venue and trusted wedding professionals, proposal review, negotiations and booking.'],
      ['Wedding Concept', 'Development of a wedding concept based on your references, reflecting your vision, priorities and budget.'],
      ['Guest & Logistics Management', 'Guest arrangements, accommodation and transport coordination, wedding weekend planning and practical logistics.'],
      ['Multilingual Coordination', 'Communication with vendors and guests in French, English and Russian, with multilingual support throughout the planning process.'],
      ['Wedding Day Management', 'Detailed event timeline, vendor supervision, on-site coordination and management of every key moment of the celebration.'],
    ],
    extrasEyebrow: 'In-house additional services',
    extras: [
      ['Art Direction', 'From €1,000', ul(['Personalised concept creation', 'Event identity (logo visualisation and zoning)', 'Selection and supervision of decoration and floristry', 'Scenography and event production', 'Technical direction', 'Wedding stationery'])],
      ['Wedding Celebrant', 'From €1,000', '<p>A personalised wedding ceremony led by our celebrant.</p>'],
      ['Wedding Host', 'From €2,000', '<p>Professional multilingual hosting in three languages: English, French and Russian.</p>'],
    ],
    alts: ['Bride holding a burgundy chrysanthemum', 'Wedding celebrant reading the ceremony in a château garden', 'Multilingual wedding host'],
    hostLink: 'Discover our wedding host service',
    budgetTitle: 'Our budget <em>recommendation</em>',
    budget: [['<small>From</small> €60,000', 'for a one-day wedding'], ['<small>From</small> €100,000', 'for a wedding weekend']],
    budgetNote: 'Excluding attire and rings',
  },
  fr: {
    hero: 'Organisation de mariage clé en main',
    intro: 'Nous prenons soin de chaque détail, de la première idée jusqu’à la célébration.',
    planEyebrow: 'Organisation complète du mariage',
    plan: [
      ['Budget & planification', 'Élaboration et gestion du budget, stratégie de planification et coordination globale du projet.'],
      ['Lieu & prestataires', 'Sélection du lieu et de prestataires de confiance, analyse des devis, négociation et réservation.'],
      ['Concept du mariage', 'Création d’un concept à partir de vos références, fidèle à votre vision, à vos priorités et à votre budget.'],
      ['Invités & logistique', 'Accueil des invités, coordination de l’hébergement et des transports, organisation du week-end de mariage et logistique pratique.'],
      ['Coordination multilingue', 'Échanges avec les prestataires et les invités en français, en anglais et en russe, avec un accompagnement multilingue tout au long de la préparation.'],
      ['Gestion du jour J', 'Déroulé détaillé, supervision des prestataires, coordination sur place et pilotage de chaque moment clé de la célébration.'],
    ],
    extrasEyebrow: 'Services complémentaires de l’agence',
    extras: [
      ['Direction artistique', 'À partir de 1 000 €', ul(['Création d’un concept personnalisé', 'Identité de l’événement (visualisation du logo et zoning)', 'Sélection et supervision de la décoration et de la floristerie', 'Scénographie et production événementielle', 'Direction technique', 'Papeterie de mariage'])],
      ['Officiante de cérémonie', 'À partir de 1 000 €', '<p>Une cérémonie laïque personnalisée pour votre mariage.</p>'],
      ['Maître de cérémonie', 'À partir de 2 000 €', '<p>Une animation professionnelle en trois langues : anglais, français et russe.</p>'],
    ],
    alts: ['Mariée tenant un chrysanthème bordeaux', 'Officiante lisant la cérémonie dans le jardin d’un château', 'Maître de cérémonie multilingue'],
    hostLink: 'Découvrir notre maître de cérémonie',
    budgetTitle: 'Notre recommandation <em>de budget</em>',
    budget: [['<small>À partir de</small> 60 000 €', 'pour un mariage d’une journée'], ['<small>À partir de</small> 100 000 €', 'pour un week-end de mariage']],
    budgetNote: 'Hors tenues et alliances',
  },
  ru: {
    hero: 'Свадьба под ключ',
    intro: 'Мы берём на себя каждую деталь — от первой идеи до самого праздника.',
    planEyebrow: 'Организация свадьбы под ключ',
    plan: [
      ['Бюджет и планирование', 'Разработка и ведение бюджета, стратегия подготовки и общая координация проекта.'],
      ['Выбор площадки и подрядчиков', 'Подбор площадки и проверенных свадебных специалистов, анализ предложений, переговоры и бронирование.'],
      ['Концепция свадьбы', 'Разработка концепции на основе ваших референсов — с учётом вашего видения, приоритетов и бюджета.'],
      ['Гости и логистика', 'Организация приёма гостей, координация проживания и трансферов, планирование свадебного уикенда и практическая логистика.'],
      ['Многоязычная координация', 'Общение с подрядчиками и гостями на французском, английском и русском — многоязычная поддержка на всех этапах подготовки.'],
      ['Управление днём свадьбы', 'Подробный тайминг, контроль подрядчиков, координация на месте и управление каждым ключевым моментом праздника.'],
    ],
    extrasEyebrow: 'Дополнительные услуги агентства',
    extras: [
      ['Арт-дирекшн', 'от 1 000 €', ul(['Создание индивидуальной концепции', 'Айдентика события (визуализация логотипа и зонирование)', 'Подбор и контроль декора и флористики', 'Сценография и ивент-продакшн', 'Техническая режиссура', 'Свадебная полиграфия'])],
      ['Выездная церемония', 'от 1 000 €', '<p>Индивидуальная выездная церемония для вашей свадьбы.</p>'],
      ['Ведущий на свадьбу', 'от 2 000 €', '<p>Профессиональный ведущий на трёх языках: английском, французском и русском.</p>'],
    ],
    alts: ['Невеста с бордовой хризантемой', 'Ведущая выездной церемонии в саду шато', 'Многоязычный ведущий на свадьбу'],
    hostLink: 'Подробнее о ведущем на свадьбу',
    budgetTitle: 'Рекомендуемый <em>бюджет</em>',
    budget: [['<small>от</small> 60 000 €', 'однодневная свадьба'], ['<small>от</small> 100 000 €', 'свадебный уикенд']],
    budgetNote: 'Без учёта нарядов и колец',
  },
} as const;

const planIcons = ['clipboard', 'pin', 'fan', 'people', 'chat', 'calendar'] as const;
const extraIds = ['art-direction', 'wedding-celebrant', 'wedding-host'];
const extraImages = ['planning-art-direction', 'planning-celebrant', 'fr-ru-wedding-host-3'];

export const planning: PageData = {
  image: 'planning-hero',
  hero: {
    image: 'planning-hero',
    position: '50% 30%',
    align: 'center',
    en: { title: `<span class="hero__brand">Agence Chance</span> <span class="hero__line">${t.en.hero}</span>` },
    fr: { title: `<span class="hero__brand">Agence Chance</span> <span class="hero__line">${t.fr.hero}</span>` },
    ru: { title: `<span class="hero__brand">Agence Chance</span> <span class="hero__line">${t.ru.hero}</span>` },
  },
  blocks: (l: Lang): Block[] => {
    const c = t[l];
    const { eyebrow, title, price } = feeBlock(l) as Extract<Block, { t: 'pricing' }>;
    return [
      { t: 'intro', text: `<p>${c.intro}</p>` },
      { t: 'icons', eyebrow: c.planEyebrow, tone: 'ivory', items: c.plan.map(([title, text], i) => ({ icon: planIcons[i], title, text })) },
      { t: 'pricing', eyebrow, title, price, tone: 'paper' },
      {
        t: 'pillars', eyebrow: c.extrasEyebrow, cols: 3, tone: 'ivory',
        items: c.extras.map(([label, from, text], i) => ({
          id: extraIds[i], label, sub: from, title: label, text, price: from, image: extraImages[i], alt: c.alts[i],
          cta: extraIds[i] === 'wedding-host' ? { label: c.hostLink, href: ROUTES.host[l] } : undefined,
        })),
      },
      { t: 'stats', title: c.budgetTitle, items: c.budget.map(([value, label]) => ({ value, label })), note: c.budgetNote, tone: 'sand' },
    ];
  },
};
