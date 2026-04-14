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
  try {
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
  } catch (error) {
    console.error('[GET /api/articles/[slug]] Failed:', error);
    const message = error instanceof Error ? error.message : 'Unknown error';
    return NextResponse.json({ error: `Failed to read article: ${message}` }, { status: 500 });
  }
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

    // Read existing to preserve original date AND existing content when not provided
    const existing = fs.readFileSync(filePath, 'utf8');
    const { data: oldData, content: oldContent } = matter(existing);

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

    // Preserve existing body when caller doesn't supply content (e.g. dashboard
    // toggles for published/featured only send those fields).
    const articleContent = content ?? oldContent ?? '';
    const fileContent = matter.stringify(articleContent, frontmatter);
    fs.writeFileSync(filePath, fileContent);

    // If title changed, rename the file
    if (title && title !== oldData.title) {
      const newSlug = title
        .toLowerCase()
        .trim()
        .replace(/[^\w\s-]/g, '')
        .replace(/\s+/g, '-')
        .replace(/-+/g, '-')
        .replace(/^-+|-+$/g, '');
      if (newSlug && newSlug !== slug) {
        const newPath = path.join(ARTICLES_DIR, `${newSlug}.md`);
        if (!fs.existsSync(newPath)) {
          fs.renameSync(filePath, newPath);
          return NextResponse.json({ success: true, slug: newSlug, renamed: true, message: 'Article updated and renamed' });
        }
      }
    }

    return NextResponse.json({ success: true, slug, message: 'Article updated successfully' });
  } catch (error) {
    console.error('[PUT /api/articles/[slug]] Failed:', error);
    const message = error instanceof Error ? error.message : 'Unknown error';
    return NextResponse.json({ error: `Failed to update article: ${message}` }, { status: 500 });
  }
}

// DELETE /api/articles/[slug] - Delete article
export async function DELETE(request: NextRequest, { params }: RouteParams) {
  try {
    const { slug } = await params;
    const filePath = path.join(ARTICLES_DIR, `${slug}.md`);

    if (!fs.existsSync(filePath)) {
      return NextResponse.json({ error: 'Article not found' }, { status: 404 });
    }

    fs.unlinkSync(filePath);
    return NextResponse.json({ success: true, message: 'Article deleted successfully' });
  } catch (error) {
    console.error('[DELETE /api/articles/[slug]] Failed:', error);
    const message = error instanceof Error ? error.message : 'Unknown error';
    return NextResponse.json({ error: `Failed to delete article: ${message}` }, { status: 500 });
  }
}
