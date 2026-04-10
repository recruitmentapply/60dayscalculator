// ============================================
// Site Configuration - 60daysCalculator
// ============================================

import { SiteConfig, Author, Category } from './types';

export const siteConfig: SiteConfig = {
  name: '60daysCalculator',
  title: '60daysCalculator - Your Trusted News & Insights Hub',
  description: 'Stay informed with expert-verified news, in-depth analysis, and trusted insights across technology, business, health, science, and lifestyle. Updated daily with 10-20 fresh articles.',
  url: 'https://60dayscalculator.com',
  language: 'en-US',
  logo: '/images/logos/logo.svg',
  favicon: '/favicon.ico',
  social: {
    twitter: 'https://twitter.com/60dayscalculator',
    facebook: 'https://facebook.com/60dayscalculator',
    instagram: 'https://instagram.com/60dayscalculator',
  },
  publisher: {
    name: '60daysCalculator Media',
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
    name: 'Sarah Mitchell',
    slug: 'sarah-mitchell',
    bio: 'Sarah is a senior technology journalist with over 12 years of experience covering AI, cybersecurity, and digital transformation. She has written for major tech publications and holds a Master\'s in Computer Science from MIT.',
    avatar: '/images/authors/sarah-mitchell.jpg',
    role: 'Senior Tech Editor',
    expertise: ['Artificial Intelligence', 'Cybersecurity', 'Cloud Computing', 'Digital Transformation'],
    socialLinks: {
      twitter: 'https://twitter.com/sarahmitchell',
      linkedin: 'https://linkedin.com/in/sarahmitchell',
      website: 'https://sarahmitchell.com',
    },
    credentials: ['M.S. Computer Science, MIT', 'Certified Information Security Manager (CISM)', 'Google Cloud Professional Architect'],
    experience: '12+ years in technology journalism, former tech lead at TechCrunch',
  },
  {
    name: 'Dr. James Chen',
    slug: 'dr-james-chen',
    bio: 'Dr. James Chen is a health and science correspondent with a Ph.D. in Molecular Biology. He bridges the gap between complex scientific research and accessible public understanding.',
    avatar: '/images/authors/dr-james-chen.jpg',
    role: 'Health & Science Editor',
    expertise: ['Medical Research', 'Biotechnology', 'Public Health', 'Neuroscience'],
    socialLinks: {
      twitter: 'https://twitter.com/drjameschen',
      linkedin: 'https://linkedin.com/in/drjameschen',
    },
    credentials: ['Ph.D. Molecular Biology, Stanford', 'Published researcher with 30+ peer-reviewed papers', 'WHO Health Communications Certified'],
    experience: '15+ years in science communication and medical journalism',
  },
  {
    name: 'Emily Rodriguez',
    slug: 'emily-rodriguez',
    bio: 'Emily is an award-winning business journalist specializing in startups, venture capital, and the global economy. She brings insights from Wall Street to Main Street.',
    avatar: '/images/authors/emily-rodriguez.jpg',
    role: 'Business & Finance Editor',
    expertise: ['Startups', 'Venture Capital', 'Global Markets', 'Financial Analysis'],
    socialLinks: {
      twitter: 'https://twitter.com/emilyrodriguez',
      linkedin: 'https://linkedin.com/in/emilyrodriguez',
      website: 'https://emilyrodriguez.com',
    },
    credentials: ['MBA, Wharton School of Business', 'CFA Charterholder', 'SABEW Award Winner 2023'],
    experience: '10+ years covering business and finance for Bloomberg and Reuters',
  },
  {
    name: 'Michael Park',
    slug: 'michael-park',
    bio: 'Michael is a lifestyle and culture writer who has traveled to over 50 countries. He covers travel, food, entertainment, and modern living with a global perspective.',
    avatar: '/images/authors/michael-park.jpg',
    role: 'Lifestyle & Culture Editor',
    expertise: ['Travel', 'Food & Cuisine', 'Entertainment', 'Cultural Trends'],
    socialLinks: {
      twitter: 'https://twitter.com/michaelpark',
      linkedin: 'https://linkedin.com/in/michaelpark',
    },
    credentials: ['B.A. Journalism, Columbia University', 'James Beard Award Nominee', 'National Geographic Explorer'],
    experience: '8+ years in lifestyle journalism, contributor to Condé Nast Traveler',
  },
  {
    name: 'David Thompson',
    slug: 'david-thompson',
    bio: 'David is a veteran world affairs correspondent who has reported from conflict zones and diplomatic summits across the globe. His reporting focuses on international relations and geopolitics.',
    avatar: '/images/authors/david-thompson.jpg',
    role: 'World Affairs Correspondent',
    expertise: ['International Relations', 'Geopolitics', 'Diplomacy', 'Defense'],
    socialLinks: {
      twitter: 'https://twitter.com/davidthompson',
      linkedin: 'https://linkedin.com/in/davidthompson',
    },
    credentials: ['M.A. International Relations, Georgetown', 'Pulitzer Prize Finalist 2022', 'Foreign Press Association Member'],
    experience: '18+ years covering international affairs for AP and BBC',
  },
];

export function getAuthorBySlug(slug: string): Author | undefined {
  return authors.find(a => a.slug === slug);
}

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find(c => c.slug === slug);
}
