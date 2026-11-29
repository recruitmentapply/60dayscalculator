import type { Metadata } from 'next';
import Breadcrumb from '@/components/Breadcrumb';
import ExamDeadlineCountdown from '@/components/tools/ExamDeadlineCountdown';
import { siteConfig } from '@/lib/config';
import {
  RRB_NTPC_GRADUATE_2026 as EXAM,
  RRB_NTPC_GRADUATE_2026_POSTS as POSTS,
  dobWindow,
  formatDate,
} from '@/lib/exam-deadlines';

const PATH = '/tools/rrb-ntpc-graduate-last-date-2026';
const TITLE = 'RRB NTPC Graduate Last Date 2026: Live Status';
const DESCRIPTION =
  'RRB NTPC Graduate 2026 (CEN 06/2026) last date, fee and correction deadlines with a live status, the reported extension, CBT 1 update and an age checker.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'rrb ntpc graduate last date to apply 2026',
    'rrb ntpc graduate last date',
    'cen 06/2026 last date',
    'rrb ntpc 2026 correction window',
    'rrb ntpc graduate age limit 2026',
  ],
  alternates: { canonical: `${siteConfig.url}${PATH}` },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    type: 'website',
    url: `${siteConfig.url}${PATH}`,
    images: [
      {
        url: '/images/articles/rrb-ntpc-graduate-last-date-2026.jpg',
        width: 1200,
        height: 630,
        alt: 'RRB NTPC Graduate 2026 last date countdown',
      },
    ],
  },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
};

const FAQS = [
  {
    q: 'What was the last date to apply for RRB NTPC Graduate 2026?',
    a: 'CEN 06/2026 set 6 November 2026, 11:59 PM IST, for online applications, with fee payment until 8 November. Some sites report the application date was extended to 8 November. Either way, the window is closed.',
  },
  {
    q: 'Can I still apply or correct my RRB NTPC Graduate form?',
    a: 'No. New applications closed in November 2026, and the modification window ran from 9 to 18 November 2026. A closed window reopens only if an RRB publishes a new notice on rrbapply.gov.in.',
  },
  {
    q: 'When is the RRB NTPC Graduate CBT 1 exam?',
    a: 'There is no official date yet. It has been reported as tentatively from the fourth week of December 2026. The city intimation slip and admit card come first, on your regional RRB website.',
  },
  {
    q: 'What is the age limit for RRB NTPC Graduate 2026?',
    a: '18 to 33 years as on 1 January 2027. For UR and EWS candidates that means born between 2 January 1994 and 1 January 2009, both included. OBC (NCL) get 3 more years and SC/ST 5 more years.',
  },
  {
    q: 'Is this the same as the RRB NTPC Undergraduate (12th pass) recruitment?',
    a: 'No. The undergraduate posts were a separate notice, CEN 07/2026, with their own dates. This page covers only the graduate level, CEN 06/2026.',
  },
];

