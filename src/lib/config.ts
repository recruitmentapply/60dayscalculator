// ============================================
// Site Configuration - Recruitment Last Date To Apply
// ============================================

import { SiteConfig, Author } from './types';

export const siteConfig: SiteConfig = {
  name: 'Recruitment Last Date To Apply',
  title: 'Recruitment Last Date To Apply: Government Job Last Dates, Days Left and Official Links',
  description: 'Last dates to apply for Indian government recruitments, with days left and the official notice for each. Every date is checked against the official notice.',
  url: 'https://recruitmentlastdatetoapply.github.io',
  language: 'en-IN',
  logo: '/images/logos/logo.svg',
  favicon: '/favicon.ico',
  social: {
    twitter: 'https://twitter.com/recruitmentlastdatetoapply',
    facebook: 'https://facebook.com/recruitmentlastdatetoapply',
    instagram: 'https://instagram.com/recruitmentlastdatetoapply',
  },
  publisher: {
    name: 'Recruitment Last Date To Apply',
    logo: '/images/logos/logo.svg',
  },
};


/** Public place to report a wrong date or a missing recruitment (GitHub issues on this site's repository). */
export const REPORT_URL =
  'https://github.com/recruitmentlastdatetoapply/recruitmentlastdatetoapply.github.io/issues/new?title=' +
  encodeURIComponent('Wrong date / missing recruitment: ') +
  '&body=' +
  encodeURIComponent('Recruitment name:\nWhat is wrong or missing:\nLink to the official notice:\n');

/** The person who maintains the site and checks the dates. */
export const MAINTAINER = 'Supraja';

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

