import type { Metadata } from 'next';
import Link from 'next/link';
import HomeDeadlines from '@/components/home/HomeDeadlines';
import { siteConfig, REPORT_URL, MAINTAINER, MAINTAINER_URL, CONTACT_EMAIL } from '@/lib/config';
import { RECRUITMENTS, SITE_CHECKED_AT, formatDate } from '@/lib/recruitments';

const TITLE = 'Government Job Last Dates 2026: Closing Soon, Days Left and Official Links';
const DESCRIPTION =
  'Last dates to apply for Indian government recruitments, sorted by the nearest deadline, with days left and the official notice for each. Every date is checked against the official notice.';

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: `${siteConfig.url}/` },
  openGraph: { title: TITLE, description: DESCRIPTION, url: `${siteConfig.url}/`, type: 'website' },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
};

const FAQS = [
  {
    q: 'Are these the official last dates?',
    a: 'Each date is copied from the recruiting organisation’s own notice, and every row links to that notice. If the notice and this page ever differ, the notice is correct. Please tell us so we can fix it.',
  },
  {
    q: 'What time does the form close on the last date?',
    a: 'We show a closing time only when the notice prints one. Many notices give a date but no time; those rows say “closing time not stated”. Do not wait for the last evening.',
  },
  {
    q: 'Is the last date for fee payment the same as the last date to apply?',
    a: 'Not always. Each row shows the fee deadline next to the time left. For most bank and PSU forms, your application is complete only after the fee is paid.',
  },
  {
    q: 'What if the official website is slow or down on the last day?',
    a: 'Sites often slow down near a deadline, so apply a few days early. A deadline moves only if the organisation publishes an extension or corrigendum. When that happens we show it under “Extended or changed dates”, with the source. Extensions do happen, but they are never certain: of the nine SBI specialist officer advertisements of 2026-27 that have closed so far, seven had their last date extended and two did not (see the SBI record on the Rajbhasha Adhikari page).',
  },
  {
    q: 'Why is the recruitment I am looking for not listed?',
    a: 'We add a recruitment only after we have checked its official notice ourselves, so the list is short on purpose. Use the report link to tell us about one and we will check it.',
  },
  {
    q: 'Do I need to sign up or give my phone number?',
    a: 'No. Everything is free and open. Reminders open in your own Google Calendar; we never see them.',
  },
  {
    q: 'Is this a government website?',
    a: 'No. This is an independent site. It is not run by, or connected with, any government body, bank or recruitment board. Always apply on the official website linked in each row.',
  },
];

export default function HomePage() {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };
  const listSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Government recruitments by last date to apply',
    itemListOrder: 'https://schema.org/ItemListOrderAscending',
    numberOfItems: RECRUITMENTS.length,
    itemListElement: [...RECRUITMENTS]
      .sort((a, b) => a.end.localeCompare(b.end))
      .map((r, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: `${r.orgShort} ${r.post}: last date ${formatDate(r.end)}`,
        url: r.pageUrl ? `${siteConfig.url}${r.pageUrl}` : r.noticeUrl,
      })),
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-5">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema).replace(/</g, '\\u003c') }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(listSchema).replace(/</g, '\\u003c') }} />

      {/* 1. Page header */}
      <header className="mb-3">
        <h1 className="text-[22px] sm:text-3xl font-black text-gray-900 leading-tight">{TITLE}</h1>
        <p className="text-gray-600 mt-1.5 text-sm sm:text-base">
          Nearest deadline first. Every date comes from the official notice, and every row shows when we checked it.
        </p>
        <p className="text-sm text-gray-600 mt-1">
          Dates checked by{' '}
          <Link href={MAINTAINER_URL} className="font-semibold text-blue-700 underline">
            {MAINTAINER}
          </Link>
        </p>
      </header>

      <HomeDeadlines />

      {/* 9. How we check dates */}
      <section id="how-we-check" aria-labelledby="how-title" className="mt-12 scroll-mt-24 rounded-2xl border border-gray-200 bg-white p-5">
        <h2 id="how-title" className="text-xl font-black text-gray-900">
          How we check dates
        </h2>
        <ol className="mt-3 space-y-2 text-gray-700 list-decimal pl-5">
          <li>
            A date goes on this page only from the recruiting organisation’s own notice, corrigendum, careers page or the
            official application form it links to. News sites and other portals only tell us where to look.
          </li>
          <li>
            Every row keeps its proof: the advertisement number, the official notice link and the date we checked it. If
            the notice leaves something out, such as a closing time, we say so instead of guessing.
          </li>
          <li>
            “Open”, “Closes today” and “Closed” are worked out from the dates in your browser, in Indian Standard Time, so
            they stay correct between our checks.
          </li>
          <li>
            A changed date is shown only with the official corrigendum. Mistakes are corrected openly, and each row’s
            change history is under “Notice details and source”.
          </li>
        </ol>
        <p className="mt-3 text-sm text-gray-500">
          Sources last checked: {formatDate(SITE_CHECKED_AT)} by{' '}
          <Link href={MAINTAINER_URL} className="text-blue-700 underline">
            {MAINTAINER}
          </Link>
          . Read more on the{' '}
          <Link href="/about/" className="text-blue-700 underline">
            About page
          </Link>
          .
        </p>
      </section>

      {/* 10. FAQ */}
      <section aria-labelledby="faq-title" className="mt-10">
        <h2 id="faq-title" className="text-xl font-black text-gray-900 mb-3">
          Questions aspirants ask
        </h2>
        <div className="space-y-2">
          {FAQS.map((f) => (
            <details key={f.q} className="rounded-xl border border-gray-200 bg-white px-4">
              <summary className="cursor-pointer py-3 font-semibold text-gray-900 min-h-[44px]">{f.q}</summary>
              <p className="pb-4 text-gray-600">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* 11. Report a wrong date (trust) */}
      <section id="report" aria-labelledby="report-title" className="mt-10 scroll-mt-24 rounded-2xl bg-gray-100 p-5">
        <h2 id="report-title" className="text-xl font-black text-gray-900">
          Found a wrong date, or a recruitment we missed?
        </h2>
        <p className="mt-2 text-gray-700">
          Tell us the recruitment name and a link to the official notice. We check it against the notice and correct the
          page, and the fix is recorded in that row’s history.
        </p>
        <a
          href={REPORT_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 inline-flex items-center min-h-[44px] px-4 rounded-xl bg-gray-900 text-white text-sm font-bold"
        >
          Report it on GitHub ↗
        </a>
        <p className="mt-2 text-sm text-gray-600">
          Or email{' '}
          <a href={`mailto:${CONTACT_EMAIL}`} className="text-blue-700 underline">
            {CONTACT_EMAIL}
          </a>
          . GitHub reports are public and need a free GitHub account.
        </p>
      </section>
    </div>
  );
}
