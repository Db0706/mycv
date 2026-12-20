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
