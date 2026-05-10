// ============================================
// Search Index - Static data for client-side search
// Generated at build time by scripts/generate-search-index.js
// ============================================

export interface SearchArticle {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  date: string;
  readingTime: string;
  tags: string[];
}

// This file is auto-replaced at build time with actual article data
// See scripts/generate-search-index.js
import searchData from '../../public/search-index.json';

export const searchIndex: SearchArticle[] = searchData as SearchArticle[];
