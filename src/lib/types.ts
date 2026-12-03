// ============================================
// Recruitment Last Date To Apply - Type Definitions
// ============================================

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

export interface SiteConfig {
  name: string;
  title: string;
  description: string;
  url: string;
  language: string;
  logo: string;
  favicon: string;
  publisher: {
    name: string;
    logo: string;
  };
}

export interface BreadcrumbItem {
  name: string;
  url: string;
}
