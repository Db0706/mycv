#!/usr/bin/env node
/**
 * SEO validation for deandev10.info.
 *
 * Crawls the sitemap of a running instance (default http://localhost:3000)
 * and verifies every indexable page meets the baseline: unique title and
 * description, correct canonical, social metadata, valid JSON-LD, alt text,
 * an h1, and sane HTTP responses. Also checks robots.txt, sitemap.xml,
 * llms.txt, 404 behaviour and that /prep stays private.
 *
 * Usage:
 *   npm run build && npm run start &   # or any deployed URL
 *   node scripts/seo-check.mjs [baseUrl]
 */

const BASE = (process.argv[2] || 'http://localhost:3000').replace(/\/$/, '');
const CANONICAL_ORIGIN = 'https://www.deandev10.info';

let failures = 0;
let warnings = 0;

const fail = (msg) => { failures++; console.error(`  ✗ ${msg}`); };
const warn = (msg) => { warnings++; console.warn(`  ! ${msg}`); };
const ok = (msg) => console.log(`  ✓ ${msg}`);

const get = async (path) => {
  const res = await fetch(`${BASE}${path}`, { redirect: 'manual' });
  return { status: res.status, body: res.status === 200 ? await res.text() : '', headers: res.headers };
};

const extract = (html, regex) => {
  const m = html.match(regex);
  return m ? m[1].trim() : null;
};

async function main() {
  console.log(`\nSEO check against ${BASE}\n`);

  // --- infrastructure files ---
  console.log('Infrastructure:');
  const robots = await get('/robots.txt');
  robots.status === 200 ? ok('robots.txt 200') : fail(`robots.txt returned ${robots.status}`);
  if (robots.body && !robots.body.includes('sitemap')) fail('robots.txt missing sitemap reference');

  const sitemapRes = await get('/sitemap.xml');
  sitemapRes.status === 200 ? ok('sitemap.xml 200') : fail(`sitemap.xml returned ${sitemapRes.status}`);

  const llms = await get('/llms.txt');
  llms.status === 200 ? ok('llms.txt 200') : warn(`llms.txt returned ${llms.status}`);

  const notFound = await fetch(`${BASE}/this-page-should-not-exist-xyz`);
  notFound.status === 404 ? ok('unknown route returns 404') : fail(`unknown route returned ${notFound.status} (soft 404)`);

  const badProject = await fetch(`${BASE}/projects/not-a-real-project-xyz`);
  badProject.status === 404 ? ok('unknown project slug returns 404') : fail(`unknown project slug returned ${badProject.status} (soft 404)`);

  const prep = await fetch(`${BASE}/prep`, { redirect: 'manual' });
  prep.status === 401 ? ok('/prep stays password-gated (401)') : warn(`/prep returned ${prep.status}; expected 401`);

  // --- pages from sitemap ---
  const urls = [...sitemapRes.body.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  if (urls.length === 0) fail('sitemap contains no URLs');
  console.log(`\nPages (${urls.length} in sitemap):`);

  const titles = new Map();
  const descriptions = new Map();

  for (const url of urls) {
    const path = url.replace(CANONICAL_ORIGIN, '') || '/';
    const page = await get(path);
    const problems = [];

    if (page.status !== 200) {
      fail(`${path} returned ${page.status}`);
      continue;
    }
    const html = page.body;

    const title = extract(html, /<title>([^<]*)<\/title>/i);
    if (!title) problems.push('missing <title>');
    else {
      if (titles.has(title)) problems.push(`duplicate title (also on ${titles.get(title)})`);
      titles.set(title, path);
    }

    const desc = extract(html, /<meta name="description" content="([^"]*)"/i);
    if (!desc) problems.push('missing meta description');
    else {
      if (descriptions.has(desc)) problems.push(`duplicate description (also on ${descriptions.get(desc)})`);
      descriptions.set(desc, path);
    }

    const canonical = extract(html, /<link rel="canonical" href="([^"]*)"/i);
    if (!canonical) problems.push('missing canonical');
    else if (canonical !== url && canonical !== `${CANONICAL_ORIGIN}${path === '/' ? '' : path}` && canonical !== `${CANONICAL_ORIGIN}${path}`) {
      problems.push(`canonical mismatch: ${canonical}`);
    }

    if (!/<meta property="og:title"/i.test(html)) problems.push('missing og:title');
    if (!/<meta name="twitter:card"/i.test(html)) problems.push('missing twitter:card');
    if (/<meta name="robots" content="[^"]*noindex/i.test(html)) problems.push('unexpected noindex');

    const h1Count = (html.match(/<h1[\s>]/g) || []).length;
    if (h1Count === 0) problems.push('no <h1>');
    if (h1Count > 1) problems.push(`${h1Count} <h1> elements`);

    const imgsWithoutAlt = (html.match(/<img(?![^>]*\balt=)[^>]*>/g) || []).length;
    if (imgsWithoutAlt > 0) problems.push(`${imgsWithoutAlt} <img> without alt`);

    for (const [, json] of html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) {
      try { JSON.parse(json); } catch { problems.push('invalid JSON-LD'); }
    }

    if (problems.length === 0) ok(path);
    else problems.forEach((msg) => fail(`${path}: ${msg}`));
  }

  console.log(`\n${failures} failure(s), ${warnings} warning(s)\n`);
  process.exit(failures > 0 ? 1 : 0);
}

main().catch((err) => {
  console.error(`seo-check crashed: ${err.message}`);
  process.exit(1);
});
