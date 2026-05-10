import Link from 'next/link';
import { Article } from '@/lib/types';
import { format } from 'date-fns';

interface ArticleCardProps {
  article: Article;
  variant?: 'default' | 'featured' | 'horizontal' | 'compact';
}

export default function ArticleCard({ article, variant = 'default' }: ArticleCardProps) {
  const categoryColors: Record<string, string> = {
    technology: 'bg-blue-100 text-blue-700',
    business: 'bg-emerald-100 text-emerald-700',
    health: 'bg-red-100 text-red-700',
    science: 'bg-purple-100 text-purple-700',
    lifestyle: 'bg-amber-100 text-amber-700',
    world: 'bg-cyan-100 text-cyan-700',
    education: 'bg-pink-100 text-pink-700',
    sports: 'bg-orange-100 text-orange-700',
  };

  const catClass = categoryColors[article.category.toLowerCase()] || 'bg-gray-100 text-gray-700';

  if (variant === 'featured') {
    return (
      <article className="group relative rounded-2xl overflow-hidden bg-gray-900 shadow-2xl hover:shadow-3xl transition-all duration-500">
        <div className="aspect-[16/9] md:aspect-[21/9] overflow-hidden">
          {article.featuredImage ? (
            <img
              src={article.featuredImage}
              alt={article.featuredImageAlt || article.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              loading="lazy"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-blue-600 via-purple-600 to-pink-500 flex items-center justify-center">
              <span className="text-white text-6xl font-black opacity-20">60DC</span>
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
        </div>
        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
          <div className="flex items-center gap-3 mb-3">
            <span className={`text-xs font-bold px-3 py-1 rounded-full ${catClass}`}>
              {article.category}
            </span>
            {article.factChecked && (
              <span className="text-xs font-medium px-2 py-1 rounded-full bg-green-500/20 text-green-300 flex items-center gap-1">
                <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                Fact Checked
              </span>
            )}
          </div>
          <Link href={`/article/${article.slug}`}>
            <h2 className="text-2xl md:text-4xl font-black text-white mb-3 group-hover:text-blue-300 transition-colors leading-tight">
              {article.title}
            </h2>
          </Link>
          <p className="text-gray-300 text-sm md:text-base mb-4 line-clamp-2">{article.excerpt}</p>
          <div className="flex items-center gap-4 text-xs text-gray-400">
            <span className="font-semibold text-white hover:text-blue-300">
              {article.author.name}
            </span>
            <span>{format(new Date(article.date), 'MMM dd, yyyy')}</span>
            <span>{article.readingTime}</span>
          </div>
        </div>
      </article>
    );
  }

  if (variant === 'horizontal') {
    return (
      <article className="group flex gap-4 bg-white rounded-xl overflow-hidden hover:shadow-lg transition-all duration-300 border border-gray-100">
        <div className="w-32 h-32 md:w-48 md:h-36 flex-shrink-0 overflow-hidden">
          {article.featuredImage ? (
            <img
              src={article.featuredImage}
              alt={article.featuredImageAlt || article.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              loading="lazy"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-blue-100 to-purple-100 flex items-center justify-center">
              <span className="text-blue-300 text-2xl font-black">60DC</span>
            </div>
          )}
        </div>
        <div className="flex flex-col justify-center py-3 pr-4 flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1.5">
            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${catClass}`}>
              {article.category}
            </span>
            <span className="text-[10px] text-gray-400">{article.readingTime}</span>
          </div>
          <Link href={`/article/${article.slug}`}>
            <h3 className="font-bold text-gray-900 group-hover:text-blue-600 transition-colors line-clamp-2 text-sm md:text-base leading-snug">
              {article.title}
            </h3>
          </Link>
          <p className="text-xs text-gray-500 mt-1 line-clamp-1 hidden md:block">{article.excerpt}</p>
          <div className="flex items-center gap-2 mt-2 text-[10px] text-gray-400">
            <span className="font-medium text-gray-600">{article.author.name}</span>
            <span>&bull;</span>
            <span>{format(new Date(article.date), 'MMM dd, yyyy')}</span>
          </div>
        </div>
      </article>
    );
  }

  if (variant === 'compact') {
    return (
      <article className="group flex gap-3 py-3 border-b border-gray-100 last:border-0">
        <div className="w-2 h-2 rounded-full mt-2 flex-shrink-0" style={{ backgroundColor: categoryColors[article.category.toLowerCase()]?.includes('blue') ? '#3B82F6' : '#6B7280' }} />
        <div className="min-w-0">
          <Link href={`/article/${article.slug}`}>
            <h4 className="text-sm font-semibold text-gray-800 group-hover:text-blue-600 transition-colors line-clamp-2 leading-snug">
              {article.title}
            </h4>
          </Link>
          <div className="flex items-center gap-2 mt-1 text-[10px] text-gray-400">
            <span>{format(new Date(article.date), 'MMM dd')}</span>
            <span>&bull;</span>
            <span>{article.readingTime}</span>
          </div>
        </div>
      </article>
    );
  }

  // Default card
  return (
    <article className="group bg-white rounded-xl overflow-hidden hover:shadow-xl transition-all duration-300 border border-gray-100">
      <div className="aspect-[16/10] overflow-hidden relative">
        {article.featuredImage ? (
          <img
            src={article.featuredImage}
            alt={article.featuredImageAlt || article.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center">
            <span className="text-blue-200 text-4xl font-black">60DC</span>
          </div>
        )}
        {article.factChecked && (
          <div className="absolute top-3 right-3">
            <span className="text-[10px] font-bold px-2 py-1 rounded-full bg-green-500 text-white flex items-center gap-1">
              <svg className="w-2.5 h-2.5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
              Verified
            </span>
          </div>
        )}
      </div>
      <div className="p-5">
        <div className="flex items-center gap-2 mb-3">
          <Link href={`/category/${article.category.toLowerCase()}`}>
            <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full ${catClass} hover:opacity-80 transition-opacity`}>
              {article.category}
            </span>
          </Link>
          <span className="text-[10px] text-gray-400">{article.readingTime}</span>
        </div>
        <Link href={`/article/${article.slug}`}>
          <h3 className="font-bold text-gray-900 group-hover:text-blue-600 transition-colors line-clamp-2 text-lg leading-snug mb-2">
            {article.title}
          </h3>
        </Link>
        <p className="text-sm text-gray-500 line-clamp-2 mb-4">{article.excerpt}</p>
        <div className="flex items-center justify-between pt-3 border-t border-gray-50">
          <Link href={`/author/${article.author.slug}`} className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-full bg-gradient-to-br from-blue-400 to-purple-400 flex items-center justify-center">
              <span className="text-white text-[10px] font-bold">{article.author.name.charAt(0)}</span>
            </div>
            <span className="text-xs font-medium text-gray-700 hover:text-blue-600 transition-colors">{article.author.name}</span>
          </Link>
          <span className="text-[10px] text-gray-400">{format(new Date(article.date), 'MMM dd, yyyy')}</span>
        </div>
      </div>
    </article>
  );
}
