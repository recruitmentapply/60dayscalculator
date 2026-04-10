import Link from 'next/link';
import { Metadata } from 'next';
import { getAllArticles, getFeaturedArticles, getAllTags } from '@/lib/articles';
import ArticleCard from '@/components/ArticleCard';
import Sidebar from '@/components/Sidebar';
import { siteConfig } from '@/lib/config';

export const metadata: Metadata = {
  title: siteConfig.title,
  description: siteConfig.description,
};

export default async function HomePage() {
  const allArticles = await getAllArticles();
  const featuredArticles = await getFeaturedArticles();
  const tags = await getAllTags();

  const heroArticle = featuredArticles[0] || allArticles[0];
  const latestArticles = allArticles.slice(0, 12);
  const sidebarArticles = allArticles.slice(0, 6);

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      {/* Hero Section */}
      {heroArticle && (
        <section className="mb-10">
          <ArticleCard article={heroArticle} variant="featured" />
        </section>
      )}

      {/* Breaking News Ticker */}
      {allArticles.length > 0 && (
        <section className="mb-8 bg-white rounded-xl border border-gray-100 overflow-hidden">
          <div className="flex items-center">
            <div className="bg-red-600 text-white px-4 py-3 font-bold text-xs uppercase tracking-wider flex-shrink-0">
              Latest
            </div>
            <div className="px-4 py-3 overflow-hidden">
              <div className="flex gap-8 animate-scroll whitespace-nowrap">
                {allArticles.slice(0, 8).map((article) => (
                  <Link
                    key={article.slug}
                    href={`/article/${article.slug}`}
                    className="text-sm text-gray-700 hover:text-blue-600 transition-colors font-medium flex-shrink-0"
                  >
                    {article.title}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Column */}
        <div className="lg:col-span-2">
          {/* Latest Articles */}
          <section>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-black text-gray-900 flex items-center gap-2">
                <span className="w-1 h-7 bg-blue-600 rounded-full" />
                Latest Articles
              </h2>
              <span className="text-xs text-gray-400 bg-gray-100 px-3 py-1.5 rounded-full font-medium">
                {allArticles.length} articles
              </span>
            </div>

            {latestArticles.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {latestArticles.map((article) => (
                  <ArticleCard key={article.slug} article={article} />
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-xl border border-gray-100 p-12 text-center">
                <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">No Articles Yet</h3>
                <p className="text-sm text-gray-500 mb-4">
                  Articles will appear here once you create them. Use the CLI tool to generate articles.
                </p>
                <code className="text-xs bg-gray-100 px-4 py-2 rounded-lg text-gray-600 inline-block">
                  node scripts/create-article.js
                </code>
              </div>
            )}
          </section>

          {/* More Articles - Horizontal */}
          {allArticles.length > 12 && (
            <section className="mt-10">
              <h2 className="text-xl font-black text-gray-900 mb-6 flex items-center gap-2">
                <span className="w-1 h-6 bg-purple-600 rounded-full" />
                More Stories
              </h2>
              <div className="space-y-4">
                {allArticles.slice(12, 20).map((article) => (
                  <ArticleCard key={article.slug} article={article} variant="horizontal" />
                ))}
              </div>
            </section>
          )}
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-1">
          <Sidebar recentArticles={sidebarArticles} popularTags={tags} />
        </div>
      </div>
    </div>
  );
}
