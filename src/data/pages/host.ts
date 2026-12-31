import { ROUTES, type Lang } from '../../i18n';
import type { Block, PageData } from '../../lib/blocks';

/** Wedding host: photo hero, languages + intro, why a host (icons), Tatiana with portrait, price (only with full planning). */
const t = {
  en: {
    hero: 'Wedding Host',
    langs: 'Russian · French · English',
    intro: 'When at least one of you is Russian-speaking, a wedding host is an essential part of the reception. They bring cultures and guests together, ensuring that everyone feels included and that the celebration flows naturally.',
    whyEyebrow: 'Why a wedding host?',
    why: [
      ['Translation of Speeches', 'Making speeches and important moments accessible to guests who speak different languages.'],
      ['Guest Comfort', 'Helping international family members and guests feel welcome, included and comfortable throughout the celebration.'],
      ['Entertainment', 'Setting the tone for the reception, encouraging interaction between guests from different countries and bringing Slavic traditions into the celebration.'],
    ],
    name: 'Tatiana Chance',
    role: 'Your wedding host',
    bio: 'Tatiana Chance hosts weddings organised by Agence Chance, bringing together guests, traditions and cultures for a seamless and memorable celebration.',
    alt: 'Tatiana Chance, wedding host, in a fuchsia gown and hat on the steps of a French château',
    priceEyebrow: 'Prices',
    priceTitle: 'Wedding <em>host</em>',
    price: '<small>From</small> €2,000',
    exclusive: 'Available exclusively to Agence Chance couples booking the Full Wedding Planning service.',
    planningLink: 'Discover our Full Wedding Planning service',
  },
  fr: {
    hero: 'Maître de cérémonie',
    langs: 'Russe · Français · Anglais',
    intro: 'Le maître de cérémonie est indispensable à la réception dès que l’un des mariés est russophone. Il rapproche les cultures et les invités, veille à ce que chacun se sente inclus et à ce que la fête se déroule naturellement.',
    whyEyebrow: 'Pourquoi un maître de cérémonie ?',
    why: [
      ['Traduction des discours', 'Rendre les discours et les moments importants accessibles aux invités qui parlent des langues différentes.'],
      ['Confort des invités', 'Aider la famille et les invités venus de l’étranger à se sentir bienvenus, inclus et à l’aise tout au long de la célébration.'],
      ['Animation', 'Donner le ton de la réception, créer des liens entre des invités venus de différents pays et intégrer les traditions slaves à la fête.'],
    ],
    name: 'Tatiana Chance',
    role: 'Votre maître de cérémonie',
    bio: 'Tatiana Chance anime les mariages organisés par Agence Chance, en réunissant invités, traditions et cultures pour une célébration fluide et mémorable.',
    alt: 'Tatiana Chance, maître de cérémonie, en robe et chapeau fuchsia sur les marches d’un château français',
    priceEyebrow: 'Tarifs',
    priceTitle: 'Maître <em>de cérémonie</em>',
    price: '<small>À partir de</small> 2 000 €',
    exclusive: 'Service réservé exclusivement aux couples qui confient à Agence Chance l’organisation complète de leur mariage.',
    planningLink: 'Découvrir l’organisation complète du mariage',
  },
  ru: {
    hero: 'Ведущая на свадьбу',
    langs: 'Русский · Французский · Английский',
    intro: 'Если хотя бы один из молодожёнов говорит по-русски, без ведущего на банкете не обойтись. Он объединяет культуры и гостей, чтобы каждый чувствовал себя частью праздника, а вечер шёл легко и естественно.',
    whyEyebrow: 'Зачем нужен ведущий?',
    why: [
      ['Перевод речей', 'Речи и важные моменты праздника становятся понятны гостям, говорящим на разных языках.'],
      ['Комфорт гостей', 'Родственники и гости из разных стран весь праздник чувствуют себя желанными гостями и легко включаются в происходящее.'],
      ['Программа вечера', 'Ведущая задаёт тон банкету, знакомит и объединяет гостей из разных стран и вплетает в праздник славянские традиции.'],
    ],
    name: 'Татьяна Шанс',
    role: 'Ваша ведущая',
    bio: 'Татьяна Шанс ведёт свадьбы, организованные Agence Chance, объединяя гостей, традиции и культуры ради безупречного и запоминающегося праздника.',
    alt: 'Татьяна Шанс, ведущая на свадьбу, в платье и шляпе цвета фуксии на ступенях французского шато',
    priceEyebrow: 'Цены',
    priceTitle: 'Ведущая <em>на свадьбу</em>',
    price: '<small>от</small> 2 000 €',
    exclusive: 'Услуга доступна только парам, которые доверяют Agence Chance полную организацию свадьбы.',
    planningLink: 'Подробнее об организации свадьбы под ключ',
  },
} as const;

const icons = ['chat', 'people', 'mic'] as const;

export const host: PageData = {
  image: 'host-hero',
  hero: {
    image: 'host-hero',
    position: '50% 12%',
    mobileImage: 'host-hero',
    mobilePosition: '66% 20%',
    align: 'center',
    en: { title: `<span class="hero__brand">Agence Chance</span> <span class="hero__line">${t.en.hero}</span>` },
    fr: { title: `<span class="hero__brand">Agence Chance</span> <span class="hero__line">${t.fr.hero}</span>` },
    ru: { title: `<span class="hero__brand">Agence Chance</span> <span class="hero__line">${t.ru.hero}</span>` },
  },
  blocks: (l: Lang): Block[] => {
    const c = t[l];
    return [
      { t: 'intro', eyebrow: c.langs, text: `<p>${c.intro}</p>` },
      { t: 'icons', eyebrow: c.whyEyebrow, tone: 'ivory', items: c.why.map(([title, text], i) => ({ icon: icons[i], title, text })) },
      { t: 'split', bleed: true, image: 'host-tatiana-fuchsia', alt: c.alt, position: '50% 40%', eyebrow: c.role, title: c.name, text: [c.bio] },
      {
        t: 'pricing', eyebrow: c.priceEyebrow, title: c.priceTitle, price: c.price, text: [c.exclusive], tone: 'sand',
        cta: { label: c.planningLink, href: ROUTES.planning[l] },
      },
    ];
  },
};
