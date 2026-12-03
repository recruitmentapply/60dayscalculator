// ============================================
// SEO Utilities - Structured Data & Meta Tags
// ============================================

import { BreadcrumbItem } from './types';
import { CONTACT_EMAIL } from './config';
import { siteConfig } from './config';

// Generate WebSite JSON-LD
export function generateWebsiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: siteConfig.name,
    url: siteConfig.url,
    description: siteConfig.description,
    publisher: {
      '@type': 'Organization',
      name: siteConfig.publisher.name,
      logo: {
        '@type': 'ImageObject',
        url: `${siteConfig.url}${siteConfig.publisher.logo}`,
      },
    },
  };
}

// Generate Organization JSON-LD. Only facts that are true and visible on the site.
export function generateOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: siteConfig.publisher.name,
    url: siteConfig.url,
    logo: `${siteConfig.url}${siteConfig.publisher.logo}`,
    description: siteConfig.description,
    contactPoint: { '@type': 'ContactPoint', contactType: 'corrections', email: CONTACT_EMAIL },
  };
}

// Generate Author JSON-LD. Only facts the author has confirmed.
export function generateAuthorSchema(author: {
  name: string;
  slug: string;
  bio: string;
  avatar: string;
  role: string;
  credentials: string[];
  socialLinks: Record<string, string | undefined>;
}) {
  const sameAs = Object.values(author.socialLinks).filter(Boolean);
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: author.name,
    url: `${siteConfig.url}/author/${author.slug}/`,
    ...(author.avatar && {
      image: author.avatar.startsWith('http') ? author.avatar : `${siteConfig.url}${author.avatar}`,
    }),
    description: author.bio,
    jobTitle: author.role,
    worksFor: { '@type': 'Organization', name: siteConfig.publisher.name, url: siteConfig.url },
    ...(sameAs.length > 0 && { sameAs }),
    hasCredential: author.credentials.map((c) => ({
      '@type': 'EducationalOccupationalCredential',
      credentialCategory: 'degree',
      name: c,
    })),
  };
}

// Generate BreadcrumbList JSON-LD
export function generateBreadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url.startsWith('http') ? item.url : `${siteConfig.url}${item.url}`,
    })),
  };
}

