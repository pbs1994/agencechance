import alts from '../data/photo-alts.json';
import type { Lang } from '../i18n';

/** What a photo shows, by media base name. Invisible on the page: search engines and screen readers only. */
export const photoAlt = (base: string | undefined, lang: Lang): string | undefined =>
  base ? (alts as Record<string, Record<Lang, string>>)[base]?.[lang] : undefined;
export const langOfPath = (pathname: string): Lang => (pathname.match(/^\/(fr|ru)(\/|$)/)?.[1] as Lang) ?? 'en';
