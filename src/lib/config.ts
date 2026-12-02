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
export const MAINTAINER = 'Bethi Supraja';

/** Author page of the maintainer. */
export const MAINTAINER_URL = '/author/supraja/';

/** Public contact email for corrections and questions. */
export const CONTACT_EMAIL = 'suprajaprakash16@gmail.com';

export const authors: Author[] = [
  {
    name: 'Bethi Supraja',
    slug: 'supraja',
    bio: 'Bethi Supraja runs Recruitment Last Date To Apply and checks every last date on it against the recruiting organisation’s official notice. She holds a B.Tech degree.',
    avatar: '',
    role: 'Maintainer and date checker',
    expertise: ['Reading official recruitment notices', 'Tracking application deadlines and corrigenda'],
    socialLinks: {},
    credentials: ['B.Tech'],
    experience: '',
  },
];

export function getAuthorBySlug(slug: string): Author | undefined {
  return authors.find(a => a.slug === slug);
}

