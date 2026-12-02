#!/usr/bin/env node
// ============================================
// Generate Sitemap XML as static file
// Run before build: node scripts/generate-sitemap.js
// ============================================

const fs = require('fs');
const path = require('path');
const matter = require('gray-matter');

const articlesDir = path.join(__dirname, '..', 'content', 'articles');
const outputPath = path.join(__dirname, '..', 'public', 'sitemap.xml');

const siteUrl = 'https://recruitmentlastdatetoapply.github.io';

const categories = ['technology', 'business', 'health', 'science', 'lifestyle', 'world', 'education', 'sports'];
const authors = ['sarah-mitchell', 'dr-james-chen', 'emily-rodriguez', 'michael-park', 'david-thompson'];

function generateSitemap() {
  const now = new Date().toISOString();

  // Static pages
  const staticPages = [
    { url: `${siteUrl}/`, changefreq: 'daily', priority: '1.0' },
    { url: `${siteUrl}/about/`, changefreq: 'monthly', priority: '0.8' },
    { url: `${siteUrl}/contact/`, changefreq: 'monthly', priority: '0.6' },
    { url: `${siteUrl}/search/`, changefreq: 'weekly', priority: '0.5' },
    { url: `${siteUrl}/privacy-policy/`, changefreq: 'yearly', priority: '0.3' },
    { url: `${siteUrl}/terms/`, changefreq: 'yearly', priority: '0.3' },
    { url: `${siteUrl}/tools/nmdc-kirandul-walk-in-day-finder/`, changefreq: 'weekly', priority: '0.8' },
    { url: `${siteUrl}/tools/rrb-ntpc-graduate-last-date-2026/`, changefreq: 'weekly', priority: '0.8' },
    { url: `${siteUrl}/tools/rrb-ntpc-graduate-age-limit-calculator-2026/`, changefreq: 'weekly', priority: '0.8' },
    { url: `${siteUrl}/tools/sbi-rajbhasha-adhikari-last-date-2026/`, changefreq: 'daily', priority: '0.9' },
  ];

  // Category pages
  const categoryPages = categories.map(cat => ({
    url: `${siteUrl}/category/${cat}/`,
    changefreq: 'daily',
    priority: '0.8',
  }));

  // Author pages
  const authorPages = authors.map(author => ({
    url: `${siteUrl}/author/${author}/`,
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

  const allPages = [...staticPages, ...categoryPages, ...authorPages, ...articlePages];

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
