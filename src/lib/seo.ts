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
        name: article.factCheckedBy || '60daysCalculator Editorial Team',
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
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${siteConfig.url}/search?q={search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    },
  };
}

// Generate Organization JSON-LD (E-E-A-T)
export function generateOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'NewsMediaOrganization',
    name: siteConfig.publisher.name,
    url: siteConfig.url,
    logo: `${siteConfig.url}${siteConfig.publisher.logo}`,
    sameAs: [
      siteConfig.social.twitter,
      siteConfig.social.facebook,
      siteConfig.social.instagram,
    ],
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'editorial',
      email: 'editor@60dayscalculator.com',
    },
    ethicsPolicy: `${siteConfig.url}/about#ethics`,
    correctionsPolicy: `${siteConfig.url}/about#corrections`,
    verificationFactCheckingPolicy: `${siteConfig.url}/about#fact-checking`,
    foundingDate: '2024-01-01',
    masthead: `${siteConfig.url}/about#team`,
  };
}

// Generate Author JSON-LD (E-E-A-T)
export function generateAuthorSchema(author: {
  name: string;
  slug: string;
  bio: string;
  avatar: string;
  role: string;
  credentials: string[];
  socialLinks: Record<string, string | undefined>;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: author.name,
    url: `${siteConfig.url}/author/${author.slug}`,
    image: author.avatar.startsWith('http')
      ? author.avatar
      : `${siteConfig.url}${author.avatar}`,
    description: author.bio,
    jobTitle: author.role,
    worksFor: {
      '@type': 'Organization',
      name: siteConfig.publisher.name,
    },
    sameAs: Object.values(author.socialLinks).filter(Boolean),
    hasCredential: author.credentials.map(c => ({
      '@type': 'EducationalOccupationalCredential',
      credentialCategory: 'certification',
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
