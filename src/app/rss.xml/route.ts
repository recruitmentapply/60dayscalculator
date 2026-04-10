import { NextResponse } from 'next/server';
import { Feed } from 'feed';
import { getAllArticles } from '@/lib/articles';
import { siteConfig } from '@/lib/config';

export async function GET() {
  const articles = await getAllArticles();

  const feed = new Feed({
    title: siteConfig.name,
    description: siteConfig.description,
    id: siteConfig.url,
    link: siteConfig.url,
    language: 'en',
    image: `${siteConfig.url}${siteConfig.logo}`,
    favicon: `${siteConfig.url}/favicon.ico`,
    copyright: `All rights reserved ${new Date().getFullYear()}, ${siteConfig.publisher.name}`,
    updated: articles.length > 0 ? new Date(articles[0].date) : new Date(),
    feedLinks: {
      rss2: `${siteConfig.url}/rss.xml`,
      json: `${siteConfig.url}/feed.json`,
      atom: `${siteConfig.url}/atom.xml`,
    },
    author: {
      name: siteConfig.publisher.name,
      link: siteConfig.url,
    },
  });

  articles.slice(0, 50).forEach((article) => {
    feed.addItem({
      title: article.title,
      id: `${siteConfig.url}/article/${article.slug}`,
      link: `${siteConfig.url}/article/${article.slug}`,
      description: article.excerpt,
      content: article.htmlContent,
      author: [{ name: article.author.name, link: `${siteConfig.url}/author/${article.author.slug}` }],
      date: new Date(article.date),
      category: [{ name: article.category }],
    });
  });

  return new NextResponse(feed.rss2(), {
    headers: {
      'Content-Type': 'application/xml',
      'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
    },
  });
}
