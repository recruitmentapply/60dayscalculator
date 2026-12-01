# Recruitment Last Date To Apply - Your Trusted News & Insights Hub

A modern, SEO-optimized news blog built with Next.js. No database required - all articles are stored as Markdown files.

## Features

- **No Database Required** - File-based article system using Markdown
- **Google SEO Optimized** - Structured data (JSON-LD), meta tags, sitemap, robots.txt
- **E-E-A-T Compliant** - Experience, Expertise, Authoritativeness, Trustworthiness signals
- **Daily Article Publishing** - CLI tool to create 10-20 articles daily
- **RSS Feed** - Auto-generated RSS feed at `/rss.xml`
- **Full-Text Search** - Built-in article search
- **Responsive Design** - Mobile-first with Tailwind CSS
- **Author Pages** - Individual author profiles with credentials
- **Category System** - 8 categories: Technology, Business, Health, Science, Lifestyle, World, Education, Sports
- **Fact-Check Badges** - Visual trust indicators on articles
- **Social Sharing** - Share buttons for Twitter, Facebook, LinkedIn, Email
- **Breadcrumbs** - SEO-friendly breadcrumb navigation
- **Reading Time** - Auto-calculated reading time and word count
- **Vercel Deployment** - Automatic builds and deploys on every push

## Quick Start

```bash
# Install dependencies
npm install

# Create sample articles (10-20)
npm run batch-articles    # Creates 15 articles
npm run batch-20          # Creates 20 articles

# Start development server
npm run dev

# Build for production
npm run build
npm start
```

## Creating Articles

### Using the CLI Tool

```bash
# Create a batch of 15 sample articles
node scripts/create-article.js --batch 15

# Create a single article
node scripts/create-article.js --title "Your Article Title" --category Technology --author supraja

# Create a featured article
node scripts/create-article.js --title "Breaking News" --category World --featured
```

### Manual Creation

Create a `.md` file in `content/articles/` with this frontmatter:

```markdown
---
title: "Your Article Title"
excerpt: "Brief description of the article"
date: "2026-04-10T10:00:00.000Z"
author: "Supraja"
authorSlug: "supraja"
category: "Technology"
tags: ["AI", "machine learning", "innovation"]
featuredImage: "/images/articles/your-slug.jpg"
published: true
featured: false
factChecked: true
factCheckedBy: "Editorial Team"
sources:
  - "https://source1.com"
  - "Academic Journal, Vol 1, 2026"
---

Your article content in Markdown...
```

## Project Structure

```
recruitmentlastdatetoapply/
├── content/articles/       # Markdown article files (no database!)
├── public/                 # Static assets
├── scripts/
│   └── create-article.js   # Article creation CLI tool
├── src/
│   ├── app/                # Next.js App Router pages
│   │   ├── article/[slug]/ # Individual article pages
│   │   ├── author/[slug]/  # Author profile pages
│   │   ├── category/[slug]/# Category listing pages
│   │   ├── search/         # Search page
│   │   ├── about/          # About page (E-E-A-T)
│   │   ├── contact/        # Contact page
│   │   ├── privacy-policy/ # Privacy policy
│   │   ├── terms/          # Terms of service
│   │   ├── sitemap.ts      # Dynamic sitemap
│   │   ├── robots.ts       # Robots.txt
│   │   └── rss.xml/        # RSS feed
│   ├── components/         # React components
│   └── lib/                # Utilities, config, types
└── public/admin/            # Admin CMS dashboard
```

## SEO Features

- Dynamic sitemap generation (`/sitemap.xml`)
- Robots.txt configuration (`/robots.txt`)
- JSON-LD structured data (Article, WebSite, Organization, Author, BreadcrumbList)
- Open Graph and Twitter Card meta tags
- Canonical URLs
- RSS feed (`/rss.xml`)
- Google Search Console verification ready

## E-E-A-T Implementation

- **Experience**: Author bios with years of experience
- **Expertise**: Verifiable credentials and certifications
- **Authoritativeness**: Source citations, fact-check badges
- **Trustworthiness**: Editorial standards, corrections policy, transparent fact-checking

## Author

| Name | Role | Expertise |
|------|------|-----------|
| Supraja | Education Expert | B.Tech CSE, Education, 5+ years experience |

## Deployment

This project is deployed on **Vercel** (recommended for Next.js).

- Push to `main` branch → Vercel auto-builds and deploys
- Every PR gets an automatic preview deployment
- Custom domain: `recruitmentlastdatetoapply.github.io`

### Admin CMS

Access the admin dashboard at `/admin/` to create, edit, and delete articles.
The admin uses GitHub API (Personal Access Token) to commit markdown files directly to the repo, which triggers Vercel to redeploy automatically.

## License

MIT
