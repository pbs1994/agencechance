import type { APIRoute } from 'astro';
import { LANGS, LANG_NAME, ROUTES, CONTACT, type RouteKey } from '../i18n';
import { PAGES } from '../data/pages';
import legacyMeta from '../data/legacy-meta.json';
import { postsFor, postUrl } from '../lib/blog';

/** Plain-text guide to the site for AI assistants (llmstxt.org). Facts are the ones stated on the pages. */
export const GET: APIRoute = async ({ site }) => {
  const o = site!.origin;
  const meta = (k: RouteKey) => (legacyMeta as Record<string, any>)[k]?.en ?? PAGES[k]?.meta?.en;
  const line = (k: RouteKey) => `- [${meta(k).title.replace(/\s*\|\s*Agence Chance$/, '')}](${o}${ROUTES[k].en}): ${meta(k).description}`;
  const under = (hub: 'portfolio' | 'venues') => (Object.keys(PAGES) as RouteKey[]).filter((k) => ROUTES[k].en.startsWith(ROUTES[hub].en));
  const posts = await postsFor('en');
  const body = `# Agence Chance

> Wedding planning agency in Paris, founded by Tatiana Chance. It plans weddings and destination wedding weekends in France for international, multicultural and Franco-Russian couples, in English, French and Russian.

- Main areas: Paris and Normandy; weddings throughout France
- Full wedding planning fee: 12% of the overall wedding budget, minimum €7,000
- Recommended budget: from €60,000 for a one-day wedding, from €100,000 for a wedding weekend, excluding attire and rings
- Wedding host: from €2,000, only for couples booking full wedding planning
- When to get in touch: usually 3 to 6 months ahead for a wedding, 12 to 18 months for a destination wedding weekend
- Contact: ${CONTACT.email}, ${CONTACT.phone}, ${CONTACT.address}
- Languages of the site: ${LANGS.map((l) => `[${LANG_NAME[l]}](${o}${ROUTES.home[l]})`).join(', ')}

## Services

${(['planning', 'destination', 'francoRussian', 'host', 'about'] as RouteKey[]).map(line).join('\n')}

## Wedding venues

${under('venues').map(line).join('\n')}

## Real weddings

${under('portfolio').map(line).join('\n')}

## Guides

${posts.map((p) => `- [${p.data.title}](${o}${postUrl(p)}): ${p.data.metaDescription ?? p.data.description}`).join('\n')}
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