export default function RrbNtpcGraduateLastDatePage() {
  const age = EXAM.age!;
  const ageRows = age.relaxations.map((r) => ({ ...r, ...dobWindow(age, r.years), max: age.max + r.years }));
  const totalPosts = POSTS.reduce((n, p) => n + p.vacancies, 0);

  const toolSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'RRB NTPC Graduate 2026 Last Date Countdown',
    url: `${siteConfig.url}${PATH}`,
    description: DESCRIPTION,
    applicationCategory: 'EducationalApplication',
    operatingSystem: 'Any',
    browserRequirements: 'Requires JavaScript',
    isAccessibleForFree: true,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
    publisher: { '@type': 'Organization', name: siteConfig.publisher.name, url: siteConfig.url },
    dateModified: EXAM.checkedOn,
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
      <Breadcrumb
        items={[
          { name: 'Home', url: '/' },
          { name: 'Education', url: '/category/education' },
          { name: 'RRB NTPC Graduate Last Date 2026', url: PATH },
        ]}
      />

      <header className="mb-6 max-w-4xl">
        <p className="text-xs font-bold uppercase tracking-wide text-orange-600 mb-2">
          Free tool · Updated {formatDate(EXAM.checkedOn)}
        </p>
        <h1 className="text-3xl md:text-4xl font-black text-gray-900 leading-tight">
          RRB NTPC Graduate Last Date to Apply 2026: Live Status and Countdown
        </h1>
        <p className="text-lg text-gray-600 mt-3 leading-relaxed">
          Under {EXAM.notice}, online applications for the graduate-level NTPC posts ran from 8 October to 6 November 2026
          (11:59 PM IST), with fee payment until 8 November and corrections from 9 to 18 November. The live status below shows
          what is open today and what comes next, and the age checker tells you whether you are within the limit.
        </p>
      </header>

      <ExamDeadlineCountdown examId={EXAM.id} />

      <div className="max-w-4xl">
        <section className="mt-12">
          <h2 className="text-2xl font-black text-gray-900 mb-3">Was the last date extended?</h2>
          <p className="text-gray-600 mb-4">
            {`Exam sites disagree. ${EXAM.notice} gives 6 November`} 2026 for applications, and some sites report an extension to
            8 November 2026, 11:59 PM, the same day as the fee deadline. We show the notice&apos;s date until we can confirm the
            corrigendum on {EXAM.portalName}. Both dates have passed, so the answer is the same for you: the form is closed.
          </p>
          <div className="overflow-x-auto rounded-xl border border-gray-200">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 text-left">
                <tr>
                  <th className="px-4 py-3 font-semibold text-gray-900">Deadline</th>
                  <th className="px-4 py-3 font-semibold text-gray-900">In {EXAM.notice}</th>
                  <th className="px-4 py-3 font-semibold text-gray-900">Reported change</th>
                </tr>
              </thead>
              <tbody className="text-gray-700">
                <tr className="border-t border-gray-100 align-top">
                  <td className="px-4 py-3 font-semibold">Online application</td>
                  <td className="px-4 py-3">6 Nov 2026, 11:59 PM</td>
                  <td className="px-4 py-3">Some sites: extended to 8 Nov 2026, 11:59 PM (not yet confirmed here)</td>
                </tr>
                <tr className="border-t border-gray-100 align-top">
                  <td className="px-4 py-3 font-semibold">Fee payment</td>
                  <td className="px-4 py-3">8 Nov 2026</td>
                  <td className="px-4 py-3">None reported</td>
                </tr>
                <tr className="border-t border-gray-100 align-top">
                  <td className="px-4 py-3 font-semibold">Modification window</td>
                  <td className="px-4 py-3">9 to 18 Nov 2026</td>
                  <td className="px-4 py-3">None reported</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="mt-12">
          <h2 className="text-2xl font-black text-gray-900 mb-3">Missed the deadline? What you can still do</h2>
          <ul className="space-y-3 text-gray-700">
            <li className="rounded-xl border border-gray-200 bg-white p-4">
              <span className="font-bold text-gray-900">If you applied:</span> keep your registration number and password safe. The
              next step is the CBT 1 city intimation slip, then the admit card, both on your regional RRB website.
            </li>
            <li className="rounded-xl border border-gray-200 bg-white p-4">
              <span className="font-bold text-gray-900">If you didn&apos;t apply:</span> this cycle is closed. The next graduate NTPC
              recruitment will come as a new CEN with its own dates, and we will add it as its own countdown.
            </li>
            <li className="rounded-xl border border-gray-200 bg-white p-4">
              <span className="font-bold text-gray-900">If you are 12th pass:</span> the undergraduate posts were a separate notice
              (CEN 07/2026) with their own dates. This page does not cover them.
            </li>
          </ul>
        </section>

        <section className="mt-12">
          <h2 className="text-2xl font-black text-gray-900 mb-3">Posts and vacancies in {EXAM.notice}</h2>
          <div className="overflow-x-auto rounded-xl border border-gray-200">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 text-left">
                <tr>
                  <th className="px-4 py-3 font-semibold text-gray-900">Post</th>
                  <th className="px-4 py-3 font-semibold text-gray-900 text-right">Vacancies</th>
                </tr>
              </thead>
              <tbody className="text-gray-700">
                {POSTS.map((p) => (
                  <tr key={p.post} className="border-t border-gray-100">
                    <td className="px-4 py-3">{p.post}</td>
                    <td className="px-4 py-3 text-right">{p.vacancies.toLocaleString('en-IN')}</td>
                  </tr>
                ))}
                <tr className="border-t border-gray-200 font-bold text-gray-900">
                  <td className="px-4 py-3">Total</td>
                  <td className="px-4 py-3 text-right">{totalPosts.toLocaleString('en-IN')}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-gray-500 mt-2">
            The indicative notice of 26 September 2026 gave 3,477 vacancies; the detailed CEN raised the total to{' '}
            {totalPosts.toLocaleString('en-IN')}.
          </p>
        </section>

        <section className="mt-12">
          <h2 className="text-2xl font-black text-gray-900 mb-3">Age limit and date-of-birth window</h2>
          <p className="text-gray-600 mb-4">
            Age is counted on {formatDate(age.asOn)}. The UR/EWS window is the notice&apos;s own; the others move the earliest date
            back by the relaxation years.
          </p>
          <div className="overflow-x-auto rounded-xl border border-gray-200">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 text-left">
                <tr>
                  <th className="px-4 py-3 font-semibold text-gray-900">Category</th>
                  <th className="px-4 py-3 font-semibold text-gray-900">Upper age</th>
                  <th className="px-4 py-3 font-semibold text-gray-900">Born not earlier than</th>
                  <th className="px-4 py-3 font-semibold text-gray-900">Born not later than</th>
                </tr>
              </thead>
              <tbody className="text-gray-700">
                {ageRows.map((r) => (
                  <tr key={r.id} className="border-t border-gray-100">
                    <td className="px-4 py-3 font-semibold">{r.label}</td>
                    <td className="px-4 py-3">{r.max} years</td>
                    <td className="px-4 py-3">{formatDate(r.earliest)}</td>
                    <td className="px-4 py-3">{formatDate(r.latest)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-gray-500 mt-2">{age.otherRelaxations}</p>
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

        <section className="mt-12">
          <h2 className="text-lg font-black text-gray-900 mb-2">How this countdown works</h2>
          <p className="text-sm text-gray-600">
            Every date is in IST. A deadline without a time counts until 11:59 PM that day. Statuses update by themselves as the
            days pass, so the page stays correct between our updates. We change a date only when the change is published, and we
            flag dates that sources disagree on.
          </p>
        </section>

        <p className="text-xs text-gray-500 mt-8">
          Independent tool, not affiliated with the Railway Recruitment Boards or Indian Railways. Dates checked against reports
          of {EXAM.notice} on {formatDate(EXAM.checkedOn)}. The official notice and corrigenda on{' '}
          <a href={EXAM.portalUrl} target="_blank" rel="noopener noreferrer" className="text-blue-600">
            {EXAM.portalName}
          </a>{' '}
          and your regional RRB website are the final word.
        </p>
      </div>
    </div>
  );
}
