// ============================================
// Site Configuration - Recruitment Last Date To Apply
// ============================================

import { SiteConfig, Author, Category } from './types';

export const siteConfig: SiteConfig = {
  name: 'Recruitment Last Date To Apply',
  title: 'Recruitment Last Date To Apply - Your Trusted News & Insights Hub',
  description: 'Stay informed with expert-verified news, in-depth analysis, and trusted insights across technology, business, health, science, and lifestyle. Updated daily with 10-20 fresh articles.',
  url: 'https://recruitmentlastdatetoapply.github.io',
  language: 'en-US',
  logo: '/images/logos/logo.svg',
  favicon: '/favicon.ico',
  social: {
    twitter: 'https://twitter.com/recruitmentlastdatetoapply',
    facebook: 'https://facebook.com/recruitmentlastdatetoapply',
    instagram: 'https://instagram.com/recruitmentlastdatetoapply',
  },
  publisher: {
    name: 'Recruitment Last Date To Apply Media',
    logo: '/images/logos/logo.svg',
  },
};

export const categories: Category[] = [
  { name: 'Technology', slug: 'technology', description: 'Latest tech news, AI, software, gadgets and digital innovation', color: '#3B82F6' },
  { name: 'Business', slug: 'business', description: 'Business news, startups, finance, markets and economy', color: '#10B981' },
  { name: 'Health', slug: 'health', description: 'Health tips, medical news, wellness and fitness', color: '#EF4444' },
  { name: 'Science', slug: 'science', description: 'Scientific discoveries, research, space and environment', color: '#8B5CF6' },
  { name: 'Lifestyle', slug: 'lifestyle', description: 'Lifestyle tips, travel, food, culture and entertainment', color: '#F59E0B' },
  { name: 'World', slug: 'world', description: 'International news, politics, and global affairs', color: '#06B6D4' },
  { name: 'Education', slug: 'education', description: 'Education news, learning resources, and academic insights', color: '#EC4899' },
  { name: 'Sports', slug: 'sports', description: 'Sports news, scores, analysis and athlete stories', color: '#F97316' },
];

export const authors: Author[] = [
  {
    name: 'Supraja',
    slug: 'supraja',
    bio: 'Supraja is a passionate education and technology writer with a B.Tech in Computer Science and Engineering. She specializes in making complex educational topics accessible and actionable for readers.',
    avatar: '/images/authors/supraja.jpg',
    role: 'Editor & Writer',
    expertise: ['Education', 'Technology', 'Computer Science', 'EdTech'],
    socialLinks: {
      twitter: 'https://twitter.com/supraja',
      linkedin: 'https://linkedin.com/in/supraja',
    },
    credentials: ['B.Tech in Computer Science & Engineering'],
    experience: '5+ years in education and technology content writing',
  },
];

export function getAuthorBySlug(slug: string): Author | undefined {
  return authors.find(a => a.slug === slug);
}

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find(c => c.slug === slug);
}
