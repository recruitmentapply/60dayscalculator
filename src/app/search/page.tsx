import { Metadata } from 'next';
import { searchArticles, getAllArticles } from '@/lib/articles';
import ArticleCard from '@/components/ArticleCard';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: 'Search Articles',
  description: 'Search through our entire library of expert-verified news articles and insights.',
};

interface PageProps {
  searchParams: Promise<{ q?: string }>;
}

export default async function SearchPage({ searchParams }: PageProps) {
  const { q } = await searchParams;
  const query = q || '';
  const results = query ? await searchArticles(query) : [];

  const breadcrumbItems = [
    { name: 'Home', url: '/' },
    { name: 'Search', url: '/search' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <Breadcrumb items={breadcrumbItems} />

      <header className="mb-8">
        <h1 className="text-3xl font-black text-gray-900 mb-4">Search Articles</h1>
        <form action="/search" method="GET" className="flex gap-3 max-w-2xl">
          <div className="flex-1 relative">
            <svg className="w-5 h-5 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              name="q"
              defaultValue={query}
              placeholder="Search by title, tag, or category..."
              className="w-full pl-12 pr-4 py-3 rounded-xl bg-white border border-gray-200 text-gray-700 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 text-sm"
            />
          </div>
          <button
            type="submit"
            className="px-6 py-3 bg-blue-600 text-white rounded-xl font-semibold text-sm hover:bg-blue-700 transition-colors"
          >
            Search
          </button>
        </form>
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
          {results.map((article) => (
            <ArticleCard key={article.slug} article={article} />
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
