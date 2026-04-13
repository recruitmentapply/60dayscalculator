// ============================================
// API: GET / PUT / DELETE single article by slug
// ============================================

import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

const ARTICLES_DIR = path.join(process.cwd(), 'content/articles');

interface RouteParams {
  params: Promise<{ slug: string }>;
}

// GET /api/articles/[slug] - Get single article with full content
export async function GET(request: NextRequest, { params }: RouteParams) {
  const { slug } = await params;
  const filePath = path.join(ARTICLES_DIR, `${slug}.md`);

  if (!fs.existsSync(filePath)) {
    return NextResponse.json({ error: 'Article not found' }, { status: 404 });
  }

  const fileContent = fs.readFileSync(filePath, 'utf8');
  const { data, content } = matter(fileContent);

  return NextResponse.json({
    slug,
    ...data,
    content,
  });
}

// PUT /api/articles/[slug] - Update article
export async function PUT(request: NextRequest, { params }: RouteParams) {
  try {
    const { slug } = await params;
    const filePath = path.join(ARTICLES_DIR, `${slug}.md`);

    if (!fs.existsSync(filePath)) {
      return NextResponse.json({ error: 'Article not found' }, { status: 404 });
    }

    const body = await request.json();
    const {
      title, excerpt, content, category, author, authorSlug,
      tags, published, featured, metaTitle, metaDescription,
      sources, factChecked, factCheckedBy, expertReviewed,
      featuredImage, featuredImageAlt, date,
    } = body;

    // Read existing to preserve original date
    const existing = fs.readFileSync(filePath, 'utf8');
    const { data: oldData } = matter(existing);

    const frontmatter: Record<string, unknown> = {
      title: title || oldData.title,
      excerpt: excerpt ?? oldData.excerpt ?? '',
      date: date || oldData.date || new Date().toISOString(),
      modified: new Date().toISOString(),
      author: author || oldData.author || 'Editorial Team',
      authorSlug: authorSlug || oldData.authorSlug || 'editorial-team',
      category: category || oldData.category || 'Technology',
      tags: tags ?? oldData.tags ?? [],
      featuredImage: featuredImage || oldData.featuredImage || `/images/articles/${slug}.jpg`,
      featuredImageAlt: featuredImageAlt || oldData.featuredImageAlt || title || oldData.title,
      published: published ?? oldData.published ?? true,
      featured: featured ?? oldData.featured ?? false,
      metaTitle: metaTitle || oldData.metaTitle || `${title || oldData.title} | 60daysCalculator`,
      metaDescription: metaDescription || oldData.metaDescription || excerpt || oldData.excerpt || '',
      sources: sources ?? oldData.sources ?? [],
      factChecked: factChecked ?? oldData.factChecked ?? false,
      factCheckedBy: factCheckedBy || oldData.factCheckedBy || '',
      lastReviewedDate: new Date().toISOString(),
      expertReviewed: expertReviewed ?? oldData.expertReviewed ?? false,
    };

    const articleContent = content ?? '';
    const fileContent = matter.stringify(articleContent, frontmatter);
    fs.writeFileSync(filePath, fileContent);

    // If title changed, rename the file
    if (title && title !== oldData.title) {
      const newSlug = title.toLowerCase().replace(/[^\w\s-]/g, '').replace(/\s+/g, '-').replace(/-+/g, '-').trim();
      const newPath = path.join(ARTICLES_DIR, `${newSlug}.md`);
      if (newSlug !== slug && !fs.existsSync(newPath)) {
        fs.renameSync(filePath, newPath);
        return NextResponse.json({ success: true, slug: newSlug, renamed: true, message: 'Article updated and renamed' });
      }
    }

    return NextResponse.json({ success: true, slug, message: 'Article updated successfully' });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to update article' }, { status: 500 });
  }
}

// DELETE /api/articles/[slug] - Delete article
export async function DELETE(request: NextRequest, { params }: RouteParams) {
  const { slug } = await params;
  const filePath = path.join(ARTICLES_DIR, `${slug}.md`);

  if (!fs.existsSync(filePath)) {
    return NextResponse.json({ error: 'Article not found' }, { status: 404 });
  }

  fs.unlinkSync(filePath);
  return NextResponse.json({ success: true, message: 'Article deleted successfully' });
}
