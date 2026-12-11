import type { RouteKey } from '../../i18n';
import type { PageData } from '../../lib/blocks';
import { home } from './home';
import { about } from './about';
import { services, coordination, vendors, proposal, forTwo, weekend, anniversary } from './offers';
import { venuesHub, venuePages } from './venues';
import { portfolio, couplePages } from './portfolio';
import { francoRussian } from './franco-russian';
import { destination } from './destination';
import { planning } from './planning';
import { host } from './host';

/** Block-based pages. Blog and legal pages have their own templates. */
export const PAGES: Partial<Record<RouteKey, PageData>> = {
  home: home as unknown as PageData,
  about,
  services,
  planning,
  coordination,
  host,
  vendors,
  proposal,
  forTwo,
  weekend,
  anniversary,
  venues: venuesHub,
  ...venuePages,
  francoRussian,
  destination,
  portfolio,
  ...couplePages,
};
