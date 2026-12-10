import type { Lang, T } from '../i18n';

export type Link = { label: string; href: string };

export type Block =
  | { t: 'intro'; eyebrow?: string; title?: string; text: string; cta?: Link; tone?: Tone }
  | {
      t: 'split';
      image: string;
      alt?: string;
      eyebrow?: string;
      title: string;
      subtitle?: string;
      text?: string[];
      list?: string[];
      cta?: Link;
      reverse?: boolean;
      tone?: Tone;
      ratio?: 'portrait' | 'land' | 'tall';
      caption?: string;
      position?: string;
    }
  | { t: 'full'; image: string; alt?: string; quote?: string; cite?: string; position?: string }
  | { t: 'features'; eyebrow?: string; title: string; lead?: string; items: { title: string; text: string }[]; tone?: Tone }
  | { t: 'steps'; eyebrow?: string; title: string; lead?: string; items: { title: string; text: string }[]; tone?: Tone }
  | {
      t: 'pricing';
      eyebrow?: string;
      title: string;
      price: string;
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
  | { t: 'stats'; items: { value: string; label: string }[] }
  | { t: 'quote'; text: string; cite?: string }
  | { t: 'cta'; image: string; eyebrow?: string; title: string; text?: string; button: Link; position?: string }
  | { t: 'contact'; title?: string; lead?: string }
  | { t: 'reviews'; eyebrow?: string; title?: string }
  | { t: 'pillars'; eyebrow?: string; title?: string; cols?: 3 | 4; listTitle?: string; items: { id: string; label: string; sub?: string; n?: string; title: string; text: string; image: string; alt?: string; position?: string; cta?: Link }[]; tone?: Tone }
  | {
      t: 'why'; eyebrow?: string; title?: string; tone?: Tone; cta?: Link;
      items: { icon: 'globe' | 'chateau' | 'cloche' | 'mark'; title: string; text: string; tags?: string[]; stats?: { value: string; label: string }[]; image: string; alt?: string; position?: string }[];
    }
  | {
      t: 'founder'; eyebrow?: string; lead: string; name: string; aka?: string; text: string; quote: string; tone?: Tone;
      expertise?: { eyebrow: string; items: { icon: 'cloche' | 'fan' | 'mic'; title: string; text: string; href?: string }[] };
    }
  | { t: 'team'; image: string; alt?: string; title: string; text: string; position?: string }
  | { t: 'faq'; eyebrow?: string; title?: string; items: { q: string; a: string }[]; tone?: Tone }
  | { t: 'prose'; eyebrow?: string; title?: string; html: string; tone?: Tone };

export type Tone = 'ivory' | 'sand' | 'ink';
export type Card = { image: string; title: string; text?: string; href: string; label?: string; meta?: string };

export type PageData = {
  meta?: T<{ title: string; description: string }>;
  hero?: T<{ eyebrow?: string; title: string; lead?: string; cta?: Link; cta2?: Link; links?: Link[] }> & { image?: string; mobileImage?: string; mobilePosition?: string; video?: boolean; position?: string; size?: 'full' | 'tall'; align?: 'center' };
  blocks: (lang: Lang) => Block[];
  image?: string;
};
