'use client';

import Link from 'next/link';
import { Article } from '@/lib/types';
import { categories } from '@/lib/config';
import ArticleCard from './ArticleCard';

interface SidebarProps {
  recentArticles: Article[];
  popularTags?: { tag: string; count: number }[];
}

export default function Sidebar({ recentArticles, popularTags = [] }: SidebarProps) {
  return (
    <aside className="space-y-8">
      {/* Trending Now */}
      <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
        <div className="px-5 py-4 border-b border-gray-100 flex items-center gap-2">
          <svg className="w-5 h-5 text-red-500" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M12.395 2.553a1 1 0 00-1.45-.385c-.345.23-.614.558-.822.88-.214.33-.403.713-.57 1.116-.334.804-.614 1.768-.84 2.734a31.365 31.365 0 00-.613 3.58 2.64 2.64 0 01-.945-1.067c-.328-.68-.398-1.534-.398-2.654A1 1 0 005.05 6.05 6.981 6.981 0 003 11a7 7 0 1011.95-4.95c-.592-.591-.98-.985-1.348-1.467-.363-.476-.724-1.063-1.207-2.03zM12.12 15.12A3 3 0 017 13s.879.5 2.5.5c0-1 .5-4 1.25-4.5.5 1 .786 1.293 1.371 1.879A2.99 2.99 0 0113 13a2.99 2.99 0 01-.879 2.121z" clipRule="evenodd" />
          </svg>
          <h3 className="font-bold text-gray-900 text-sm">Trending Now</h3>
        </div>
        <div className="px-5 py-2">
          {recentArticles.slice(0, 5).map((article, index) => (
            <div key={article.slug} className="flex gap-3 py-3 border-b border-gray-50 last:border-0">
              <span className="text-2xl font-black text-gray-200 w-8 flex-shrink-0">{String(index + 1).padStart(2, '0')}</span>
              <div className="min-w-0">
                <Link href={`/article/${article.slug}`} className="text-sm font-semibold text-gray-800 hover:text-blue-600 transition-colors line-clamp-2 leading-snug">
                  {article.title}
                </Link>
                <span className="text-[10px] text-gray-400 mt-1 block">{article.readingTime}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Categories */}
      <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
        <div className="px-5 py-4 border-b border-gray-100">
          <h3 className="font-bold text-gray-900 text-sm">Categories</h3>
        </div>
        <div className="p-4 grid grid-cols-2 gap-2">
          {categories.map((cat) => (
            <Link
              key={cat.slug}
              href={`/category/${cat.slug}`}
              className="flex items-center gap-2 px-3 py-2.5 rounded-lg hover:bg-gray-50 transition-colors group"
            >
              <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: cat.color }} />
              <span className="text-xs font-medium text-gray-600 group-hover:text-gray-900 truncate">{cat.name}</span>
            </Link>
          ))}
        </div>
      </div>

      {/* Popular Tags */}
      {popularTags.length > 0 && (
        <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
          <div className="px-5 py-4 border-b border-gray-100">
            <h3 className="font-bold text-gray-900 text-sm">Popular Tags</h3>
          </div>
          <div className="p-4 flex flex-wrap gap-2">
            {popularTags.slice(0, 15).map(({ tag, count }) => (
              <Link
                key={tag}
                href={`/search?q=${encodeURIComponent(tag)}`}
                className="text-xs px-3 py-1.5 bg-gray-50 text-gray-600 rounded-full hover:bg-blue-50 hover:text-blue-600 transition-colors border border-gray-100"
              >
                {tag} <span className="text-gray-400">({count})</span>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Newsletter Sidebar */}
      <div className="bg-gradient-to-br from-blue-600 to-purple-700 rounded-xl p-6 text-white">
        <h3 className="font-bold text-lg mb-2">Daily Newsletter</h3>
        <p className="text-blue-100 text-sm mb-4">Get 10-20 fresh articles delivered to your inbox every morning.</p>
        <form onSubmit={(e) => e.preventDefault()} className="space-y-2">
          <input
            type="email"
            placeholder="your@email.com"
            className="w-full px-4 py-2.5 rounded-lg bg-white/10 border border-white/20 text-white placeholder-blue-200 text-sm focus:outline-none focus:border-white/50 focus:ring-1 focus:ring-white/30"
          />
          <button className="w-full px-4 py-2.5 bg-white text-blue-700 rounded-lg text-sm font-bold hover:bg-blue-50 transition-colors">
            Subscribe Free
          </button>
        </form>
      </div>

      {/* E-E-A-T Trust Section */}
      <div className="bg-white rounded-xl border border-gray-100 p-5">
        <h3 className="font-bold text-gray-900 text-sm mb-4">Why Trust Us</h3>
        <div className="space-y-3">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
              <svg className="w-4 h-4 text-green-600" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
            </div>
            <div>
              <p className="text-xs font-semibold text-gray-800">Fact-Checked Content</p>
              <p className="text-[10px] text-gray-500">Every article undergoes rigorous fact-checking</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
              <svg className="w-4 h-4 text-blue-600" fill="currentColor" viewBox="0 0 20 20"><path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838l-2.727 1.17 1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3zM3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89 11.115 11.115 0 01.25-3.762zM9.3 16.573A9.026 9.026 0 007 14.935v-3.547l1.657.71a3 3 0 002.686 0l1.657-.71v3.547a9.026 9.026 0 00-2.3 1.638z" /></svg>
            </div>
            <div>
              <p className="text-xs font-semibold text-gray-800">Expert Authors</p>
              <p className="text-[10px] text-gray-500">Written by credentialed subject-matter experts</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
              <svg className="w-4 h-4 text-purple-600" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
            </div>
            <div>
              <p className="text-xs font-semibold text-gray-800">Editorial Standards</p>
              <p className="text-[10px] text-gray-500">Adhering to highest journalistic standards</p>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
