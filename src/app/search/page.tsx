'use client';

import { useState, useMemo, Suspense } from 'react';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

// Client-side search page - works with static export
// Articles data is embedded at build time via the search index

interface SearchArticle {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  date: string;
  readingTime: string;
  tags: string[];
}

// This will be populated by the search index generated at build time
import { searchIndex } from '@/lib/search-index';

function SearchContent() {
  const [query, setQuery] = useState('');

  const breadcrumbItems = [
    { name: 'Home', url: '/' },
    { name: 'Search', url: '/search' },
  ];

  const results = useMemo(() => {
    if (!query.trim()) return [];
    const lowerQuery = query.toLowerCase();
    return searchIndex.filter(
      (a: SearchArticle) =>
        a.title.toLowerCase().includes(lowerQuery) ||
        a.excerpt.toLowerCase().includes(lowerQuery) ||
        a.tags.some((t: string) => t.toLowerCase().includes(lowerQuery)) ||
        a.category.toLowerCase().includes(lowerQuery)
    );
  }, [query]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <Breadcrumb items={breadcrumbItems} />

      <header className="mb-8">
        <h1 className="text-3xl font-black text-gray-900 mb-4">Search Articles</h1>
        <div className="flex gap-3 max-w-2xl">
          <div className="flex-1 relative">
            <svg className="w-5 h-5 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by title, tag, or category..."
              className="w-full pl-12 pr-4 py-3 rounded-xl bg-white border border-gray-200 text-gray-700 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 text-sm"
            />
          </div>
        </div>
      </header>

      {query && (
        <div className="mb-6">
          <p className="text-sm text-gray-500">
            {results.length} result{results.length !== 1 ? 's' : ''} for &ldquo;<span className="font-semibold text-gray-700">{query}</span>&rdquo;
          </p>
        </div>
      )}

      {results.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {results.map((article: SearchArticle) => (
            <Link key={article.slug} href={`/article/${article.slug}/`} className="bg-white rounded-xl border border-gray-100 overflow-hidden hover:shadow-lg transition-shadow group">
              <div className="p-5">
                <span className="text-xs font-semibold text-blue-600 uppercase tracking-wider">{article.category}</span>
                <h3 className="text-lg font-bold text-gray-900 mt-2 group-hover:text-blue-600 transition-colors line-clamp-2">{article.title}</h3>
                <p className="text-sm text-gray-500 mt-2 line-clamp-2">{article.excerpt}</p>
                <div className="flex items-center gap-2 mt-3 text-xs text-gray-400">
                  <span>{article.author}</span>
                  <span>&bull;</span>
                  <span>{new Date(article.date).toLocaleDateString()}</span>
                  <span>&bull;</span>
                  <span>{article.readingTime}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      ) : query ? (
        <div className="bg-white rounded-xl border border-gray-100 p-12 text-center">
          <svg className="w-16 h-16 text-gray-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <h3 className="text-lg font-bold text-gray-900 mb-2">No results found</h3>
          <p className="text-sm text-gray-500">Try different keywords or browse our categories.</p>
        </div>
      ) : null}
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={
      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-200 rounded w-48 mb-4"></div>
          <div className="h-12 bg-gray-200 rounded w-full max-w-2xl"></div>
        </div>
      </div>
    }>
      <SearchContent />
    </Suspense>
  );
}
