import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import NmdcWalkInFinder from '@/components/tools/NmdcWalkInFinder';
import { siteConfig } from '@/lib/config';
import {
  CATEGORIES,
  GROUPS,
  NOTIFICATION,
  categoriesAtoZ,
  categoryLabel,
  formatDate,
  scheduleByDate,
  weekday,
} from '@/lib/nmdc-kirandul-2026';

const PATH = '/tools/nmdc-kirandul-walk-in-day-finder';
const UPDATED = '2026-11-29';
const TITLE = 'NMDC Kirandul Walk-in Date 2026: Find Your Day by Trade';
const DESCRIPTION =
  'NMDC Kirandul apprentice walk-in runs 14–22 Dec 2026, one day per trade. Find your date, seats that day, eligibility and a printable document checklist.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'nmdc kirandul walk in date',
    'nmdc kirandul apprentice 2026',
    'nmdc walk in interview date by trade',
    'nmdc apprentice eligibility',
    'nmdc apprentice documents',
    'NAPS',
    'NATS',
  ],
  alternates: { canonical: `${siteConfig.url}${PATH}` },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    type: 'website',
    url: `${siteConfig.url}${PATH}`,
    images: [
      {
        url: '/images/articles/nmdc-kirandul-walk-in-day-finder.jpg',
        width: 1200,
        height: 630,
        alt: 'NMDC Kirandul apprentice walk-in date by trade',
      },
    ],
  },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
};

const QUICK = [
  { q: 'What time?', a: `Interviews run ${NOTIFICATION.hours}. Register at the help desk before ${NOTIFICATION.reportBy}; later arrivals are not entertained.` },
  { q: 'Where?', a: NOTIFICATION.venue },
  { q: 'Online form?', a: 'No online application. The bio-data form and a Google Form are given at the help desk on your day.' },
  { q: 'Travel paid?', a: 'No. The notice says no TA/DA is paid or reimbursed for the interview.' },
];

const FAQS = [
  {
    q: 'When is my NMDC Kirandul apprentice walk-in interview?',
    a: 'Each trade or branch has one date between 14 and 22 December 2026. Find yours in the finder or the date-by-trade table. There is no interview on Sunday, 20 December.',
  },
  {
    q: 'Can I go on a different day if I miss mine?',
    a: 'The notice lists one date against each category and does not offer another day. Plan to attend on your own date, and ask NMDC Kirandul before travelling if you cannot.',
  },
  {
    q: 'How are apprentices selected?',
    a: 'On interview performance and satisfactory document verification. The help desk and interview board check documents first; the interview is taken only after you meet every criterion in the notice.',
  },
  {
    q: 'Is there an upper age limit?',
    a: 'The notice gives only a minimum: 18 years as on 24 November 2026. The 5-year gap rule and the 1-year experience rule still apply.',
  },
  {
    q: 'How long is the training, and does it lead to a job?',
    a: 'One year. The notice says apprenticeship does not guarantee employment, and apprentices arrange their own accommodation and food during training.',
  },
  {
    q: 'Does the finder save my answers?',
    a: 'Only in your own browser on this device, so the checklist is still ticked when you come back. Nothing is sent to us.',
  },
];

