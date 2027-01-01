import { type Lang } from '../../i18n';
import type { Block, PageData } from '../../lib/blocks';
import { feeBlock } from './home';

/** Full wedding planning: photo hero, six planning areas with icons, agency fee, in-house extras as tiles, budget recommendation. */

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
      ['Timeline', 'Planning and structuring the wedding day / wedding weekend timeline, down to the finest detail.'],
      ['Coordination', 'Full on-site execution with a minimum of two coordinators on the wedding day.'],
    ],
    creative: {
      title: 'Creative direction',
      text: 'A distinctive creative vision for your wedding, developed and translated into a cohesive visual and experiential concept.',
      list: ['Personalised wedding concept', 'Moodboard and visual references', 'Floor plans and spatial layouts', 'Design and styling (décor, rentals, florals, etc.)', 'Event storyline and scenography'],
      badge: 'Included in the full wedding planning service',
      alt: 'Couple playing chess in an elegant salon',
    },
    feeNote: 'The fee applies only to the elements we plan and coordinate, such as the venue, catering, rentals, design and production. Personal expenses, including wedding attire and rings, are excluded.',
    inhouse: {
      title: 'In-house services',
      lead: 'Additional services available through our in-house team and trusted specialists.',
      items: [
        ['Wedding Identity & Stationery', 'Bespoke wedding identity, invitations and personalised printed details.', 'Wedding invitation suite with a monogram, silk ribbon and wax seal'],
        ['Floral & Event Design', 'Floral arrangements, table styling, décor and decorative installations.', 'Outdoor wedding table with white flowers and tall candles'],
        ['Event Production & Entertainment', 'Technical production, lighting, sound, staging, music and live entertainment.', 'Live musicians with a saxophone and guitar in front of a château'],
      ],
    },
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
      ['Planning', 'Élaboration du déroulé de la journée ou du week-end de mariage, dans les moindres détails.'],
      ['Coordination', 'Une coordination complète sur place, avec au moins deux coordinateurs le jour du mariage.'],
    ],
    creative: {
      title: 'Direction créative',
      text: 'Une vision créative singulière pour votre mariage, déclinée en un concept cohérent, aussi bien visuel que vécu.',
      list: ['Concept de mariage personnalisé', 'Moodboard et références visuelles', 'Plans d’implantation et aménagement des espaces', 'Design et stylisme (décor, location de mobilier, fleurs, etc.)', 'Fil conducteur et scénographie de l’événement'],
      badge: 'Inclus dans l’organisation complète du mariage',
      alt: 'Couple jouant aux échecs dans un salon élégant',
    },
    feeNote: 'Nos honoraires s’appliquent uniquement aux postes que nous organisons et coordonnons : lieu, traiteur, location de matériel, décoration, production, etc. Les dépenses personnelles, notamment les tenues et les alliances, ne sont pas prises en compte.',
    inhouse: {
      title: 'Nos services internes',
      lead: 'Des services complémentaires assurés par notre équipe et des spécialistes de confiance.',
      items: [
        ['Identité visuelle & papeterie', 'Identité de mariage sur mesure, invitations et imprimés personnalisés.', 'Faire-part de mariage avec monogramme, ruban de soie et sceau de cire'],
        ['Fleurs & décoration', 'Compositions florales, art de la table, décor et installations décoratives.', 'Table de mariage en plein air avec fleurs blanches et longues bougies'],
        ['Production & animation', 'Production technique, lumière, son, scène, musique et spectacles live.', 'Musiciens avec saxophone et guitare devant un château'],
      ],
    },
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
      ['Тайминг', 'Планирование свадебного дня или уикенда до мельчайших деталей.'],
      ['Координация', 'Полная координация на месте: в день свадьбы работают минимум два координатора.'],
    ],
    creative: {
      title: 'Креативная концепция',
      text: 'Неповторимый творческий замысел вашей свадьбы, воплощённый в цельной концепции: от визуального образа до впечатлений гостей.',
      list: ['Индивидуальная концепция свадьбы', 'Мудборд и визуальные референсы', 'Планы рассадки и зонирование пространства', 'Дизайн и стилистика (декор, аренда мебели и посуды, флористика и т. д.)', 'Сценарий и сценография праздника'],
      badge: 'Входит в организацию свадьбы под ключ',
      alt: 'Пара играет в шахматы в элегантном салоне',
    },
    feeNote: 'Гонорар рассчитывается только от того, что мы организуем и координируем: площадка, кейтеринг, аренда, декор, продакшн и т. д. Личные расходы, включая наряды и кольца, не учитываются.',
    inhouse: {
      title: 'Услуги команды',
      lead: 'Дополнительные услуги, которые выполняют наша команда и проверенные специалисты.',
      items: [
        ['Айдентика и полиграфия', 'Индивидуальный стиль свадьбы, приглашения и персональная полиграфия.', 'Свадебные приглашения с монограммой, шёлковой лентой и сургучной печатью'],
        ['Флористика и декор', 'Цветочные композиции, сервировка, декор и декоративные инсталляции.', 'Свадебный стол на открытом воздухе с белыми цветами и высокими свечами'],
        ['Продакшн и развлечения', 'Техническое обеспечение, свет, звук, сцена, музыка и живые выступления.', 'Музыканты с саксофоном и гитарой на фоне замка'],
      ],
    },
    budgetTitle: 'Рекомендуемый <em>бюджет</em>',
    budget: [['<small>от</small> 60 000 €', 'однодневная свадьба'], ['<small>от</small> 100 000 €', 'свадебный уикенд']],
    budgetNote: 'Без учёта нарядов и колец',
  },
} as const;

const planIcons = ['euro', 'pin', 'cloche', 'people', 'calendar', 'clipboard'] as const;
const inhouseImages = ['planning-inhouse-stationery', 'planning-inhouse-floral', 'planning-inhouse-music'];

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
    const { eyebrow, title, price, min } = feeBlock(l) as Extract<Block, { t: 'pricing' }>;
    return [
      { t: 'intro', text: `<p>${c.intro}</p>` },
      { t: 'icons', eyebrow: c.planEyebrow, tone: 'ivory', items: c.plan.map(([title, text], i) => ({ icon: planIcons[i], title, text })) },
      { t: 'split', heading: c.creative.title, image: 'planning-creative-chess', alt: c.creative.alt, ratio: 'land', lead: c.creative.text, list: c.creative.list, badge: c.creative.badge, tone: 'paper' },
      { t: 'pricing', eyebrow, title, price, min, text: [c.feeNote], tone: 'sand' },
      { t: 'tiles', heading: c.inhouse.title, lead: c.inhouse.lead, tone: 'paper', items: c.inhouse.items.map(([title, text, alt], i) => ({ title, text, alt, image: inhouseImages[i] })) },
      { t: 'stats', title: c.budgetTitle, items: c.budget.map(([value, label]) => ({ value, label })), note: c.budgetNote, tone: 'sand' },
    ];
  },
};
