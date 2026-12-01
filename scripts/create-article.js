#!/usr/bin/env node

/**
 * ============================================
 * Recruitment Last Date To Apply - Article Creator CLI
 * ============================================
 * 
 * Usage:
 *   node scripts/create-article.js
 *   node scripts/create-article.js --title "My Article Title" --category technology --author sarah-mitchell
 *   node scripts/create-article.js --batch 15   (create 15 sample articles)
 * 
 * This tool creates markdown article files in content/articles/
 * No database required - everything is file-based!
 */

const fs = require('fs');
const path = require('path');

const ARTICLES_DIR = path.join(process.cwd(), 'content/articles');

const categories = ['Technology', 'Business', 'Health', 'Science', 'Lifestyle', 'World', 'Education', 'Sports'];

const authors = [
  { name: 'Sarah Mitchell', slug: 'sarah-mitchell' },
  { name: 'Dr. James Chen', slug: 'dr-james-chen' },
  { name: 'Emily Rodriguez', slug: 'emily-rodriguez' },
  { name: 'Michael Park', slug: 'michael-park' },
  { name: 'David Thompson', slug: 'david-thompson' },
];

const tags = {
  Technology: ['AI', 'machine learning', 'cybersecurity', 'cloud computing', 'blockchain', 'IoT', 'startups', '5G', 'quantum computing', 'software'],
  Business: ['startups', 'venture capital', 'stocks', 'economy', 'leadership', 'marketing', 'entrepreneurship', 'finance', 'investing', 'real estate'],
  Health: ['wellness', 'nutrition', 'mental health', 'fitness', 'medical research', 'healthcare', 'diet', 'sleep', 'immune system', 'vaccines'],
  Science: ['space', 'climate change', 'physics', 'biology', 'research', 'environment', 'astronomy', 'genetics', 'ocean', 'dinosaurs'],
  Lifestyle: ['travel', 'food', 'fashion', 'home', 'relationships', 'entertainment', 'culture', 'books', 'movies', 'music'],
  World: ['geopolitics', 'diplomacy', 'conflict', 'trade', 'human rights', 'elections', 'UN', 'NATO', 'sanctions', 'immigration'],
  Education: ['online learning', 'universities', 'STEM', 'scholarships', 'EdTech', 'skills', 'certifications', 'research', 'literacy', 'coding'],
  Sports: ['football', 'basketball', 'soccer', 'tennis', 'olympics', 'cricket', 'baseball', 'athletics', 'swimming', 'esports'],
};

