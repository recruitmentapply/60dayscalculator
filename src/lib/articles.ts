// ============================================
// Article Management Library (File-based, No DB)
// ============================================

import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { remark } from 'remark';
import html from 'remark-html';
import readingTime from 'reading-time';
import { Article } from './types';

const articlesDirectory = path.join(process.cwd(), 'content/articles');

function ensureDirectoryExists() {
  if (!fs.existsSync(articlesDirectory)) {
    fs.mkdirSync(articlesDirectory, { recursive: true });
  }
}

export async function getArticleBySlug(slug: string): Promise<Article | null> {
  ensureDirectoryExists();
  const fullPath = path.join(articlesDirectory, `${slug}.md`);

  if (!fs.existsSync(fullPath)) return null;

  const fileContents = fs.readFileSync(fullPath, 'utf8');
  const { data, content } = matter(fileContents);

  const processedContent = await remark().use(html, { sanitize: false }).process(content);
  const htmlContent = processedContent.toString();

  const stats = readingTime(content);

  return {
    slug,
    title: data.title || '',
    excerpt: data.excerpt || '',
    content,
    htmlContent,
    date: data.date || new Date().toISOString(),
    modified: data.modified || undefined,
    author: {
      name: data.author || 'Editorial Team',
      slug: data.authorSlug || 'editorial-team',
    },
    category: data.category || 'uncategorized',
    tags: data.tags || [],
    featuredImage: data.featuredImage || '/images/default-article.jpg',
    featuredImageAlt: data.featuredImageAlt || data.title || '',
    readingTime: stats.text,
    wordCount: stats.words,
    published: data.published !== false,
    featured: data.featured || false,
    metaTitle: data.metaTitle || data.title,
    metaDescription: data.metaDescription || data.excerpt,
    canonicalUrl: data.canonicalUrl || undefined,
    sources: data.sources || [],
    factChecked: data.factChecked || false,
    factCheckedBy: data.factCheckedBy || undefined,
    lastReviewedDate: data.lastReviewedDate || undefined,
    expertReviewed: data.expertReviewed || false,
  };
}

export async function getAllArticles(): Promise<Article[]> {
  ensureDirectoryExists();

  const fileNames = fs.readdirSync(articlesDirectory).filter(f => f.endsWith('.md'));
  const articles: Article[] = [];

  for (const fileName of fileNames) {
    const slug = fileName.replace(/\.md$/, '');
    const article = await getArticleBySlug(slug);
    if (article && article.published) {
      articles.push(article);
    }
  }

  return articles.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export async function getArticlesByCategory(category: string): Promise<Article[]> {
  const articles = await getAllArticles();
  return articles.filter(a => a.category.toLowerCase() === category.toLowerCase());
}

export async function getArticlesByAuthor(authorSlug: string): Promise<Article[]> {
  const articles = await getAllArticles();
  return articles.filter(a => a.author.slug === authorSlug);
}

export async function getArticlesByTag(tag: string): Promise<Article[]> {
  const articles = await getAllArticles();
  return articles.filter(a => a.tags.map(t => t.toLowerCase()).includes(tag.toLowerCase()));
}

export async function getFeaturedArticles(): Promise<Article[]> {
  const articles = await getAllArticles();
  return articles.filter(a => a.featured).slice(0, 5);
}

export async function getRecentArticles(limit: number = 10): Promise<Article[]> {
  const articles = await getAllArticles();
  return articles.slice(0, limit);
}

export async function getRelatedArticles(article: Article, limit: number = 4): Promise<Article[]> {
  const articles = await getAllArticles();
  return articles
    .filter(a => a.slug !== article.slug)
    .filter(a => a.category === article.category || a.tags.some(t => article.tags.includes(t)))
    .slice(0, limit);
}

export async function searchArticles(query: string): Promise<Article[]> {
  const articles = await getAllArticles();
  const lowerQuery = query.toLowerCase();
  return articles.filter(
    a =>
      a.title.toLowerCase().includes(lowerQuery) ||
      a.excerpt.toLowerCase().includes(lowerQuery) ||
      a.tags.some(t => t.toLowerCase().includes(lowerQuery)) ||
      a.category.toLowerCase().includes(lowerQuery)
  );
}

export async function getAllSlugs(): Promise<string[]> {
  ensureDirectoryExists();
  return fs.readdirSync(articlesDirectory)
    .filter(f => f.endsWith('.md'))
    .map(f => f.replace(/\.md$/, ''));
}

export async function getAllTags(): Promise<{ tag: string; count: number }[]> {
  const articles = await getAllArticles();
  const tagMap = new Map<string, number>();
  articles.forEach(a => {
    a.tags.forEach(t => {
      tagMap.set(t, (tagMap.get(t) || 0) + 1);
    });
  });
  return Array.from(tagMap.entries())
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => b.count - a.count);
}
