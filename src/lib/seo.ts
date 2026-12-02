// ============================================
// SEO Utilities - Structured Data & Meta Tags
// ============================================

import { Article, BreadcrumbItem } from './types';
import { siteConfig } from './config';

// Generate Article JSON-LD (Schema.org)
export function generateArticleSchema(article: Article) {
  return {
    '@context': 'https://schema.org',
    '@type': 'NewsArticle',
    headline: article.title,
    description: article.metaDescription || article.excerpt,
    image: article.featuredImage.startsWith('http')
      ? article.featuredImage
      : `${siteConfig.url}${article.featuredImage}`,
    datePublished: article.date,
    dateModified: article.modified || article.date,
    author: {
      '@type': 'Person',
      name: article.author.name,
      url: `${siteConfig.url}/author/${article.author.slug}`,
    },
    publisher: {
      '@type': 'Organization',
      name: siteConfig.publisher.name,
      logo: {
        '@type': 'ImageObject',
        url: `${siteConfig.url}${siteConfig.publisher.logo}`,
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${siteConfig.url}/article/${article.slug}`,
    },
    wordCount: article.wordCount,
    articleSection: article.category,
    keywords: article.tags.join(', '),
    ...(article.factChecked && {
      reviewedBy: {
        '@type': 'Person',
        name: article.factCheckedBy || 'Editorial Team',
      },
    }),
  };
}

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
    contactPoint: { '@type': 'ContactPoint', contactType: 'corrections', email: 'suprajaprakash16@gmail.com' },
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

// Generate FAQ JSON-LD
export function generateFAQSchema(faqs: { question: string; answer: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(faq => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}
