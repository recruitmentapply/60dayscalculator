import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AgeLimitCalculator from '@/components/tools/AgeLimitCalculator';
import { siteConfig } from '@/lib/config';
import { formatDate } from '@/lib/exam-deadlines';
import {
  CATEGORY_LABELS,
  RRB_NTPC_GRADUATE_2026_AGE as RULE,
  checkAge,
  windowTable,
  type Category,
  type SpecialStatus,
} from '@/lib/age-eligibility';

const PATH = '/tools/rrb-ntpc-graduate-age-limit-calculator-2026';
const TITLE = 'RRB NTPC Graduate Age Limit Calculator 2026 (CEN 06/2026)';
const DESCRIPTION =
  'Check your RRB NTPC Graduate 2026 age eligibility: exact age on 1 Jan 2027, your category limit, PwBD and ex-servicemen relaxation, and your date-of-birth window.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'rrb ntpc graduate age limit 2026',
    'rrb ntpc age calculator',
    'rrb ntpc age limit as on 01.01.2027',
    'rrb ntpc obc age limit',
    'rrb ntpc age relaxation',
  ],
  alternates: { canonical: `${siteConfig.url}${PATH}` },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    type: 'website',
    url: `${siteConfig.url}${PATH}`,
    images: [
      {
        url: '/images/articles/rrb-ntpc-graduate-age-limit-calculator-2026.jpg',
        width: 1200,
        height: 630,
        alt: 'RRB NTPC Graduate 2026 age limit calculator',
      },
    ],
  },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
};

const EXAMPLES: { who: string; dob: string; cat: Category; status: SpecialStatus; service?: number }[] = [
  { who: 'UR, turns 33 on 1 Jan 2027', dob: '1994-01-01', cat: 'ur', status: 'none' },
  { who: 'UR, born one day later', dob: '1994-01-02', cat: 'ur', status: 'none' },
  { who: 'OBC-NCL, born 10 May 1992', dob: '1992-05-10', cat: 'obc', status: 'none' },
  { who: 'SC, born 15 Jun 1988', dob: '1988-06-15', cat: 'sc', status: 'none' },
  { who: 'PwBD (UR), born 1 Mar 1985', dob: '1985-03-01', cat: 'ur', status: 'pwbd' },
  { who: 'Ex-serviceman (UR), born 1 Jul 1986, 6 years of service', dob: '1986-07-01', cat: 'ur', status: 'esm', service: 72 },
];

const FAQS = [
  {
    q: 'What is the RRB NTPC Graduate 2026 age limit?',
    a: '18 to 33 years as on 1 January 2027. UR and EWS candidates must be born between 2 January 1994 and 1 January 2009, both included. OBC-NCL get 3 more years and SC/ST 5 more.',
  },
  {
    q: 'I turn 33 on 1 January 2027. Am I eligible?',
    a: 'Not as UR or EWS. The window starts on 2 January 1994, so someone born on 1 January 1994 misses it by one day. With OBC-NCL, SC/ST, PwBD or ex-servicemen relaxation you would be within the limit.',
  },
  {
    q: 'Is age counted on the last date to apply?',
    a: 'No. CEN 06/2026 counts age on 1 January 2027 for everyone, whatever day you applied.',
  },
  {
    q: 'Is there a one-time 3-year relaxation like last year?',
    a: 'Last cycle raised the graduate limit to 36 as a one-time relaxation. CEN 06/2026’s UR/EWS window starts on 2 January 1994, which is a limit of 33, so no such relaxation applies this time.',
  },
  {
    q: 'How does the ex-servicemen relaxation work?',
    a: 'Your military service is deducted from your age first; the result must be within 33 years plus 3 (UR/EWS), 6 (OBC-NCL) or 8 (SC/ST). The CEN sets further conditions for who counts as an ex-serviceman.',
  },
  {
    q: 'Does this calculator cover railway employees or widowed women?',
    a: 'No. Those relaxations depend on details only the CEN covers; read its age-relaxation table.',
  },
];