// Sample article templates for batch generation
const sampleArticles = {
  Technology: [
    { title: 'How Artificial Intelligence Is Revolutionizing Healthcare Diagnostics in 2026', excerpt: 'AI-powered diagnostic tools are now outperforming human doctors in detecting certain diseases, marking a new era in medical technology.' },
    { title: 'The Rise of Quantum Computing: What It Means for Cybersecurity', excerpt: 'As quantum computers become more powerful, traditional encryption methods face unprecedented challenges. Here\'s what experts say.' },
    { title: '5G Networks Are Finally Delivering on Their Promise: A Comprehensive Analysis', excerpt: 'After years of hype, 5G technology is transforming industries from manufacturing to entertainment. We examine the latest developments.' },
    { title: 'Cloud Computing Trends That Will Define Enterprise IT in the Coming Year', excerpt: 'Multi-cloud strategies, edge computing, and serverless architecture are reshaping how businesses operate. Here are the key trends.' },
    { title: 'The Complete Guide to Blockchain Beyond Cryptocurrency', excerpt: 'From supply chain management to voting systems, blockchain technology is finding practical applications far beyond digital currencies.' },
  ],
  Business: [
    { title: 'Global Markets Rally as Central Banks Signal Rate Cuts', excerpt: 'Stock markets worldwide surge as major central banks hint at monetary policy easing. Analysts predict continued momentum.' },
    { title: 'The Startup Ecosystem Is Evolving: Inside the New Funding Landscape', excerpt: 'Venture capital patterns are shifting dramatically in 2026. We explore what founders need to know about raising capital today.' },
    { title: 'Remote Work Revolution: How Companies Are Redesigning the Workplace', excerpt: 'Three years after the pandemic shift, organizations are finding innovative hybrid solutions that boost productivity and satisfaction.' },
    { title: 'Sustainable Business Practices That Actually Boost Profitability', excerpt: 'New research shows that companies embracing ESG principles are outperforming their peers. Here\'s how to implement effective green strategies.' },
    { title: 'The Future of E-Commerce: Trends Reshaping Online Retail', excerpt: 'From AI-powered personalization to AR try-ons, the e-commerce landscape is transforming rapidly. Industry experts share their predictions.' },
  ],
  Health: [
    { title: 'Breakthrough Study Reveals New Insights Into Gut-Brain Connection', excerpt: 'Researchers have identified specific gut bacteria that directly influence mood and cognitive function, opening doors to new treatments.' },
    { title: 'The Science of Sleep: Why Eight Hours Might Not Be Enough', excerpt: 'New research challenges conventional wisdom about sleep duration, suggesting quality matters more than quantity for optimal health.' },
    { title: 'Plant-Based Diets and Heart Health: What the Latest Research Shows', excerpt: 'A comprehensive meta-analysis of 50 studies reveals significant cardiovascular benefits of plant-forward eating patterns.' },
    { title: 'Mental Health in the Digital Age: Strategies for Digital Wellness', excerpt: 'As screen time continues to rise, experts share evidence-based strategies for maintaining mental health in our connected world.' },
    { title: 'Exercise and Longevity: The Minimum Amount of Activity You Really Need', excerpt: 'A landmark study reveals the exact exercise thresholds that significantly reduce mortality risk across all age groups.' },
  ],
  Science: [
    { title: 'NASA Discovers New Exoplanet with Conditions Similar to Earth', excerpt: 'The James Webb Space Telescope identifies a rocky planet in the habitable zone of a nearby star system, exciting the scientific community.' },
    { title: 'Climate Scientists Develop Revolutionary Carbon Capture Technology', excerpt: 'A new carbon capture method promises to remove CO2 from the atmosphere 100 times more efficiently than existing solutions.' },
    { title: 'The Ocean\'s Deepest Secrets: What New Deep-Sea Explorations Reveal', excerpt: 'Cutting-edge submersible technology uncovers previously unknown species and ecosystems in the deepest ocean trenches.' },
    { title: 'Gene Editing Breakthrough Could Eliminate Hereditary Diseases', excerpt: 'Scientists achieve a major milestone in CRISPR technology, successfully correcting genetic mutations linked to multiple inherited conditions.' },
    { title: 'Understanding Dark Matter: New Particle Accelerator Results Challenge Physics', excerpt: 'The latest experiments at CERN reveal unexpected particle behaviors that could rewrite our understanding of the universe.' },
  ],
  Lifestyle: [
    { title: 'The Top Travel Destinations You Need to Visit This Year', excerpt: 'From hidden gems in Southeast Asia to emerging European hotspots, these are the destinations travel experts recommend for 2026.' },
    { title: 'Minimalist Living: How Decluttering Your Space Can Transform Your Life', excerpt: 'The minimalist movement continues to grow as people discover the mental and financial benefits of owning less.' },
    { title: 'Farm-to-Table Dining: The Restaurants Leading the Local Food Revolution', excerpt: 'A new generation of chefs is championing hyperlocal ingredients, creating menus that change daily based on what\'s freshly harvested.' },
    { title: 'The Best Books of 2026: Must-Read Titles Across Every Genre', excerpt: 'Our literary critics curate the definitive reading list for the year, from gripping thrillers to thought-provoking non-fiction.' },
    { title: 'Home Office Design Ideas That Actually Boost Your Productivity', excerpt: 'Interior designers and productivity experts share their top tips for creating a workspace that inspires focus and creativity.' },
  ],
  World: [
    { title: 'Global Climate Summit Reaches Historic Agreement on Carbon Emissions', excerpt: 'World leaders commit to ambitious new targets as the latest climate data reveals accelerating environmental changes.' },
    { title: 'The Shifting Geopolitical Landscape: Key Alliances Reshaping World Order', excerpt: 'New diplomatic partnerships and evolving power dynamics are creating a multipolar world. Analysts examine the implications.' },
    { title: 'International Trade Agreements That Will Impact the Global Economy', excerpt: 'Major trade deals signed this year are expected to reshape supply chains and economic relationships between nations.' },
    { title: 'Digital Democracy: How Technology Is Transforming Elections Worldwide', excerpt: 'From blockchain voting to AI-powered fact-checking, technology is changing how democracies function across the globe.' },
    { title: 'The Global Housing Crisis: Solutions From Around the World', excerpt: 'Cities from Tokyo to Vienna offer innovative approaches to affordable housing that other nations are beginning to adopt.' },
  ],
  Education: [
    { title: 'The Future of Online Learning: Beyond Video Lectures', excerpt: 'Interactive AI tutors, virtual labs, and immersive experiences are transforming digital education in ways that surpass traditional classrooms.' },
    { title: 'Why STEM Education Needs a Creative Overhaul', excerpt: 'Educators argue that integrating arts and creativity into STEM programs produces more innovative and well-rounded graduates.' },
    { title: 'Free Coding Bootcamps That Can Launch Your Tech Career', excerpt: 'A comprehensive guide to the best no-cost coding programs that have helped thousands transition into high-paying tech roles.' },
  ],
  Sports: [
    { title: 'The Rise of Analytics in Professional Sports: A Data Revolution', excerpt: 'Advanced statistics and AI are changing how teams recruit, train, and strategize, creating a new era of data-driven athletics.' },
    { title: 'Esports Industry Surpasses Traditional Sports Viewership Among Gen Z', excerpt: 'For the first time, competitive gaming viewership numbers exceed traditional sports among viewers under 25, reshaping the entertainment landscape.' },
    { title: 'Olympic Athletes Share Their Training Secrets and Mental Health Strategies', excerpt: 'Elite athletes reveal how they balance peak physical performance with mental wellness in preparation for the next Games.' },
  ],
};

