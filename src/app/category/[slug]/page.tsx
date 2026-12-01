import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getArticlesByCategory } from '@/lib/articles';
import { getCategoryBySlug, categories } from '@/lib/config';
import ArticleCard from '@/components/ArticleCard';
import Breadcrumb from '@/components/Breadcrumb';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return categories.map((cat) => ({ slug: cat.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) return {};
  return {
    title: `${category.name} News & Articles`,
    description: category.description,
    openGraph: { title: `${category.name} - Recruitment Last Date To Apply`, description: category.description },
  };
}

export default async function CategoryPage({ params }: PageProps) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) notFound();

  const articles = await getArticlesByCategory(category.name);

  const breadcrumbItems = [
    { name: 'Home', url: '/' },
    { name: category.name, url: `/category/${slug}` },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <Breadcrumb items={breadcrumbItems} />

      <header className="mb-8">
        <div className="flex items-center gap-3 mb-3">
          <span className="w-3 h-3 rounded-full" style={{ backgroundColor: category.color }} />
          <h1 className="text-3xl md:text-4xl font-black text-gray-900">{category.name}</h1>
        </div>
        <p className="text-gray-600 text-lg">{category.description}</p>
        <span className="text-sm text-gray-400 mt-2 block">{articles.length} articles</span>
      </header>

      {articles.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {articles.map((article) => (
            <ArticleCard key={article.slug} article={article} />
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-xl border border-gray-100 p-12 text-center">
          <h3 className="text-lg font-bold text-gray-900 mb-2">No Articles in {category.name}</h3>
          <p className="text-sm text-gray-500">Check back soon for articles in this category.</p>
        </div>
      )}
    </div>
  );
}
