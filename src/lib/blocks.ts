import type { Lang, T } from '../i18n';

export type Link = { label: string; href: string };

export type Block =
  | { t: 'intro'; eyebrow?: string; /** eyebrow in the brand colour */ accent?: boolean; title?: string; sub?: string; text: string; cta?: Link; tone?: Tone }
  | {
      t: 'split';
      image: string;
      alt?: string;
      eyebrow?: string;
      /** centred section heading with rules, above photo and text (instead of title) */
      heading?: string;
      title?: string;
      subtitle?: string;
      /** tinted note under the list */
      badge?: string;
      text?: string[];
      list?: string[];
      cta?: Link;
      reverse?: boolean;
      tone?: Tone;
      ratio?: 'portrait' | 'land' | 'tall';
      caption?: string;
      position?: string;
      /** photo at full viewport height */
      bleed?: boolean;
    }
  | { t: 'full'; image: string; alt?: string; quote?: string; cite?: string; position?: string; natural?: boolean }
  | { t: 'features'; eyebrow?: string; title: string; lead?: string; items: { title: string; text: string }[]; tone?: Tone }
  | { t: 'steps'; eyebrow?: string; title: string; lead?: string; items: { title: string; text: string }[]; tone?: Tone }
  | {
      t: 'pricing';
      eyebrow?: string;
      title: string;
      price: string;
      /** minimum fee, shown right under the price */
      min?: string;
      note?: string;
      text?: string[];
      includes?: { title: string; items: string[] };
      extras?: { title: string; items: string[] };
      cta?: Link;
      image?: string;
      tone?: Tone;
    }
  | { t: 'cards'; id?: string; eyebrow?: string; title?: string; lead?: string; items: Card[]; layout?: 'three' | 'two' | 'four'; tone?: Tone }
  | { t: 'gallery'; eyebrow?: string; title?: string; images: string[]; alt?: string; credit?: string }
  | { t: 'video'; youtube: string; title?: string; h1?: boolean; eyebrow?: string; credit?: string; poster?: string; tone?: Tone }
  | { t: 'carousel'; eyebrow?: string; title?: string; items: { title: string; href: string; image: string; alt?: string }[]; label: string; prev: string; next: string; tone?: Tone }
  | { t: 'stats'; eyebrow?: string; title?: string; note?: string; tone?: Tone; items: { value: string; label: string }[] }
  | { t: 'quote'; text: string; cite?: string }
  | { t: 'cta'; image: string; eyebrow?: string; title: string; text?: string; button: Link; position?: string; /** the whole photo is clickable */ wholeLink?: boolean }
  | { t: 'contact'; title?: string; lead?: string }
  | { t: 'reviews'; eyebrow?: string; title?: string }
  | { t: 'pillars'; eyebrow?: string; title?: string; cols?: 3 | 4; listTitle?: string; items: { id: string; label: string; sub?: string; n?: string; title: string; text: string; image: string; alt?: string; position?: string; cta?: Link; price?: string }[]; tone?: Tone }
  | {
      t: 'why'; eyebrow?: string; title?: string; tone?: Tone; cta?: Link;
      items: { icon: 'globe' | 'chateau' | 'cloche' | 'mark'; title: string; text: string; tags?: string[]; stats?: { value: string; label: string }[]; image: string; alt?: string; position?: string }[];
    }
  | { t: 'icons'; eyebrow?: string; title?: string; items: { icon: 'cloche' | 'fan' | 'mic' | 'clipboard' | 'pin' | 'people' | 'chat' | 'calendar' | 'euro'; title: string; text: string; href?: string }[]; tone?: Tone }
  /** photo tiles without links: image, name, short text */
  | { t: 'tiles'; heading: string; lead?: string; items: { image: string; alt?: string; title: string; text: string; position?: string }[]; tone?: Tone }
  | { t: 'faq'; eyebrow?: string; title?: string; items: { q: string; a: string }[]; tone?: Tone }
  | { t: 'prose'; eyebrow?: string; title?: string; html: string; tone?: Tone };

export type Tone = 'ivory' | 'sand' | 'ink' | 'paper';
export type Card = { image: string; title: string; text?: string; href: string; label?: string; meta?: string };

export type PageData = {
  meta?: T<{ title: string; description: string }>;
  hero?: T<{ eyebrow?: string; title: string; lead?: string; cta?: Link; cta2?: Link; links?: Link[] }> & { image?: string; mobileImage?: string; mobilePosition?: string; video?: boolean; position?: string; size?: 'full' | 'tall'; align?: 'center' };
  blocks: (lang: Lang) => Block[];
  image?: string;
};
