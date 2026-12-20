import { headers } from 'next/headers';

const MAIN_SITE = 'https://www.deandev10.info';

/**
 * On ventures.deandev10.info the overview is "/" and the application "/apply"
 * (middleware rewrites them); on the main domain they live under /ventures.
 * Links back to the portfolio must use the main domain from the subdomain.
 */
export async function ventureLinks() {
  const host = ((await headers()).get('host') ?? '').toLowerCase();
  const onSubdomain = host.startsWith('ventures.');
  return {
    overview: onSubdomain ? '/' : '/ventures',
    apply: onSubdomain ? '/apply' : '/ventures/apply',
    mainSite: onSubdomain ? MAIN_SITE : '/',
  };
}

/** The public origin for the address being viewed, for canonical and share links. */
export async function ventureOrigin() {
  const host = ((await headers()).get('host') ?? '').toLowerCase();
  return host.startsWith('ventures.') ? 'https://ventures.deandev10.info' : MAIN_SITE;
}

/** Link preview image (public/ventures-og.png), always on the main domain so it loads before the subdomain is live. */
export const SHARE_IMAGE = {
  url: `${MAIN_SITE}/ventures-og.png`,
  width: 1200,
  height: 630,
  alt: 'Dev10 Ventures: You bring the market. We build the app.',
};