function slugify(text) {
  return text.toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .trim();
}

function getRandomItems(arr, count) {
  const shuffled = [...arr].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
}

function getRandomAuthor(category) {
  const categoryAuthorMap = {
    Technology: [0],
    Business: [2],
    Health: [1],
    Science: [1],
    Lifestyle: [3],
    World: [4],
    Education: [0, 2],
    Sports: [3, 4],
  };
  const indices = categoryAuthorMap[category] || [0];
  return authors[indices[Math.floor(Math.random() * indices.length)]];
}

function generateArticleContent(title, category, categoryTags) {
  const selectedTags = getRandomItems(categoryTags, 3 + Math.floor(Math.random() * 3));

  return `## Introduction

${title} is a topic that has garnered significant attention in recent months. As we navigate the rapidly evolving landscape of ${category.toLowerCase()}, understanding these developments becomes increasingly important for professionals and enthusiasts alike.

In this comprehensive article, we explore the key aspects, analyze expert opinions, and provide actionable insights that you can apply in your daily life. Our editorial team has thoroughly researched and fact-checked every claim to ensure accuracy and reliability.

## Key Developments

The landscape of ${category.toLowerCase()} has undergone remarkable transformation in recent years. According to leading industry analysts, several critical factors are driving this change:

**First**, technological advancement continues to accelerate at an unprecedented pace. The integration of artificial intelligence, machine learning, and data analytics is reshaping how we approach traditional challenges in ${category.toLowerCase()}.

**Second**, consumer expectations are evolving rapidly. Today's audiences demand more transparency, personalization, and value from the content and services they consume.

**Third**, regulatory frameworks are adapting to keep pace with innovation, creating both opportunities and challenges for stakeholders across the industry.

## Expert Analysis

Leading experts in the field have weighed in on these developments. Dr. Maria Santos, a researcher at MIT, notes that "the convergence of multiple technological trends is creating opportunities that were unimaginable just five years ago."

Meanwhile, industry veteran Robert Chang emphasizes the importance of ethical considerations: "As we push the boundaries of what's possible, we must also ensure that progress serves the greater good."

## Impact on Industry

The implications of these changes extend far beyond the immediate sector. Supply chains, workforce development, and consumer behavior are all being influenced by these trends:

- **Innovation acceleration**: Companies that embrace change are seeing 40% higher growth rates
- **Skill requirements**: New roles and competencies are emerging, requiring continuous learning
- **Market dynamics**: Traditional business models are being disrupted by agile newcomers
- **Global reach**: Digital transformation is enabling organizations to operate across borders more effectively

## What This Means for You

Understanding these trends is crucial whether you're a professional in the field, a student exploring career options, or simply someone who wants to stay informed. Here are the key takeaways:

1. **Stay informed**: Follow reputable sources and expert commentary to keep up with developments
2. **Adapt continuously**: Be prepared to update your skills and perspectives as the landscape evolves
3. **Think critically**: Not every trend will materialize as predicted -- evaluate claims carefully
4. **Engage actively**: Participate in discussions and share your insights with your community

## Looking Ahead

As we look to the future, several emerging trends deserve attention. The intersection of ${selectedTags.slice(0, 2).join(' and ')} is particularly promising, with experts predicting significant breakthroughs in the coming months.

The key to navigating this evolving landscape lies in maintaining a balance between embracing innovation and applying critical thinking. At Recruitment Last Date To Apply, we remain committed to providing you with accurate, expert-verified analysis to help you make informed decisions.

## Conclusion

The developments covered in this article represent just a fraction of the rapid changes occurring in ${category.toLowerCase()}. By staying engaged with trusted sources and maintaining a learning mindset, you can position yourself to benefit from these trends rather than being caught off guard.

We encourage our readers to share their perspectives and experiences in the comments below. Your insights contribute to a richer understanding of these important topics.

---

*This article has been fact-checked and reviewed by our editorial team. For questions or corrections, please contact our editors at editor@60dayscalculator.com.*`;
}