export default function RrbNtpcGraduateAgePage() {
  const rows = windowTable(RULE);
  const examples = EXAMPLES.map((e) => ({ ...e, r: checkAge(RULE, e.dob, e.cat, e.status, e.service ?? 0) }));

  const toolSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'RRB NTPC Graduate 2026 Age Limit Calculator',
    url: `${siteConfig.url}${PATH}`,
    description: DESCRIPTION,
    applicationCategory: 'EducationalApplication',
    operatingSystem: 'Any',
    browserRequirements: 'Requires JavaScript',
    isAccessibleForFree: true,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
    publisher: { '@type': 'Organization', name: siteConfig.publisher.name, url: siteConfig.url },
    dateModified: RULE.checkedOn,
  };
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(toolSchema).replace(/</g, '\\u003c') }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema).replace(/</g, '\\u003c') }} />
      <Breadcrumb
        items={[
          { name: 'Home', url: '/' },
          { name: 'Education', url: '/category/education' },
          { name: 'RRB NTPC Graduate Age Limit Calculator 2026', url: PATH },
        ]}
      />

      {/* 1. Header */}
      <header className="mb-4 max-w-4xl">
        <p className="text-xs font-bold uppercase tracking-wide text-orange-600 mb-2">Free tool · Updated {formatDate(RULE.checkedOn)}</p>
        <h1 className="text-3xl md:text-4xl font-black text-gray-900 leading-tight">RRB NTPC Graduate Age Limit Calculator 2026</h1>
      </header>

      {/* 2. Answer line */}
      <p className="max-w-4xl mb-6 rounded-xl border-2 border-orange-300 bg-orange-50 px-4 py-3 text-lg font-semibold text-gray-900">
        Age limit: 18 to 33 years as on 1 January 2027 (born 2 Jan 1994 to 1 Jan 2009 for UR/EWS). OBC-NCL up to 36, SC/ST up to 38,
        PwBD up to 43, 46 or 48. Enter your date of birth to check yours.
      </p>

      {/* 3–4. Tool and result */}
      <AgeLimitCalculator notice={RULE.notice} />

      <div className="max-w-4xl">
        {/* 5. How it works */}
        <section className="mt-12">
          <h2 className="text-2xl font-black text-gray-900 mb-3">How your age is checked</h2>
          <ol className="list-decimal pl-5 space-y-2 text-gray-700">
            <li>Age is counted on one fixed date for everyone: 1 January 2027. The day you applied doesn’t matter.</li>
            <li>The notice prints a date-of-birth window for UR/EWS: 2 January 1994 to 1 January 2009, both included.</li>
            <li>Category, PwBD and ex-servicemen relaxations move only the earliest date back, by the relaxation years. The latest date (the 18-year minimum) stays the same.</li>
            <li>For ex-servicemen, your service length is added to your date of birth (the same as deducting it from your age) before the window is applied.</li>
          </ol>
        </section>

        {/* 6. Quick answers: worked examples */}
        <section className="mt-12">
          <h2 className="text-2xl font-black text-gray-900 mb-3">Worked examples</h2>
          <p className="text-gray-600 mb-4">Sample dates of birth (not real candidates), run through the same calculator.</p>
          <div className="overflow-x-auto rounded-xl border border-gray-200">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 text-left">
                <tr>
                  <th className="px-4 py-3 font-semibold text-gray-900">Candidate</th>
                  <th className="px-4 py-3 font-semibold text-gray-900">Age on 1 Jan 2027</th>
                  <th className="px-4 py-3 font-semibold text-gray-900">Result</th>
                </tr>
              </thead>
              <tbody className="text-gray-700">
                {examples.map(({ who, r }) => (
                  <tr key={who} className="border-t border-gray-100 align-top">
                    <td className="px-4 py-3">{who}</td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      {r.age.years}y {r.age.months}m {r.age.days}d
                    </td>
                    <td className={`px-4 py-3 font-semibold ${r.eligible ? 'text-green-700' : 'text-red-700'}`}>
                      {r.eligible ? (r.marginDays === 0 ? `Eligible, on the edge date (limit ${r.upperAge})` : `Eligible (limit ${r.upperAge}, ${r.marginDays} days to spare)`) : `Not eligible, missed by ${r.marginDays} day${r.marginDays === 1 ? '' : 's'}`}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 7. When you're not eligible */}
        <section className="mt-12">
          <h2 className="text-2xl font-black text-gray-900 mb-3">If the calculator says you are over the limit</h2>
          <ul className="space-y-3 text-gray-700">
            <li className="rounded-xl border border-gray-200 bg-white p-4">
              <span className="font-bold text-gray-900">Check every relaxation you qualify for.</span> Serving railway employees,
              widowed, divorced or judicially separated women and some other groups have their own relaxations in the CEN.
            </li>
            <li className="rounded-xl border border-gray-200 bg-white p-4">
              <span className="font-bold text-gray-900">Don’t switch to the undergraduate notice for age.</span> CEN 07/2026 (12th-level
              posts) has a lower limit, 18 to 30 years, so it won’t help an over-age graduate.
            </li>
            <li className="rounded-xl border border-gray-200 bg-white p-4">
              <span className="font-bold text-gray-900">Watch the next notice.</span> Limits are set per notice. A one-time
              relaxation was given in the last cycle, so read the next CEN’s age clause before deciding.
            </li>
          </ul>
        </section>

        {/* 8. Reference table */}
        <section className="mt-12">
          <h2 className="text-2xl font-black text-gray-900 mb-3">RRB NTPC Graduate 2026 age limit by category</h2>
          <div className="overflow-x-auto rounded-xl border border-gray-200">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 text-left">
                <tr>
                  <th className="px-4 py-3 font-semibold text-gray-900">Category</th>
                  <th className="px-4 py-3 font-semibold text-gray-900">Upper age</th>
                  <th className="px-4 py-3 font-semibold text-gray-900">Born not earlier than</th>
                  <th className="px-4 py-3 font-semibold text-gray-900">PwBD upper age</th>
                  <th className="px-4 py-3 font-semibold text-gray-900">Ex-servicemen</th>
                </tr>
              </thead>
              <tbody className="text-gray-700">
                {rows.map((r) => (
                  <tr key={r.category} className="border-t border-gray-100">
                    <td className="px-4 py-3 font-semibold text-gray-900">{r.label}</td>
                    <td className="px-4 py-3">{r.upper}</td>
                    <td className="px-4 py-3 whitespace-nowrap">{formatDate(r.earliest)}</td>
                    <td className="px-4 py-3">
                      {r.pwbdUpper} <span className="text-gray-500 whitespace-nowrap">(from {formatDate(r.pwbdEarliest)})</span>
                    </td>
                    <td className="px-4 py-3">+{r.esmYears} after service</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-gray-500 mt-2">
            Every category: born not later than {formatDate(RULE.baseWindow.latest)} (minimum age {RULE.min}). {CATEGORY_LABELS.ur} and EWS
            windows are printed in {RULE.notice}; the others are worked out by moving the earliest date back by the relaxation.
          </p>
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
          <h2 className="text-lg font-black text-gray-900 mb-2">Next: see what’s still open</h2>
          <p className="text-gray-700 text-sm">
            The{' '}
            <Link href="/tools/rrb-ntpc-graduate-last-date-2026" className="text-blue-600 font-semibold">
              RRB NTPC Graduate 2026 last date countdown
            </Link>{' '}
            shows the status of every deadline and the CBT 1 update.
          </p>
        </section>

        {/* 11. Trust footer */}
        <section className="mt-12 border-t border-gray-200 pt-6 text-sm text-gray-600 space-y-2">
          <p>
            <span className="font-semibold text-gray-900">Compiled by Supraja</span> from reports of {RULE.notice} (Railway Recruitment
            Boards, NTPC graduate posts). Checked {formatDate(RULE.checkedOn)}.
          </p>
          <p className="text-xs text-gray-500">
            Independent tool, not affiliated with the Railway Recruitment Boards. The CEN on{' '}
            <a href="https://www.rrbapply.gov.in/" target="_blank" rel="noopener noreferrer" className="text-blue-600">
              rrbapply.gov.in
            </a>{' '}
            is the final word on eligibility.
          </p>
        </section>
      </div>
    </div>
  );
}
