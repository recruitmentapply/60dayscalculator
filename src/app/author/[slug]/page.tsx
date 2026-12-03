import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import { authors, getAuthorBySlug, siteConfig, CONTACT_EMAIL, REPORT_URL } from '@/lib/config';
import { generateAuthorSchema } from '@/lib/seo';
import { RECRUITMENTS, SITE_CHECKED_AT, formatDate } from '@/lib/recruitments';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return authors.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const author = getAuthorBySlug(slug);
  if (!author) return {};
  const title = `${author.name}: who checks the last dates on this site`;
  return {
    title,
    description: author.bio,
    alternates: { canonical: `${siteConfig.url}/author/${author.slug}/` },
    openGraph: { title, description: author.bio, type: 'profile' },
  };
}

export default async function AuthorPage({ params }: PageProps) {
  const { slug } = await params;
  const author = getAuthorBySlug(slug);
  if (!author) notFound();

  const schema = generateAuthorSchema(author);
  const checked = [...RECRUITMENTS].sort((a, b) => b.checkedOn.localeCompare(a.checkedOn) || a.end.localeCompare(b.end));
  const initials = author.name
    .split(' ')
    .map((w) => w[0])
    .join('')
    .slice(0, 2);

  return (
    <div className="max-w-3xl mx-auto px-4 py-6 text-gray-700 leading-relaxed">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
      <Breadcrumb
        items={[
          { name: 'Home', url: '/' },
          { name: author.name, url: `/author/${author.slug}/` },
        ]}
      />

      <header className="flex items-start gap-4 rounded-2xl border border-gray-200 bg-white p-5">
        <span
          className="w-16 h-16 shrink-0 rounded-2xl bg-gray-900 text-white flex items-center justify-center text-xl font-black"
          aria-hidden="true"
        >
          {initials}
        </span>
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-gray-900 leading-tight">{author.name}</h1>
          <p className="text-gray-600 mt-1">
            Runs Recruitment Last Date To Apply and checks every last date on it against the official notice.
          </p>
          <dl className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1 text-sm">
            <div>
              <dt className="inline text-gray-500">Role: </dt>
              <dd className="inline font-semibold text-gray-900">{author.role}</dd>
            </div>
            <div>
              <dt className="inline text-gray-500">Education: </dt>
              <dd className="inline font-semibold text-gray-900">{author.credentials.join(', ')}</dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="inline text-gray-500">Contact: </dt>
              <dd className="inline">
                <a href={`mailto:${CONTACT_EMAIL}`} className="text-blue-700 underline">
                  {CONTACT_EMAIL}
                </a>
              </dd>
            </div>
          </dl>
        </div>
      </header>

      <section className="mt-8">
        <h2 className="text-xl font-black text-gray-900">What she does on this site</h2>
        <ul className="mt-3 list-disc pl-5 space-y-2">
          <li>Finds new recruitment notices on the organisations’ own careers pages and official application portals.</li>
          <li>
            Reads the full advertisement and copies the dates exactly: start date, last date, fee deadline and closing time
            if one is printed.
          </li>
          <li>Notes what a notice leaves out, such as a closing time or print deadline, instead of guessing it.</li>
          <li>Re-checks open listings, adds an extension only with the official corrigendum, and records every change.</li>
          <li>Checks every report of a wrong date against the notice and corrects the page openly.</li>
        </ul>
        <p className="mt-3">
          The full method is on the{' '}
          <Link href="/how-we-check-dates/" className="text-blue-700 underline">
            homepage
          </Link>{' '}
          and the{' '}
          <Link href="/about/" className="text-blue-700 underline">
            About page
          </Link>
          .
        </p>
      </section>

      <section className="mt-8">
        <h2 className="text-xl font-black text-gray-900">Listings she has checked</h2>
        <p className="mt-1 text-sm text-gray-500">Sources last checked: {formatDate(SITE_CHECKED_AT)}.</p>
        <div className="mt-3 overflow-x-auto rounded-xl border border-gray-200 bg-white">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-left text-gray-900">
              <tr>
                <th className="px-3 py-2 font-semibold">Recruitment</th>
                <th className="px-3 py-2 font-semibold">Last date</th>
                <th className="px-3 py-2 font-semibold">Source</th>
              </tr>
            </thead>
            <tbody>
              {checked.map((r) => (
                <tr key={r.id} className="border-t border-gray-100 align-top">
                  <td className="px-3 py-2">
                    {r.pageUrl ? (
                      <Link href={r.pageUrl} className="font-semibold text-blue-700 underline">
                        {r.orgShort} {r.post}
                      </Link>
                    ) : (
                      <span className="font-semibold text-gray-900">
                        {r.orgShort} {r.post}
                      </span>
                    )}
                    <br />
                    <span className="text-xs text-gray-500">
                      Advt. {r.advtNo} · checked {formatDate(r.checkedOn)}
                    </span>
                  </td>
                  <td className="px-3 py-2 whitespace-nowrap">{formatDate(r.end)}</td>
                  <td className="px-3 py-2">
                    <a href={r.noticeUrl} target="_blank" rel="noopener noreferrer" className="text-blue-700 underline">
                      Notice ↗
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-8">
        <h2 className="text-xl font-black text-gray-900">What she does not claim</h2>
        <p className="mt-2">
          She is not a recruitment official and is not connected with any government body, bank or recruitment board. This
          site does not give eligibility rulings, coaching or job guarantees. The official notice is always the final word.
        </p>
      </section>

      <section className="mt-8 rounded-2xl bg-gray-100 p-5">
        <h2 className="text-xl font-black text-gray-900">Spotted a wrong date?</h2>
        <p className="mt-2">
          Email{' '}
          <a href={`mailto:${CONTACT_EMAIL}`} className="text-blue-700 underline">
            {CONTACT_EMAIL}
          </a>{' '}
          or{' '}
          <a href={REPORT_URL} target="_blank" rel="noopener noreferrer" className="text-blue-700 underline">
            report it on GitHub
          </a>{' '}
          with a link to the official notice.
        </p>
      </section>
    </div>
  );
}
