import { ROUTES, type Lang } from '../../i18n';
import type { Block, PageData } from '../../lib/blocks';
import { feeBlock } from './home';

/** Full wedding planning: photo hero, six planning areas with icons, agency fee, in-house extras as tiles, budget recommendation. */
const ul = (items: readonly string[]) => `<ul>${items.map((i) => `<li>${i}</li>`).join('')}</ul>`;

const t = {
  en: {
    hero: 'Full Wedding Planning',
    intro: 'Complete organisational and creative support for an exceptional wedding in France, thoughtfully rooted in French wedding traditions.',
    planEyebrow: 'Wedding management',
    plan: [
      ['Budget', 'Wedding budget development, allocation and management.'],
      ['Venue', 'Venue research, selection, negotiations and booking.'],
      ['Vendors', 'Selection, booking and management of trusted wedding professionals.'],
      ['Guests', 'Guest arrangements, accommodation and transport logistics.'],
      ['Coordination', 'Full on-site execution with a minimum of two coordinators on the wedding day.'],
      ['Timeline', 'Planning and structuring the wedding day / wedding weekend timeline, down to the finest detail.'],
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
    intro: 'Un accompagnement complet, de l’organisation à la création, pour un mariage d’exception en France, dans le respect des traditions françaises.',
    planEyebrow: 'Gestion du mariage',
    plan: [
      ['Budget', 'Élaboration, répartition et suivi du budget du mariage.'],
      ['Lieu', 'Recherche et sélection du lieu, négociation et réservation.'],
      ['Prestataires', 'Sélection, réservation et suivi de professionnels du mariage de confiance.'],
      ['Invités', 'Accueil des invités, hébergement et logistique des transports.'],
      ['Coordination', 'Une coordination complète sur place, avec au moins deux coordinateurs le jour du mariage.'],
      ['Planning', 'Élaboration du déroulé de la journée ou du week-end de mariage, dans les moindres détails.'],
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
    intro: 'Полное организационное и творческое сопровождение исключительной свадьбы во Франции, с уважением к французским свадебным традициям.',
    planEyebrow: 'Управление свадьбой',
    plan: [
      ['Бюджет', 'Составление, распределение и контроль свадебного бюджета.'],
      ['Площадка', 'Поиск и выбор площадки, переговоры и бронирование.'],
      ['Подрядчики', 'Подбор, бронирование и координация проверенных свадебных специалистов.'],
      ['Гости', 'Приём гостей, проживание и организация трансферов.'],
      ['Координация', 'Полная координация на месте: в день свадьбы работают минимум два координатора.'],
      ['Тайминг', 'Планирование свадебного дня или уикенда до мельчайших деталей.'],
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

const planIcons = ['euro', 'pin', 'cloche', 'people', 'clipboard', 'calendar'] as const;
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
