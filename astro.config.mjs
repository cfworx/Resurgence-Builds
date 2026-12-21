// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

import rehypeExternalLinks from 'rehype-external-links';
import rehypeCallouts from './scripts/rehype-callouts.mjs';
import rehypeAffiliateLinks from './scripts/rehype-affiliate-links.mjs';
import rehypeTableA11y from './scripts/rehype-table-a11y.mjs';
import rehypeTableCards from './scripts/rehype-table-cards.mjs';
import rehypePostFigures from './scripts/rehype-post-figures.mjs';
import rehypeImgSize from 'rehype-img-size';
import rehypeIndexableDbLinks from './scripts/rehype-indexable-db-links.mjs';
import { refreshEntryDates } from './scripts/entry-dates.mjs';
import { getNoindexedDatabasePaths } from './src/utils/indexability.mjs';
// Database entries whose data changed since the last build get their new "Page updated" date before any page is drawn.
refreshEntryDates();
// Stable fallback date. Do NOT use new Date() here — it makes every URL look
// modified on every deploy and creates noisy sitemap discovery hints.
// Update manually only when you do a real content-wide revision.
const SITE_LAST_UPDATED = '2026-10-24';

// Build the set of indexed tag slugs from tag-intros.json
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const tagIntros = JSON.parse(
  fs.readFileSync(path.join(__dirname, 'src', 'data', 'tag-intros.json'), 'utf-8')
);
const INDEXED_TAGS = new Set(Object.keys(tagIntros));

// Thin database item pages carry a noindex meta tag (see src/utils/indexability.mjs).
// The sitemap must contain ONLY indexable pages, so exclude the same set here.
const NOINDEXED_DB_PATHS = getNoindexedDatabasePaths();
// News posts marked `noindex: true` (community roundups kept for readers) stay out of the sitemap too.
const NOINDEXED_NEWS_PATHS = new Set(
  fs.readdirSync('./src/content/news')
    .filter((f) => f.endsWith('.md') && /^noindex:\s*true\s*$/m.test(fs.readFileSync(path.join('./src/content/news', f), 'utf-8')))
    .map((f) => `/news/${f.replace(/\.md$/, '')}/`)
);

