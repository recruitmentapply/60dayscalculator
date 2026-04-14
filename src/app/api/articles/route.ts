// ============================================
// API: GET all articles / POST new article
// File-based CMS - No Database Required
// ============================================

import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import readingTime from 'reading-time';

const ARTICLES_DIR = path.join(process.cwd(), 'content/articles');

function ensureDir() {
  if (!fs.existsSync(ARTICLES_DIR)) {
    fs.mkdirSync(ARTICLES_DIR, { recursive: true });
  }
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-+|-+$/g, '');
}

// GET /api/articles - List all articles
export async function GET() {
  ensureDir();

  const files = fs.readdirSync(ARTICLES_DIR).filter(f => f.endsWith('.md'));
  const articles = files.map(file => {
    const content = fs.readFileSync(path.join(ARTICLES_DIR, file), 'utf8');
    const { data, content: body } = matter(content);
    const stats = readingTime(body);
    return {
      slug: file.replace(/\.md$/, ''),
      title: data.title || 'Untitled',
      excerpt: data.excerpt || '',
      date: data.date || new Date().toISOString(),
      modified: data.modified || data.date,
      author: data.author || 'Editorial Team',
      authorSlug: data.authorSlug || 'editorial-team',
      category: data.category || 'Uncategorized',
      tags: data.tags || [],
      published: data.published !== false,
      featured: data.featured || false,
      factChecked: data.factChecked || false,
      readingTime: stats.text,
      wordCount: stats.words,
    };
  });

  articles.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  return NextResponse.json({ articles, total: articles.length });
}

// POST /api/articles - Create new article
export async function POST(request: NextRequest) {
  try {
    ensureDir();
    const body = await request.json();

    const {
      title, excerpt, content, category, author, authorSlug,
      tags, published, featured, metaTitle, metaDescription,
      sources, factChecked, factCheckedBy, expertReviewed,
      featuredImage, featuredImageAlt,
    } = body;

    if (!title || !content) {
      return NextResponse.json({ error: 'Title and content are required' }, { status: 400 });
    }

    const slug = slugify(title);
    if (!slug) {
      return NextResponse.json({ error: 'Title must contain alphanumeric characters' }, { status: 400 });
    }
    const filePath = path.join(ARTICLES_DIR, `${slug}.md`);

    if (fs.existsSync(filePath)) {
      return NextResponse.json({ error: 'An article with this title already exists' }, { status: 409 });
    }

    const now = new Date().toISOString();

    const frontmatter: Record<string, unknown> = {
      title,
      excerpt: excerpt || '',
      date: now,
      modified: now,
      author: author || 'Editorial Team',
      authorSlug: authorSlug || 'editorial-team',
      category: category || 'Technology',
      tags: tags || [],
      featuredImage: featuredImage || `/images/articles/${slug}.jpg`,
      featuredImageAlt: featuredImageAlt || title,
      published: published !== false,
      featured: featured || false,
      metaTitle: metaTitle || `${title} | 60daysCalculator`,
      metaDescription: metaDescription || excerpt || '',
      sources: sources || [],
      factChecked: factChecked || false,
      factCheckedBy: factCheckedBy || '',
      lastReviewedDate: now,
      expertReviewed: expertReviewed || false,
    };

    const fileContent = matter.stringify(content, frontmatter);
    fs.writeFileSync(filePath, fileContent);

    return NextResponse.json({ success: true, slug, message: 'Article created successfully' }, { status: 201 });
  } catch (error) {
    console.error('[POST /api/articles] Failed to create article:', error);
    const message = error instanceof Error ? error.message : 'Unknown error';
    return NextResponse.json({ error: `Failed to create article: ${message}` }, { status: 500 });
  }
}