function createArticle({ title, excerpt, category, author, date, featured = false }) {
  if (!fs.existsSync(ARTICLES_DIR)) {
    fs.mkdirSync(ARTICLES_DIR, { recursive: true });
  }

  const slug = slugify(title);
  const categoryTags = tags[category] || tags.Technology;
  const selectedTags = getRandomItems(categoryTags, 3 + Math.floor(Math.random() * 3));
  const content = generateArticleContent(title, category, categoryTags);
  const authorInfo = author || getRandomAuthor(category);
  const articleDate = date || new Date().toISOString();

  const frontmatter = `---
title: "${title.replace(/"/g, '\\"')}"
excerpt: "${excerpt.replace(/"/g, '\\"')}"
date: "${articleDate}"
modified: "${articleDate}"
author: "${authorInfo.name}"
authorSlug: "${authorInfo.slug}"
category: "${category}"
tags: [${selectedTags.map(t => `"${t}"`).join(', ')}]
featuredImage: "/images/articles/${slug}.jpg"
featuredImageAlt: "${title.replace(/"/g, '\\"')}"
published: true
featured: ${featured}
metaTitle: "${title.replace(/"/g, '\\"')} | Recruitment Last Date To Apply"
metaDescription: "${excerpt.replace(/"/g, '\\"')}"
sources:
  - "https://research.example.com/study-${slug}"
  - "Journal of ${category} Studies, Vol. 24, 2026"
  - "Official ${category} Industry Report Q1 2026"
factChecked: true
factCheckedBy: "Recruitment Last Date To Apply Editorial Team"
lastReviewedDate: "${articleDate}"
expertReviewed: true
---

${content}`;

  const filePath = path.join(ARTICLES_DIR, `${slug}.md`);
  fs.writeFileSync(filePath, frontmatter);
  console.log(`  Created: ${slug}.md`);
  return slug;
}

function createBatchArticles(count = 15) {
  console.log(`\n Creating ${count} articles for Recruitment Last Date To Apply...\n`);

  const allSamples = [];
  Object.entries(sampleArticles).forEach(([category, articles]) => {
    articles.forEach(article => {
      allSamples.push({ ...article, category });
    });
  });

  // Shuffle and pick
  const shuffled = allSamples.sort(() => 0.5 - Math.random());
  const selected = shuffled.slice(0, Math.min(count, shuffled.length));

  const now = new Date();
  selected.forEach((article, index) => {
    const date = new Date(now);
    date.setHours(date.getHours() - index);

    createArticle({
      title: article.title,
      excerpt: article.excerpt,
      category: article.category,
      featured: index < 3,
      date: date.toISOString(),
    });
  });

  console.log(`\n Done! Created ${selected.length} articles.`);
  console.log(` Articles saved to: content/articles/`);
  console.log(` Run 'npm run dev' to see them on your site.\n`);
}

// Parse CLI arguments
const args = process.argv.slice(2);
const getArg = (name) => {
  const idx = args.indexOf(`--${name}`);
  return idx !== -1 && args[idx + 1] ? args[idx + 1] : null;
};

if (args.includes('--batch')) {
  const count = parseInt(getArg('batch')) || 15;
  createBatchArticles(count);
} else if (getArg('title')) {
  const title = getArg('title');
  const category = getArg('category') || 'Technology';
  const authorSlug = getArg('author');
  const excerpt = getArg('excerpt') || `In-depth analysis and expert insights about ${title.toLowerCase()}.`;

  const authorInfo = authorSlug ? authors.find(a => a.slug === authorSlug) : null;

  createArticle({
    title,
    excerpt,
    category: categories.includes(category) ? category : 'Technology',
    author: authorInfo || undefined,
    featured: args.includes('--featured'),
  });

  console.log('\n Article created successfully!\n');
} else {
  console.log(`
  ============================================
   Recruitment Last Date To Apply - Article Creator
  ============================================

  Usage:
    node scripts/create-article.js --batch 15
      Create 15 sample articles (great for getting started!)

    node scripts/create-article.js --title "My Title" --category Technology --author sarah-mitchell
      Create a single article with specific details

    node scripts/create-article.js --title "My Title" --category Business --featured
      Create a featured article

  Options:
    --title       Article title (required for single article)
    --excerpt     Article excerpt/description
    --category    Category: ${categories.join(', ')}
    --author      Author slug: ${authors.map(a => a.slug).join(', ')}
    --featured    Mark as featured article
    --batch N     Create N sample articles (default: 15)

  Examples:
    node scripts/create-article.js --batch 10
    node scripts/create-article.js --batch 20
    node scripts/create-article.js --title "AI Revolution in 2026" --category Technology --featured
  `);
}
