# 60daysCalculator - Your Trusted News & Insights Hub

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
- **GitHub Actions** - Automated build and deploy pipeline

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
node scripts/create-article.js --title "Your Article Title" --category Technology --author sarah-mitchell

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
author: "Sarah Mitchell"
authorSlug: "sarah-mitchell"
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
60dayscalculator/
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
└── .github/workflows/      # GitHub Actions CI/CD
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

## Authors

| Name | Role | Expertise |
|------|------|-----------|
| Sarah Mitchell | Senior Tech Editor | AI, Cybersecurity, Cloud |
| Dr. James Chen | Health & Science Editor | Medical Research, Biotech |
| Emily Rodriguez | Business & Finance Editor | Startups, Markets, Finance |
| Michael Park | Lifestyle & Culture Editor | Travel, Food, Entertainment |
| David Thompson | World Affairs Correspondent | Geopolitics, Diplomacy |

## Deployment

The project includes GitHub Actions for automated building. Deploy to:
- **Vercel**: `npx vercel` (recommended for Next.js)
- **Netlify**: Configure build command as `npm run build`
- **GitHub Pages**: Uncomment the deploy job in `.github/workflows/deploy.yml`

## License

MIT
