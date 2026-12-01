#!/usr/bin/env node
// ============================================
// Generate RSS Feed as static XML file
// Run before build: node scripts/generate-rss.js
// ============================================

const fs = require('fs');
const path = require('path');
const matter = require('gray-matter');

const articlesDir = path.join(__dirname, '..', 'content', 'articles');
const outputPath = path.join(__dirname, '..', 'public', 'rss.xml');

const siteUrl = 'https://recruitmentlastdatetoapply.github.io';
const siteName = 'Recruitment Last Date To Apply';
const siteDescription = 'Stay informed with expert-verified news, in-depth analysis, and trusted insights across technology, business, health, science, and lifestyle. Updated daily with 10-20 fresh articles.';

function escapeXml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function generateRSS() {
  if (!fs.existsSync(articlesDir)) {
    console.log('No articles directory found.');
    return;
  }

  const files = fs.readdirSync(articlesDir).filter(f => f.endsWith('.md'));
  const articles = [];

  for (const file of files) {
    const content = fs.readFileSync(path.join(articlesDir, file), 'utf8');
    const { data } = matter(content);
    if (data.published === false) continue;

    articles.push({
      slug: file.replace(/\.md$/, ''),
      title: data.title || 'Untitled',
      excerpt: data.excerpt || '',
      date: data.date || new Date().toISOString(),
      author: data.author || 'Editorial Team',
      category: data.category || 'Uncategorized',
    });
  }

  articles.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const items = articles.slice(0, 50).map(article => `
    <item>
      <title>${escapeXml(article.title)}</title>
      <link>${siteUrl}/article/${article.slug}/</link>
      <guid isPermaLink="true">${siteUrl}/article/${article.slug}/</guid>
      <description>${escapeXml(article.excerpt)}</description>
      <pubDate>${new Date(article.date).toUTCString()}</pubDate>
      <author>${escapeXml(article.author)}</author>
      <category>${escapeXml(article.category)}</category>
    </item>`).join('\n');

  const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(siteName)}</title>
    <link>${siteUrl}</link>
    <description>${escapeXml(siteDescription)}</description>
    <language>en-us</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
    <atom:link href="${siteUrl}/rss.xml" rel="self" type="application/rss+xml" />
    <image>
      <url>${siteUrl}/images/logos/logo.svg</url>
      <title>${escapeXml(siteName)}</title>
      <link>${siteUrl}</link>
    </image>
${items}
  </channel>
</rss>`;

  fs.writeFileSync(outputPath, rss);
  console.log(`✅ RSS feed generated: ${articles.length} articles → public/rss.xml`);
}

generateRSS();
