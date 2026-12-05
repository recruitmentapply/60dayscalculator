#!/usr/bin/env node
/* eslint-disable @typescript-eslint/no-require-imports -- plain Node script run before the build */
// ============================================
// Generate public/sitemap.xml before the build.
// Add every new page to PAGES, with the files that make up its content.
// ============================================

const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const repoRoot = path.join(__dirname, '..');
const outputPath = path.join(repoRoot, 'public', 'sitemap.xml');
const siteUrl = 'https://recruitmentlastdatetoapply.github.io';

/**
 * Date of the latest commit that touched any of the given files (ISO 8601 with offset),
 * so <lastmod> changes only when a page's own content changes, not on every deploy.
 * Falls back to now when git history is not available.
 */
function lastChanged(files, fallback) {
  try {
    const out = execFileSync('git', ['log', '-1', '--format=%cI', '--', ...files], {
      cwd: repoRoot,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim();
    return out || fallback;
  } catch {
    return fallback;
  }
}

// Files whose changes mean the page's content changed. Layout, header and footer are left out on purpose.
const DATA = 'src/lib/recruitments.ts';
const TOOLS = [
  'src/components/recruitment/LastDateCountdown.tsx',
  'src/components/recruitment/KeyDatesTimeline.tsx',
  'src/components/recruitment/AgeOnCutoff.tsx',
  'src/components/recruitment/AtAGlance.tsx',
  'src/components/recruitment/RelatedLastDates.tsx',
  'src/components/recruitment/PageTrail.tsx',
  'src/components/recruitment/ApplicationWindowBar.tsx',
  'src/components/recruitment/PriorityTracker.tsx',
];

const PAGES = [
  { path: '/', sources: ['src/app/page.tsx', 'src/components/home/HomeDeadlines.tsx', DATA], changefreq: 'daily', priority: '1.0' },
  {
    path: '/sbi-rajbhasha-adhikari-last-date-2026/',
    sources: [
      'src/app/(sbi)/sbi-rajbhasha-adhikari-last-date-2026/page.tsx',
      'src/app/(sbi)/sbi-rajbhasha-adhikari-last-date-2026/content.tsx',
      'src/lib/sbi-extensions.ts',
      'public/images/how-to-check',
      ...TOOLS,
      DATA,
    ],
    changefreq: 'daily',
    priority: '0.9',
  },
  {
    path: '/exim-bank-mt-manager-last-date-2026/',
    sources: ['src/app/(exim)/exim-bank-mt-manager-last-date-2026/page.tsx', 'src/app/(exim)/exim-bank-mt-manager-last-date-2026/content.tsx', ...TOOLS, DATA],
    changefreq: 'daily',
    priority: '0.9',
  },
  {
    path: '/punjab-sind-bank-so-recruitment-last-date-2026/',
    sources: ['src/app/(psb)/punjab-sind-bank-so-recruitment-last-date-2026/page.tsx', 'src/app/(psb)/punjab-sind-bank-so-recruitment-last-date-2026/content.tsx', 'public/images/how-to-check/punjab-sind-bank-so-recruitment-listing.jpg', 'public/images/how-to-check/punjab-sind-bank-so-application-dates.jpg', ...TOOLS, DATA],
    changefreq: 'daily',
    priority: '0.9',
  },
  {
    path: '/uco-bank-cro-recruitment-last-date-2026/',
    sources: ['src/app/(uco)/uco-bank-cro-recruitment-last-date-2026/page.tsx', 'src/app/(uco)/uco-bank-cro-recruitment-last-date-2026/content.tsx', 'public/images/how-to-check/uco-bank-cro-careers-listing.jpg', ...TOOLS, DATA],
    changefreq: 'daily',
    priority: '0.9',
  },
  {
    path: '/rbi-grade-a-recruitment-last-date-2026/',
    sources: ['src/app/(rbi)/rbi-grade-a-recruitment-last-date-2026/page.tsx', 'src/app/(rbi)/rbi-grade-a-recruitment-last-date-2026/content.tsx', 'public/images/how-to-check/rbi-grade-a-vacancies-listing.jpg', 'public/images/how-to-check/rbi-grade-a-application-dates.jpg', ...TOOLS, DATA],
    changefreq: 'daily',
    priority: '0.9',
  },
  {
    path: '/union-bank-of-india-cro-recruitment-last-date-2026/',
    sources: ['src/app/(union)/union-bank-of-india-cro-recruitment-last-date-2026/page.tsx', 'src/app/(union)/union-bank-of-india-cro-recruitment-last-date-2026/content.tsx', 'public/images/how-to-check/union-bank-cro-portal-card.jpg', 'public/images/how-to-check/union-bank-cro-job-details.jpg', ...TOOLS, DATA],
    changefreq: 'daily',
    priority: '0.9',
  },
  {
    path: '/national-seeds-corporation-trainee-last-date-2026/',
    sources: ['src/app/(nsc)/national-seeds-corporation-trainee-last-date-2026/page.tsx', 'src/app/(nsc)/national-seeds-corporation-trainee-last-date-2026/content.tsx', 'public/images/how-to-check/nsc-trainee-current-vacancy.jpg', ...TOOLS, DATA],
    changefreq: 'daily',
    priority: '0.9',
  },
  {
    path: '/nlc-nurse-paramedics-recruitment-last-date-2026/',
    sources: ['src/app/(nlc)/nlc-nurse-paramedics-recruitment-last-date-2026/page.tsx', 'src/app/(nlc)/nlc-nurse-paramedics-recruitment-last-date-2026/content.tsx', 'public/images/how-to-check/nlc-nurse-paramedics-current-openings.jpg', 'public/images/how-to-check/nlc-nurse-paramedics-portal-dates.jpg', ...TOOLS, DATA],
    changefreq: 'daily',
    priority: '0.9',
  },
  { path: '/how-we-check-dates/', sources: ['src/app/how-we-check-dates/page.tsx'], changefreq: 'monthly', priority: '0.6' },
  {
    path: '/ippb-cyber-security-expert-recruitment-last-date-2026/',
    sources: ['src/app/(ippb)/ippb-cyber-security-expert-recruitment-last-date-2026/page.tsx', 'src/app/(ippb)/ippb-cyber-security-expert-recruitment-last-date-2026/content.tsx', 'public/images/how-to-check/ippb-cyber-security-current-openings.jpg', 'public/images/how-to-check/ippb-cyber-security-application-dates.jpg', ...TOOLS, DATA],
    changefreq: 'daily',
    priority: '0.9',
  },
  { path: '/about/', sources: ['src/app/about/page.tsx'], changefreq: 'monthly', priority: '0.6' },
  { path: '/author/supraja/', sources: ['src/app/author/[slug]/page.tsx', 'src/lib/config.ts', DATA], changefreq: 'weekly', priority: '0.6' },
  { path: '/privacy-policy/', sources: ['src/app/privacy-policy/page.tsx'], changefreq: 'yearly', priority: '0.3' },
  { path: '/terms/', sources: ['src/app/terms/page.tsx'], changefreq: 'yearly', priority: '0.3' },
];

function generateSitemap() {
  const now = new Date().toISOString();
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${PAGES.map(
  (p) => `  <url>
    <loc>${siteUrl}${p.path}</loc>
    <lastmod>${lastChanged(p.sources, now)}</lastmod>
    <changefreq>${p.changefreq}</changefreq>
    <priority>${p.priority}</priority>
  </url>`,
).join('\n')}
</urlset>
`;
  fs.writeFileSync(outputPath, xml);
  console.log(`Sitemap generated: ${PAGES.length} URLs -> public/sitemap.xml`);
}

generateSitemap();