export default defineConfig({
  site: 'https://resurgencebuilds.com',
  output: 'static',
  trailingSlash: 'always',
  redirects: {
    '/tag/general/': '/guides/',
    '/build-planner/': '/builder/',
    // retired planner versions
    '/builder-v2/': '/builder/',
    '/builder-v3/': '/builder/',
    '/builder-legacy/': '/builder/',
    '/cdn-cgi/l/email-protection': '/',
    '/tag/v1.1.1/': '/patch-notes/',
    '/tag/v1.1.2/': '/patch-notes/',
    '/tag/v1.2.0/': '/patch-notes/',
    '/tag/v1.1.2.2/': '/patch-notes/',
    '/tag/v1.2.1/': '/patch-notes/',
    '/ai.txt': '/llms.txt',
    '/.well-known/ai.txt': '/llms.txt',
  },
  integrations: [
    sitemap({
      filter: (page) => {
        // Exclude known non-content paths
        if (
          page.includes('/api/') ||
          page.includes('/cdn-cgi/') ||
          page.includes('/build-planner/') ||
          page.includes('/map/')
        ) return false;

        // For /tag/ pages, only include if the slug is in tag-intros.json
        const tagMatch = page.match(/\/tag\/([^/]+)\/?$/);
        if (tagMatch) return INDEXED_TAGS.has(tagMatch[1]);

        // Exclude noindexed (thin) database item pages — sitemap must match robots meta.
        const pathname = new URL(page).pathname;
        if (NOINDEXED_DB_PATHS.has(pathname)) return false;
        if (NOINDEXED_NEWS_PATHS.has(pathname)) return false;

        return true;
      },
      serialize(item) {
        const url = item.url;

        // --- Homepage ---
        if (url === 'https://resurgencebuilds.com/') {
          return { ...item, priority: 1.0, changefreq: 'weekly', lastmod: SITE_LAST_UPDATED };
        }

        // --- Index listing pages ---
        if (
          url === 'https://resurgencebuilds.com/builds/' ||
          url === 'https://resurgencebuilds.com/guides/' ||
          url === 'https://resurgencebuilds.com/news/' ||
          url === 'https://resurgencebuilds.com/patch-notes/' ||
          url === 'https://resurgencebuilds.com/reviews/'
        ) {
          return { ...item, priority: 0.9, changefreq: 'weekly', lastmod: SITE_LAST_UPDATED };
        }

        // --- Tier List ---
        if (url === 'https://resurgencebuilds.com/tier-list/') {
          return { ...item, priority: 0.8, changefreq: 'monthly', lastmod: SITE_LAST_UPDATED };
        }

        // --- About ---
        if (url === 'https://resurgencebuilds.com/about/') {
          return { ...item, priority: 0.4, changefreq: 'monthly', lastmod: SITE_LAST_UPDATED };
        }

        // --- Build Planner ---
        if (url.includes('/builder/')) {
          return { ...item, priority: 0.8, changefreq: 'monthly', lastmod: SITE_LAST_UPDATED };
        }

        // --- Individual build guides ---
        if (url.includes('/builds/')) {
          return { ...item, priority: 0.8, changefreq: 'monthly', lastmod: item.lastmod || SITE_LAST_UPDATED };
        }

        // --- Database pages ---
        if (url.includes('/database/')) {
          return { ...item, priority: 0.7, changefreq: 'monthly', lastmod: SITE_LAST_UPDATED };
        }

        // --- Map page ---
        if (url.includes('/division-resurgence-interactive-map/')) {
          return { ...item, priority: 0.7, changefreq: 'monthly', lastmod: SITE_LAST_UPDATED };
        }

        // --- News articles ---
        if (url.includes('/news/')) {
          return { ...item, priority: 0.7, changefreq: 'never', lastmod: item.lastmod || SITE_LAST_UPDATED };
        }

        // --- Patch notes ---
        if (url.includes('/patch-notes/')) {
          return { ...item, priority: 0.6, changefreq: 'never', lastmod: item.lastmod || SITE_LAST_UPDATED };
        }

        // --- Reviews (gear, books, comics) ---
        if (url.includes('/reviews/')) {
          return { ...item, priority: 0.7, changefreq: 'monthly', lastmod: item.lastmod || SITE_LAST_UPDATED };
        }

        // --- Guides ---
        if (url.includes('/guides/')) {
          return { ...item, priority: 0.7, changefreq: 'monthly', lastmod: item.lastmod || SITE_LAST_UPDATED };
        }

        // --- Legal / utility pages ---
        if (
          url.includes('/privacy/') ||
          url.includes('/terms/') ||
          url.includes('/dmca/') ||
          url.includes('/contact/')
        ) {
          return { ...item, priority: 0.3, changefreq: 'never', lastmod: SITE_LAST_UPDATED };
        }

        // --- Class pages ---
        if (url.includes('/class/')) {
          return { ...item, priority: 0.8, changefreq: 'monthly', lastmod: SITE_LAST_UPDATED };
        }

        // --- Tag archive pages ---
        if (url.includes('/tag/')) {
          return { ...item, priority: 0.4, changefreq: 'weekly', lastmod: SITE_LAST_UPDATED };
        }

        // Fallback
        return { ...item, priority: 0.5, changefreq: 'monthly', lastmod: item.lastmod || SITE_LAST_UPDATED };
      },
    }),
  ],
  markdown: {
    shikiConfig: {
      theme: 'github-dark',
    },
    rehypePlugins: [
      [rehypeExternalLinks, { target: '_blank', rel: ['noopener', 'noreferrer'] }],
      [rehypeAffiliateLinks, { rel: ['sponsored', 'nofollow', 'noopener'], disclosure: 'As an Amazon Associate I earn from qualifying purchases.' }],
      rehypeCallouts,
      rehypeTableA11y,
      rehypeTableCards,
      rehypePostFigures,
      rehypeIndexableDbLinks,
      [rehypeImgSize, { dir: 'public' }]
    ]
  },
});
