// ============================================
// Recruitment Last Date To Apply - Type Definitions
// ============================================

export interface Article {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  htmlContent: string;
  date: string;
  modified?: string;
  author: AuthorRef;
  category: string;
  tags: string[];
  featuredImage: string;
  featuredImageAlt: string;
  readingTime: string;
  wordCount: number;
  published: boolean;
  featured?: boolean;
  // SEO fields
  metaTitle?: string;
  metaDescription?: string;
  canonicalUrl?: string;
  // E-E-A-T fields
  sources?: string[];
  factChecked?: boolean;
  factCheckedBy?: string;
  lastReviewedDate?: string;
  expertReviewed?: boolean;
}

export interface AuthorRef {
  name: string;
  slug: string;
}

export interface Author {
  name: string;
  slug: string;
  bio: string;
  avatar: string;
  role: string;
  expertise: string[];
  socialLinks: {
    twitter?: string;
    linkedin?: string;
    website?: string;
  };
  // E-E-A-T
  credentials: string[];
  experience: string;
}

export interface Category {
  name: string;
  slug: string;
  description: string;
  color: string;
}

export interface SiteConfig {
  name: string;
  title: string;
  description: string;
  url: string;
  language: string;
  logo: string;
  favicon: string;
  social: {
    twitter: string;
    facebook: string;
    instagram: string;
  };
  publisher: {
    name: string;
    logo: string;
  };
}

export interface PaginationProps {
  currentPage: number;
  totalPages: number;
  basePath: string;
}

export interface BreadcrumbItem {
  name: string;
  url: string;
}
