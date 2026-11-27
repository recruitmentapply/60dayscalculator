import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import NmdcWalkInFinder from '@/components/tools/NmdcWalkInFinder';
import { siteConfig } from '@/lib/config';
import {
  CATEGORIES,
  GROUPS,
  NOTIFICATION,
  categoryLabel,
  formatDate,
  scheduleByDate,
  weekday,
} from '@/lib/nmdc-kirandul-2026';

const PATH = '/tools/nmdc-kirandul-walk-in-day-finder';
const TITLE = 'NMDC Kirandul Walk-in Day Finder 2026: Your Date & Checklist';
const DESCRIPTION =
  'Pick your trade to see your NMDC Kirandul apprentice walk-in date (14–22 Dec 2026), check eligibility against the notice and get your document checklist.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'nmdc kirandul apprentice 2026',
    'nmdc walk in interview date',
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
        alt: 'NMDC Kirandul apprentice walk-in day finder and checklist',
      },
    ],
  },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
};

const FAQS = [
  {
    q: 'When is my NMDC Kirandul apprentice walk-in interview?',
    a: 'Each trade or branch has one date between 14 and 22 December 2026. Choose yours in the finder above, or see the full schedule table. There is no interview on Sunday, 20 December.',
  },
  {
    q: 'What time should I reach the venue?',
    a: 'Interviews run from 9:00 AM to 5:30 PM, but you must register at the help desk before 1:00 PM. The notice says reporting after 1:00 PM will not be entertained.',
  },
  {
    q: 'Is there an online application form?',
    a: 'No. Register and get approved on NAPS (Trade/ITI) or NATS (Graduate and Diploma) before your date, then walk in with your documents. The bio-data form and Google Form are given at the help desk.',
  },
  {
    q: 'Is there an upper age limit?',
    a: 'The notice gives only a minimum: 18 years as on 24 November 2026. The 5-year gap rule and the 1-year experience rule still apply.',
  },
  {
    q: 'Does the finder save my answers?',
    a: 'Only in your own browser on this device, so the checklist is still ticked when you come back. Nothing is sent to us.',
  },
];

export default function NmdcWalkInFinderPage() {
  const schedule = scheduleByDate();
  const toolSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'NMDC Kirandul Walk-in Day Finder 2026',
    url: `${siteConfig.url}${PATH}`,
    description: DESCRIPTION,
    applicationCategory: 'EducationalApplication',
    operatingSystem: 'Any',
    browserRequirements: 'Requires JavaScript',
    isAccessibleForFree: true,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
    publisher: { '@type': 'Organization', name: siteConfig.publisher.name, url: siteConfig.url },
    dateModified: '2026-11-27',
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
            { name: 'NMDC Kirandul Walk-in Day Finder', url: PATH },
          ]}
        />
      </div>

      <header className="mb-6 max-w-4xl">
        <p className="text-xs font-bold uppercase tracking-wide text-orange-600 mb-2 no-print">Free tool · Updated 27 Nov 2026</p>
        <h1 className="text-3xl md:text-4xl font-black text-gray-900 leading-tight">
          NMDC Kirandul Apprentice 2026: Find Your Walk-in Day and Checklist
        </h1>
        <p className="text-lg text-gray-600 mt-3 leading-relaxed no-print">
          NMDC&apos;s Kirandul Complex is holding a walk-in for {NOTIFICATION.totalSeats} apprentices from 14 to 22 December 2026,
          with a different day for each trade. Pick yours to see your date, check yourself against the notice&apos;s eligibility rules,
          and get a document checklist you can tick off and print.
        </p>
      </header>

      <NmdcWalkInFinder />

      <div className="max-w-4xl no-print">
        <section className="mt-12">
          <h2 className="text-2xl font-black text-gray-900 mb-3">All NMDC Kirandul walk-in dates (14–22 December 2026)</h2>
          <p className="text-gray-600 mb-4">
            Register at the help desk before 1:00 PM on your date. Venue: {NOTIFICATION.venue}.
          </p>
          <div className="overflow-x-auto rounded-xl border border-gray-200">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 text-left">
                <tr>
                  <th className="px-4 py-3 font-semibold text-gray-900">Date</th>
                  <th className="px-4 py-3 font-semibold text-gray-900">Report if you are (seats)</th>
                </tr>
              </thead>
              <tbody>
                {schedule.map(({ date, items }) => (
                  <tr key={date} className="border-t border-gray-100 align-top">
                    <td className="px-4 py-3 font-semibold text-gray-900 whitespace-nowrap">
                      {weekday(date).slice(0, 3)} {formatDate(date)}
                    </td>
                    <td className="px-4 py-3 text-gray-700">
                      {items.map((c) => `${categoryLabel(c)} (${c.seats})`).join(', ')}
                    </td>
                  </tr>
                ))}
                <tr className="border-t border-gray-100">
                  <td className="px-4 py-3 text-gray-500 whitespace-nowrap">Sun 20 Dec 2026</td>
                  <td className="px-4 py-3 text-gray-500">No interview</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="mt-12">
          <h2 className="text-2xl font-black text-gray-900 mb-3">What the finder checks, and where each rule comes from</h2>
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
                <tr className="border-t border-gray-100 align-top"><td className="px-4 py-3 font-semibold">Matching names</td><td className="px-4 py-3">Your name and parents&apos; names must be identical across documents, or no contract and no stipend (DBT) vendor code.</td></tr>
                <tr className="border-t border-gray-100 align-top"><td className="px-4 py-3 font-semibold">Caste certificate</td><td className="px-4 py-3">SC/ST in the Annexure-II format; OBC (non-creamy layer) in the Annexure-III format, issued within 6 months of the notification date. Otherwise you aren&apos;t considered for reserved seats.</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-gray-500 mt-2">
            Source: NMDC Limited, Kirandul Complex, Notification No. {NOTIFICATION.number} dated 24/11/2026, pages 1–3 and Annexure-II/III.
          </p>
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

        <section className="mt-12 rounded-xl bg-orange-50 border border-orange-200 p-5">
          <h2 className="text-lg font-black text-gray-900 mb-2">Before you go</h2>
          <p className="text-gray-700 text-sm">
            The Google Form is given only at the help desk on your interview day. Fill our{' '}
            <Link href="/article/nmdc-kirandul-apprentice-google-form-readiness-card" className="text-blue-600 font-semibold">
              readiness card
            </Link>{' '}
            at home so every answer is ready before 1:00 PM.
          </p>
        </section>

        <p className="text-xs text-gray-500 mt-8">
          Independent tool, not affiliated with NMDC Limited. NMDC&apos;s official notice on{' '}
          <a href="https://www.nmdc.co.in/" target="_blank" rel="noopener noreferrer" className="text-blue-600">nmdc.co.in</a>{' '}
          is the final word on dates, documents and eligibility.
        </p>
      </div>
    </div>
  );
}
