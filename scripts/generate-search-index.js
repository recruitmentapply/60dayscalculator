#!/usr/bin/env node
// ============================================
// Generate Search Index JSON for static site
// Run before build: node scripts/generate-search-index.js
// ============================================

const fs = require('fs');
const path = require('path');
const matter = require('gray-matter');

const articlesDir = path.join(__dirname, '..', 'content', 'articles');
const outputPath = path.join(__dirname, '..', 'public', 'search-index.json');

function generateSearchIndex() {
  if (!fs.existsSync(articlesDir)) {
    fs.writeFileSync(outputPath, '[]');
    console.log('No articles directory found. Created empty search index.');
    return;
  }

  const files = fs.readdirSync(articlesDir).filter(f => f.endsWith('.md'));
  const articles = [];

  for (const file of files) {
    const content = fs.readFileSync(path.join(articlesDir, file), 'utf8');
    const { data, content: body } = matter(content);

    if (data.published === false) continue;

    const words = body.trim().split(/\s+/).filter(Boolean).length;
    const readTime = Math.max(1, Math.ceil(words / 200));

    articles.push({
      slug: file.replace(/\.md$/, ''),
      title: data.title || 'Untitled',
      excerpt: data.excerpt || '',
      category: data.category || 'Uncategorized',
      author: data.author || 'Editorial Team',
      date: data.date || new Date().toISOString(),
      readingTime: `${readTime} min read`,
      tags: data.tags || [],
    });
  }

  // Sort by date descending
  articles.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  fs.writeFileSync(outputPath, JSON.stringify(articles, null, 2));
  console.log(`✅ Search index generated: ${articles.length} articles → public/search-index.json`);
}

generateSearchIndex();
