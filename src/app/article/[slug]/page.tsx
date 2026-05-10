import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { format } from 'date-fns';
import { getArticleBySlug, getAllSlugs, getRelatedArticles } from '@/lib/articles';
import { generateArticleSchema } from '@/lib/seo';
import { siteConfig, getAuthorBySlug } from '@/lib/config';
import Breadcrumb from '@/components/Breadcrumb';
import ShareButtons from '@/components/ShareButtons';
import ArticleCard from '@/components/ArticleCard';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const slugs = await getAllSlugs();
  if (slugs.length === 0) {
    return [{ slug: 'placeholder' }];
  }
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  if (!article) return {};

  return {
    title: article.metaTitle || article.title,
    description: article.metaDescription || article.excerpt,
    keywords: article.tags,
    authors: [{ name: article.author.name }],
    openGraph: {
      title: article.metaTitle || article.title,
      description: article.metaDescription || article.excerpt,
      type: 'article',
      publishedTime: article.date,
      modifiedTime: article.modified || article.date,
      authors: [article.author.name],
      section: article.category,
      tags: article.tags,
      images: [
        {
          url: article.featuredImage,
          width: 1200,
          height: 630,
          alt: article.featuredImageAlt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: article.metaTitle || article.title,
      description: article.metaDescription || article.excerpt,
    },
    alternates: {
      canonical: article.canonicalUrl || `${siteConfig.url}/article/${slug}`,
    },
  };
}

export default async function ArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  if (!article) notFound();

  const relatedArticles = await getRelatedArticles(article);
  const author = getAuthorBySlug(article.author.slug);
  const schema = generateArticleSchema(article);

  const breadcrumbItems = [
    { name: 'Home', url: '/' },
    { name: article.category, url: `/category/${article.category.toLowerCase()}` },
    { name: article.title, url: `/article/${slug}` },
  ];

  // Add heading IDs to HTML content
  let headingIndex = 0;
  const processedHtml = article.htmlContent.replace(
    /<(h[23])(.*?)>(.*?)<\/\1>/gi,
    (match, tag, attrs, text) => `<${tag}${attrs} id="heading-${headingIndex++}">${text}</${tag}>`
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <article className="max-w-7xl mx-auto px-4 py-6">
        <Breadcrumb items={breadcrumbItems} />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Article Header */}
            <header className="mb-8">
              <div className="flex items-center gap-3 mb-4">
                <Link
                  href={`/category/${article.category.toLowerCase()}`}
                  className="text-xs font-bold px-3 py-1.5 rounded-full bg-blue-100 text-blue-700 hover:bg-blue-200 transition-colors"
                >
                  {article.category}
                </Link>
                {article.factChecked && (
                  <span className="text-xs font-medium px-3 py-1.5 rounded-full bg-green-100 text-green-700 flex items-center gap-1">
                    <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    Fact Checked
                  </span>
                )}
                {article.expertReviewed && (
                  <span className="text-xs font-medium px-3 py-1.5 rounded-full bg-purple-100 text-purple-700 flex items-center gap-1">
                    <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Expert Reviewed
                  </span>
                )}
              </div>

              <h1 className="text-3xl md:text-4xl lg:text-5xl font-black text-gray-900 leading-tight mb-4">
                {article.title}
              </h1>

              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                {article.excerpt}
              </p>

              {/* Author & Meta */}
              <div className="flex flex-col sm:flex-row sm:items-center gap-4 pb-6 border-b border-gray-200">
                <Link href={`/author/${article.author.slug}`} className="flex items-center gap-3 group">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center ring-2 ring-white shadow">
                    <span className="text-white font-bold text-lg">{article.author.name.charAt(0)}</span>
                  </div>
                  <div>
                    <p className="font-bold text-gray-900 group-hover:text-blue-600 transition-colors text-sm">
                      {article.author.name}
                    </p>
                    {author && <p className="text-xs text-gray-500">{author.role}</p>}
                  </div>
                </Link>
                <div className="flex items-center gap-4 text-xs text-gray-500 sm:ml-auto">
                  <span className="flex items-center gap-1">
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                    {format(new Date(article.date), 'MMMM dd, yyyy')}
                  </span>
                  <span className="flex items-center gap-1">
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                    {article.readingTime}
                  </span>
                  <span className="flex items-center gap-1">
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
                    {article.wordCount} words
                  </span>
                </div>
              </div>

              <div className="mt-4">
                <ShareButtons url={`${siteConfig.url}/article/${slug}`} title={article.title} />
              </div>
            </header>

            {/* Article Body */}
            <div
              className="prose prose-lg max-w-none"
              dangerouslySetInnerHTML={{ __html: processedHtml }}
            />

            {/* Sources / References (E-E-A-T) */}
            {article.sources && article.sources.length > 0 && (
              <div className="mt-10 bg-gray-50 rounded-xl p-6 border border-gray-200">
                <h3 className="text-sm font-bold text-gray-900 mb-3 flex items-center gap-2">
                  <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>
                  Sources & References
                </h3>
                <ul className="space-y-2">
                  {article.sources.map((source, i) => (
                    <li key={i} className="text-sm text-gray-600 flex items-start gap-2">
                      <span className="text-blue-400 mt-1 flex-shrink-0">[{i + 1}]</span>
                      {source.startsWith('http') ? (
                        <a href={source} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline break-all">
                          {source}
                        </a>
                      ) : (
                        <span>{source}</span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Fact Check Notice (E-E-A-T) */}
            {article.factChecked && (
              <div className="mt-6 bg-green-50 rounded-xl p-5 border border-green-200">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center flex-shrink-0">
                    <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm font-bold text-green-800">Fact-Checked Article</p>
                    <p className="text-xs text-green-700 mt-1">
                      This article has been fact-checked by {article.factCheckedBy || 'our editorial team'}.
                      {article.lastReviewedDate && ` Last reviewed: ${format(new Date(article.lastReviewedDate), 'MMMM dd, yyyy')}.`}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Tags */}
            {article.tags.length > 0 && (
              <div className="mt-8 flex flex-wrap items-center gap-2">
                <span className="text-xs font-bold text-gray-500">Tags:</span>
                {article.tags.map((tag) => (
                  <Link
                    key={tag}
                    href={`/search?q=${encodeURIComponent(tag)}`}
                    className="text-xs px-3 py-1.5 bg-gray-100 text-gray-600 rounded-full hover:bg-blue-50 hover:text-blue-600 transition-colors"
                  >
                    #{tag}
                  </Link>
                ))}
              </div>
            )}

            {/* Author Box (E-E-A-T) */}
            {author && (
              <div className="mt-10 bg-white rounded-xl p-6 border border-gray-200">
                <div className="flex flex-col sm:flex-row gap-4">
                  <div className="w-20 h-20 rounded-xl bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center flex-shrink-0">
                    <span className="text-white font-bold text-2xl">{author.name.charAt(0)}</span>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <Link href={`/author/${author.slug}`} className="font-bold text-gray-900 hover:text-blue-600 transition-colors">
                        {author.name}
                      </Link>
                      <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full font-medium">{author.role}</span>
                    </div>
                    <p className="text-sm text-gray-600 mb-3">{author.bio}</p>
                    <div className="flex flex-wrap gap-2 mb-3">
                      {author.credentials.map((cred) => (
                        <span key={cred} className="text-[10px] bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
                          {cred}
                        </span>
                      ))}
                    </div>
                    <div className="flex items-center gap-3">
                      {author.socialLinks.twitter && (
                        <a href={author.socialLinks.twitter} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-blue-500 transition-colors">
                          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
                        </a>
                      )}
                      {author.socialLinks.linkedin && (
                        <a href={author.socialLinks.linkedin} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-blue-600 transition-colors">
                          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                        </a>
                      )}
                      <Link href={`/author/${author.slug}`} className="text-xs text-blue-600 hover:underline font-medium">
                        View all articles
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Related Articles */}
            {relatedArticles.length > 0 && (
              <section className="mt-12">
                <h2 className="text-xl font-black text-gray-900 mb-6 flex items-center gap-2">
                  <span className="w-1 h-6 bg-purple-600 rounded-full" />
                  Related Articles
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {relatedArticles.map((a) => (
                    <ArticleCard key={a.slug} article={a} />
                  ))}
                </div>
              </section>
            )}
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              <div className="space-y-6">
                {/* Share widget */}
                <div className="bg-white rounded-xl border border-gray-100 p-5">
                  <h3 className="text-sm font-bold text-gray-900 mb-3">Share this article</h3>
                  <ShareButtons url={`${siteConfig.url}/article/${slug}`} title={article.title} />
                </div>

                {/* Article Info */}
                <div className="bg-white rounded-xl border border-gray-100 p-5 space-y-3">
                  <h3 className="text-sm font-bold text-gray-900">Article Info</h3>
                  <div className="text-xs space-y-2 text-gray-600">
                    <p><strong>Published:</strong> {format(new Date(article.date), 'MMMM dd, yyyy')}</p>
                    {article.modified && <p><strong>Updated:</strong> {format(new Date(article.modified), 'MMMM dd, yyyy')}</p>}
                    <p><strong>Reading time:</strong> {article.readingTime}</p>
                    <p><strong>Word count:</strong> {article.wordCount.toLocaleString()}</p>
                    <p><strong>Category:</strong> <Link href={`/category/${article.category.toLowerCase()}`} className="text-blue-600 hover:underline">{article.category}</Link></p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </article>
    </>
  );
}
