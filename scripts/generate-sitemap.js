#!/usr/bin/env node
// ============================================
// Generate Sitemap XML as static file
// Run before build: node scripts/generate-sitemap.js
// ============================================

const fs = require('fs');
const path = require('path');
const matter = require('gray-matter');
const { execFileSync } = require('child_process');

const articlesDir = path.join(__dirname, '..', 'content', 'articles');
const outputPath = path.join(__dirname, '..', 'public', 'sitemap.xml');

const siteUrl = 'https://recruitmentlastdatetoapply.github.io';

const authors = ['supraja'];

const repoRoot = path.join(__dirname, '..');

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
const PAGE_SOURCES = {
  '/': ['src/app/page.tsx', 'src/components/home/HomeDeadlines.tsx', DATA],
  '/about/': ['src/app/about/page.tsx'],
  '/sbi-rajbhasha-adhikari-last-date-2026/': [
    'src/app/(sbi)/sbi-rajbhasha-adhikari-last-date-2026/page.tsx',
    'src/components/recruitment/LastDateCountdown.tsx',
    'src/components/recruitment/KeyDatesTimeline.tsx',
    'public/images/how-to-check',
    DATA,
  ],
  '/privacy-policy/': ['src/app/privacy-policy/page.tsx'],
  '/terms/': ['src/app/terms/page.tsx'],
  '/author/supraja/': ['src/app/author/[slug]/page.tsx', DATA],
};

function generateSitemap() {
  const now = new Date().toISOString();

  // Static pages
  const lastmodFor = (p) => (PAGE_SOURCES[p] ? lastChanged(PAGE_SOURCES[p], now) : now);
  const staticPages = [
    { url: `${siteUrl}/`, lastmod: lastmodFor('/'), changefreq: 'daily', priority: '1.0' },
    { url: `${siteUrl}/about/`, lastmod: lastmodFor('/about/'), changefreq: 'monthly', priority: '0.6' },
    {
      url: `${siteUrl}/sbi-rajbhasha-adhikari-last-date-2026/`,
      lastmod: lastmodFor('/sbi-rajbhasha-adhikari-last-date-2026/'),
      changefreq: 'daily',
      priority: '0.9',
    },
    { url: `${siteUrl}/privacy-policy/`, lastmod: lastmodFor('/privacy-policy/'), changefreq: 'yearly', priority: '0.3' },
    { url: `${siteUrl}/terms/`, lastmod: lastmodFor('/terms/'), changefreq: 'yearly', priority: '0.3' },
  ];


  // Author pages
  const authorPages = authors.map(author => ({
    url: `${siteUrl}/author/${author}/`,
    lastmod: lastmodFor(`/author/${author}/`),
    changefreq: 'weekly',
    priority: '0.7',
  }));

  // Article pages
  const articlePages = [];
  if (fs.existsSync(articlesDir)) {
    const files = fs.readdirSync(articlesDir).filter(f => f.endsWith('.md'));
    for (const file of files) {
      const content = fs.readFileSync(path.join(articlesDir, file), 'utf8');
      const { data } = matter(content);
      if (data.published === false) continue;

      articlePages.push({
        url: `${siteUrl}/article/${file.replace(/\.md$/, '')}/`,
        lastmod: data.modified || data.date || now,
        changefreq: 'weekly',
        priority: '0.9',
      });
    }
  }

  const allPages = [...staticPages, ...authorPages, ...articlePages];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allPages.map(page => `  <url>
    <loc>${page.url}</loc>
    <lastmod>${page.lastmod || now}</lastmod>
    <changefreq>${page.changefreq}</changefreq>
    <priority>${page.priority}</priority>
  </url>`).join('\n')}
</urlset>`;

  fs.writeFileSync(outputPath, xml);
  console.log(`✅ Sitemap generated: ${allPages.length} URLs → public/sitemap.xml`);
}

generateSitemap();
