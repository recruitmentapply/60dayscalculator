import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getArticlesByAuthor } from '@/lib/articles';
import { getAuthorBySlug, authors } from '@/lib/config';
import { generateAuthorSchema } from '@/lib/seo';
import ArticleCard from '@/components/ArticleCard';
import Breadcrumb from '@/components/Breadcrumb';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return authors.map((author) => ({ slug: author.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const author = getAuthorBySlug(slug);
  if (!author) return {};
  return {
    title: `${author.name} - ${author.role}`,
    description: author.bio,
    openGraph: { title: `${author.name} - ${author.role}`, description: author.bio },
  };
}

export default async function AuthorPage({ params }: PageProps) {
  const { slug } = await params;
  const author = getAuthorBySlug(slug);
  if (!author) notFound();

  const articles = await getArticlesByAuthor(slug);
  const authorSchema = generateAuthorSchema(author);

  const breadcrumbItems = [
    { name: 'Home', url: '/' },
    { name: 'Authors', url: '/about#team' },
    { name: author.name, url: `/author/${slug}` },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(authorSchema) }} />
      <div className="max-w-7xl mx-auto px-4 py-6">
        <Breadcrumb items={breadcrumbItems} />

        {/* Author Header */}
        <div className="bg-white rounded-2xl border border-gray-100 p-8 mb-8">
          <div className="flex flex-col md:flex-row gap-6 items-start">
            <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center flex-shrink-0 shadow-lg">
              <span className="text-white font-black text-3xl">{author.name.charAt(0)}</span>
            </div>
            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-3 mb-2">
                <h1 className="text-3xl font-black text-gray-900">{author.name}</h1>
                <span className="text-sm bg-blue-100 text-blue-700 px-3 py-1 rounded-full font-semibold">{author.role}</span>
              </div>
              <p className="text-gray-600 mb-4 leading-relaxed">{author.bio}</p>
              <p className="text-sm text-gray-500 mb-4">{author.experience}</p>

              {/* Credentials (E-E-A-T) */}
              <div className="mb-4">
                <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Credentials & Certifications</h3>
                <div className="flex flex-wrap gap-2">
                  {author.credentials.map((cred) => (
                    <span key={cred} className="text-xs bg-gray-100 text-gray-600 px-3 py-1.5 rounded-full flex items-center gap-1">
                      <svg className="w-3 h-3 text-green-500" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                      {cred}
                    </span>
                  ))}
                </div>
              </div>

              {/* Expertise */}
              <div className="mb-4">
                <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Areas of Expertise</h3>
                <div className="flex flex-wrap gap-2">
                  {author.expertise.map((exp) => (
                    <span key={exp} className="text-xs bg-blue-50 text-blue-700 px-3 py-1.5 rounded-full font-medium">
                      {exp}
                    </span>
                  ))}
                </div>
              </div>

              {/* Social Links */}
              <div className="flex items-center gap-3">
                {author.socialLinks.twitter && (
                  <a href={author.socialLinks.twitter} target="_blank" rel="noopener noreferrer" className="text-sm text-gray-400 hover:text-blue-500 transition-colors flex items-center gap-1">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
                    Twitter
                  </a>
                )}
                {author.socialLinks.linkedin && (
                  <a href={author.socialLinks.linkedin} target="_blank" rel="noopener noreferrer" className="text-sm text-gray-400 hover:text-blue-600 transition-colors flex items-center gap-1">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                    LinkedIn
                  </a>
                )}
                {author.socialLinks.website && (
                  <a href={author.socialLinks.website} target="_blank" rel="noopener noreferrer" className="text-sm text-gray-400 hover:text-green-600 transition-colors flex items-center gap-1">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" /></svg>
                    Website
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Articles by Author */}
        <section>
          <h2 className="text-xl font-black text-gray-900 mb-6 flex items-center gap-2">
            <span className="w-1 h-6 bg-blue-600 rounded-full" />
            Articles by {author.name}
            <span className="text-sm font-normal text-gray-400 ml-2">({articles.length})</span>
          </h2>

          {articles.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {articles.map((article) => (
                <ArticleCard key={article.slug} article={article} />
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-xl border border-gray-100 p-12 text-center">
              <p className="text-sm text-gray-500">No articles published yet.</p>
            </div>
          )}
        </section>
      </div>
    </>
  );
}