export default function NmdcWalkInFinderPage() {
  const schedule = scheduleByDate().map((d) => ({ ...d, seats: d.items.reduce((n, c) => n + c.seats, 0) }));
  const busiest = [...schedule].sort((a, b) => b.seats - a.seats)[0];
  const quietest = [...schedule].sort((a, b) => a.seats - b.seats)[0];
  const biggest = [...CATEGORIES].sort((a, b) => b.seats - a.seats)[0];
  const aToZ = categoriesAtoZ();

  const toolSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'NMDC Kirandul Walk-in Date Finder 2026',
    url: `${siteConfig.url}${PATH}`,
    description: DESCRIPTION,
    applicationCategory: 'EducationalApplication',
    operatingSystem: 'Any',
    browserRequirements: 'Requires JavaScript',
    isAccessibleForFree: true,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
    publisher: { '@type': 'Organization', name: siteConfig.publisher.name, url: siteConfig.url },
    dateModified: UPDATED,
  };
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(toolSchema).replace(/</g, '\\u003c') }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema).replace(/</g, '\\u003c') }}
      />
      <div className="no-print">
        <Breadcrumb
          items={[
            { name: 'Home', url: '/' },
            { name: 'Education', url: '/category/education' },
            { name: 'NMDC Kirandul Walk-in Date 2026', url: PATH },
          ]}
        />
      </div>

      {/* 1. Header */}
      <header className="mb-4 max-w-4xl">
        <p className="text-xs font-bold uppercase tracking-wide text-orange-600 mb-2 no-print">
          Free tool · Updated {formatDate(UPDATED)}
        </p>
        <h1 className="text-3xl md:text-4xl font-black text-gray-900 leading-tight">
          NMDC Kirandul Apprentice Walk-in Date 2026: Find Your Day by Trade
        </h1>
      </header>

      {/* 2. Answer line */}
      <p className="max-w-4xl mb-6 rounded-xl border-2 border-orange-300 bg-orange-50 px-4 py-3 text-lg font-semibold text-gray-900 no-print">
        The walk-in runs 14–22 December 2026, one day per trade or branch, with no interview on Sunday 20 December.
        Register at the help desk before {NOTIFICATION.reportBy} on your day. Pick your trade below to see your exact date.
      </p>

      {/* 3–4. Tool inputs and result */}
      <NmdcWalkInFinder />

      <div className="max-w-4xl no-print">
        {/* 5. How it works */}
        <section className="mt-12">
          <h2 className="text-2xl font-black text-gray-900 mb-3">How the finder works, and where each rule comes from</h2>
          <p className="text-gray-600 mb-4">
            Your date comes straight from the notice’s table: each of the {CATEGORIES.length} categories has one date. The
            eligibility check applies only the notice’s written rules below. Dates are counted in IST.
          </p>
          <div className="overflow-x-auto rounded-xl border border-gray-200">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 text-left">
                <tr>
                  <th className="px-4 py-3 font-semibold text-gray-900">Rule</th>
                  <th className="px-4 py-3 font-semibold text-gray-900">What the notice says</th>
                </tr>
              </thead>
              <tbody className="text-gray-700">
                <tr className="border-t border-gray-100 align-top"><td className="px-4 py-3 font-semibold">Age</td><td className="px-4 py-3">At least 18 years as on 24/11/2026 (born on or before 24 Nov 2008). No upper limit is given.</td></tr>
                <tr className="border-t border-gray-100 align-top"><td className="px-4 py-3 font-semibold">Result in hand</td><td className="px-4 py-3">Candidates awaiting final results, or without the Trade/Diploma/Degree certificate, are not eligible.</td></tr>
                <tr className="border-t border-gray-100 align-top"><td className="px-4 py-3 font-semibold">Portal approval</td><td className="px-4 py-3">Register and get approved in advance on NAPS (Trade) or NATS (Graduate/Diploma). The registration number is a must for contract generation.</td></tr>
                <tr className="border-t border-gray-100 align-top"><td className="px-4 py-3 font-semibold">No earlier apprenticeship</td><td className="px-4 py-3">Not eligible if you have undergone or are undergoing apprenticeship, or a contract already exists on the portal.</td></tr>
                <tr className="border-t border-gray-100 align-top"><td className="px-4 py-3 font-semibold">Experience</td><td className="px-4 py-3">More than 1 year of job experience after the qualification makes you ineligible.</td></tr>
                <tr className="border-t border-gray-100 align-top"><td className="px-4 py-3 font-semibold">5-year gap</td><td className="px-4 py-3">The gap from passing to contract creation on the portal must not exceed 5 years. The contract is created after selection, so the finder warns when your limit falls within 90 days of your walk-in.</td></tr>
                <tr className="border-t border-gray-100 align-top"><td className="px-4 py-3 font-semibold">Matching names</td><td className="px-4 py-3">Your name and parents’ names must be identical across documents, or no contract and no stipend (DBT) vendor code.</td></tr>
                <tr className="border-t border-gray-100 align-top"><td className="px-4 py-3 font-semibold">Caste certificate</td><td className="px-4 py-3">SC/ST in the Annexure-II format; OBC (non-creamy layer) in the Annexure-III format, issued within 6 months of the notification date. Otherwise you aren’t considered for reserved seats.</td></tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* 6. Quick answers */}
        <section className="mt-12">
          <h2 className="text-2xl font-black text-gray-900 mb-3">Quick answers</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {QUICK.map((x) => (
              <div key={x.q} className="rounded-xl border border-gray-200 bg-white p-4">
                <p className="font-bold text-gray-900">{x.q}</p>
                <p className="text-sm text-gray-600 mt-1">{x.a}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 7. When you can't do it */}
        <section className="mt-12">
          <h2 className="text-2xl font-black text-gray-900 mb-3">If your day doesn’t work, or the check says no</h2>
          <ul className="space-y-3 text-gray-700">
            <li className="rounded-xl border border-gray-200 bg-white p-4">
              <span className="font-bold text-gray-900">You can’t attend your date:</span> the notice gives one date per
              category and offers no other day. Ask NMDC Kirandul before you travel; don’t assume another day will be accepted.
            </li>
            <li className="rounded-xl border border-gray-200 bg-white p-4">
              <span className="font-bold text-gray-900">Your NAPS or NATS profile isn’t approved yet:</span> approval is needed
              in advance. Finish it before your date; without a registration number no contract can be created.
            </li>
            <li className="rounded-xl border border-gray-200 bg-white p-4">
              <span className="font-bold text-gray-900">Your names don’t match across documents:</span> get them corrected
              before you go. A mismatch stops the contract and the stipend vendor code even if you are selected.
            </li>
            <li className="rounded-xl border border-gray-200 bg-white p-4">
              <span className="font-bold text-gray-900">Seats change:</span> the notice calls its vacancy numbers indicative, so
              they may change after the final assessment of eligible candidates.
            </li>
          </ul>
        </section>

        {/* 8. Reference tables */}
        <section className="mt-12">
          <h2 className="text-2xl font-black text-gray-900 mb-3">NMDC Kirandul walk-in date by trade (A–Z)</h2>
          <div className="overflow-x-auto rounded-xl border border-gray-200">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 text-left">
                <tr>
                  <th className="px-4 py-3 font-semibold text-gray-900">Trade or branch</th>
                  <th className="px-4 py-3 font-semibold text-gray-900">Walk-in date</th>
                  <th className="px-4 py-3 font-semibold text-gray-900 text-right">Seats</th>
                  <th className="px-4 py-3 font-semibold text-gray-900">Portal</th>
                </tr>
              </thead>
              <tbody className="text-gray-700">
                {aToZ.map((c) => (
                  <tr key={c.id} className="border-t border-gray-100">
                    <td className="px-4 py-3 font-semibold text-gray-900">{categoryLabel(c)}</td>
                    <td className="px-4 py-3 whitespace-nowrap">{weekday(c.date).slice(0, 3)} {formatDate(c.date)}</td>
                    <td className="px-4 py-3 text-right">{c.seats}</td>
                    <td className="px-4 py-3">{GROUPS[c.group].portal}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="mt-12">
          <h2 className="text-2xl font-black text-gray-900 mb-3">Day by day: who reports and how many seats</h2>
          <p className="text-gray-600 mb-4">
            Seats per day range from {quietest.seats} ({weekday(quietest.date).slice(0, 3)} {formatDate(quietest.date)}) to{' '}
            {busiest.seats} ({weekday(busiest.date).slice(0, 3)} {formatDate(busiest.date)}). {categoryLabel(biggest)} is the largest
            single category with {biggest.seats} seats. Diploma and degree holders of the same branch report on the same day but
            fill separate seats, so choose the category of the certificate you are carrying.
          </p>
          <div className="overflow-x-auto rounded-xl border border-gray-200">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 text-left">
                <tr>
                  <th className="px-4 py-3 font-semibold text-gray-900">Date</th>
                  <th className="px-4 py-3 font-semibold text-gray-900">Who reports (seats)</th>
                  <th className="px-4 py-3 font-semibold text-gray-900 text-right">Day total</th>
                </tr>
              </thead>
              <tbody>
                {schedule.map(({ date, items, seats }) => [
                  date === '2026-12-21' && (
                    <tr key="sunday" className="border-t border-gray-100">
                      <td className="px-4 py-3 text-gray-500 whitespace-nowrap">Sun 20 Dec 2026</td>
                      <td className="px-4 py-3 text-gray-500">No interview</td>
                      <td className="px-4 py-3 text-right text-gray-500">–</td>
                    </tr>
                  ),
                  <tr key={date} className="border-t border-gray-100 align-top">
                    <td className="px-4 py-3 font-semibold text-gray-900 whitespace-nowrap">
                      {weekday(date).slice(0, 3)} {formatDate(date)}
                    </td>
                    <td className="px-4 py-3 text-gray-700">{items.map((c) => `${categoryLabel(c)} (${c.seats})`).join(', ')}</td>
                    <td className="px-4 py-3 text-right font-semibold text-gray-900">{seats}</td>
                  </tr>,
                ])}
                <tr className="border-t border-gray-200 font-bold text-gray-900">
                  <td className="px-4 py-3">Total</td>
                  <td className="px-4 py-3" />
                  <td className="px-4 py-3 text-right">{NOTIFICATION.totalSeats}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="mt-12">
          <h2 className="text-2xl font-black text-gray-900 mb-3">Which portal to register on</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {(['trade', 'graduate', 'diploma'] as const).map((g) => (
              <div key={g} className="rounded-xl border border-gray-200 bg-white p-4">
                <p className="font-bold text-gray-900">{GROUPS[g].label}</p>
                <p className="text-sm text-gray-500 mb-2">{GROUPS[g].seats} seats · {CATEGORIES.filter((c) => c.group === g).length} categories</p>
                <p className="text-sm text-gray-700">
                  Register on{' '}
                  <a href={GROUPS[g].portalUrl} target="_blank" rel="noopener noreferrer" className="text-blue-600 font-semibold">
                    {GROUPS[g].portal}
                  </a>
                  . Registration number format in the notice: <span className="font-mono">{GROUPS[g].regFormat}</span>.
                </p>
                <p className="text-sm text-gray-600 mt-2">{GROUPS[g].qualification}.</p>
              </div>
            ))}
          </div>
        </section>

        {/* 9. FAQ */}
        <section className="mt-12">
          <h2 className="text-2xl font-black text-gray-900 mb-3">Frequently asked questions</h2>
          <div className="space-y-3">
            {FAQS.map((f) => (
              <details key={f.q} className="rounded-xl border border-gray-200 bg-white px-4">
                <summary className="cursor-pointer py-3 font-semibold text-gray-900 min-h-[44px]">{f.q}</summary>
                <p className="pb-4 text-gray-600">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* 10. Related tools */}
        <section className="mt-12 rounded-xl bg-orange-50 border border-orange-200 p-5">
          <h2 className="text-lg font-black text-gray-900 mb-2">Next: get your Google Form answers ready</h2>
          <p className="text-gray-700 text-sm">
            The Google Form is given only at the help desk on your interview day. Fill our{' '}
            <Link href="/article/nmdc-kirandul-apprentice-google-form-readiness-card" className="text-blue-600 font-semibold">
              NMDC Google Form readiness card
            </Link>{' '}
            at home so every answer is ready before {NOTIFICATION.reportBy}.
          </p>
        </section>

        {/* 11. Trust footer */}
        <section className="mt-12 border-t border-gray-200 pt-6 text-sm text-gray-600 space-y-2">
          <p>
            <span className="font-semibold text-gray-900">Compiled by Supraja</span> from NMDC Limited, B.I.O.M. Kirandul Complex,
            Notification No. {NOTIFICATION.number} dated {formatDate(NOTIFICATION.date)} (pages 1–3, Annexure-II and III). Checked{' '}
            {formatDate(UPDATED)}.
          </p>
          <p>
            <span className="font-semibold text-gray-900">Update log:</span> 27 Nov 2026, published · 29 Nov 2026, added the
            date-by-trade table, seats per day, same-day categories and the calendar reminder.
          </p>
          <p className="text-xs text-gray-500">
            Independent tool, not affiliated with NMDC Limited. NMDC’s official notice on{' '}
            <a href="https://www.nmdc.co.in/" target="_blank" rel="noopener noreferrer" className="text-blue-600">nmdc.co.in</a>{' '}
            is the final word on dates, documents and eligibility.
          </p>
        </section>
      </div>
    </div>
  );
}
