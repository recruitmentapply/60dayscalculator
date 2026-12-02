import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import LastDateCountdown from '@/components/tools/LastDateCountdown';
import { siteConfig } from '@/lib/config';
import { SBI_RAJBHASHA_ADHIKARI_2026 as EXAM, formatDate, formatDeadline, type Milestone } from '@/lib/exam-deadlines';

const PATH = '/tools/sbi-rajbhasha-adhikari-last-date-2026';
const TITLE = 'SBI Rajbhasha Adhikari Last Date 2026: Days Left to Apply';
const DESCRIPTION =
  'SBI Rajbhasha Adhikari 2026 last date is 20 December 2026. Live days-left countdown, fee payment deadline, extension status, reminders and what to do if you miss it.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'sbi rajbhasha adhikari last date',
    'sbi rajbhasha adhikari last date 2026',
    'sbi rajbhasha adhikari last date to apply',
    'sbi rajbhasha adhikari how many days left to apply',
    'sbi rajbhasha adhikari last date extended',
    'sbi rajbhasha adhikari fee payment last date',
    'sbi rajbhasha adhikari important dates 2026',
    'sbi rajbhasha adhikari apply online',
    'sbi rajbhasha adhikari countdown',
    'crpd/sco/2026-27/32 last date',
  ],
  alternates: { canonical: `${siteConfig.url}${PATH}/` },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    type: 'website',
    url: `${siteConfig.url}${PATH}/`,
    images: [
      {
        url: '/images/articles/sbi-rajbhasha-adhikari-last-date-2026.jpg',
        width: 1200,
        height: 630,
        alt: 'SBI Rajbhasha Adhikari 2026 last date: 20 December 2026',
      },
    ],
  },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
};

const apply = EXAM.milestones.find((m) => m.id === 'apply')!;
const LAST = formatDate(apply.end!);
const START = formatDate(apply.start!);
const CHECKED = formatDate(EXAM.checkedOn);

const QUICK = [
  { q: 'SBI Rajbhasha Adhikari apply last date', a: LAST },
  { q: 'SBI Rajbhasha Adhikari fee payment last date', a: `${LAST} (same day)` },
  { q: 'SBI Rajbhasha Adhikari form start date', a: START },
  { q: 'SBI Rajbhasha Adhikari closing time', a: 'Not given in the notice' },
  { q: 'SBI Rajbhasha Adhikari last date extended or not', a: `Not extended as of ${CHECKED}` },
  { q: 'SBI Rajbhasha Adhikari print application last date', a: 'No separate deadline' },
  { q: 'SBI Rajbhasha Adhikari exam date', a: 'January 2027 (tentative)' },
  { q: 'Application window', a: '21 days' },
];

const FAQS = [
  {
    q: 'What is the SBI Rajbhasha Adhikari last date to apply in 2026?',
    a: `${LAST}. The SBI Rajbhasha Adhikari form start date was ${START}, and online registration and fee payment both run until ${LAST} under ${EXAM.notice}.`,
  },
  {
    q: 'What is the SBI Rajbhasha Adhikari fee payment last date?',
    a: `${LAST}, the same day as the application. The notice gives one window for registration and fee payment.` + ' Your registration is complete only once the fee is paid, so paying is part of applying, not a later step. SC, ST and PwBD candidates pay no fee but still have to submit by the same date.',
  },
  {
    q: 'What is the SBI Rajbhasha Adhikari closing time on 20 December?',
    a: 'The notice does not give a closing time. This page counts to 11:59 PM IST on 20 December, but you should not plan on the last evening. Apply a few days early so a failed payment or a slow site does not cost you the post.',
  },
  {
    q: 'Will the SBI Rajbhasha Adhikari last date be extended?',
    a: `Nothing has been announced as of ${CHECKED}. SBI has extended some 2026 recruitments, such as the Circle Based Officer form, which moved from 18 to 25 February 2026, but there is no way to know in advance. Plan for 20 December. If an extension is published on the SBI careers page, this page and its countdown will switch to the new date.`,
  },
  {
    q: 'Can I edit the SBI Rajbhasha Adhikari form after the last date?',
    a: 'No. The notice says no change or correction is allowed after the window closes. Before that, a saved but unsubmitted form can be reopened with your registration number and password, up to three times. Once you submit and move to fee payment, the form is locked.',
  },
  {
    q: 'What is the SBI Rajbhasha Adhikari print application last date?',
    a: 'The notice gives no separate print deadline. Print the application form and e-receipt as soon as your payment goes through. The portal lets you reprint them later.',
  },
  {
    q: 'Do I need an SBI branch to pay the Rajbhasha Adhikari fee?',
    a: 'No. Applications are accepted only through the online link on the SBI careers page, and the fee is paid online in the same form. No other mode is accepted, and you do not send a hard copy.',
  },
  {
    q: 'What is the SBI Rajbhasha Adhikari exam date after the last date?',
    a: 'SBI uploads call letters for the online test on its careers page. The notice says the test is tentatively in January 2027, without an exact date yet.',
  },
  {
    q: 'Where is the SBI Rajbhasha Adhikari apply link and notification PDF?',
    a: `Both are on the SBI careers page under “Recruitment of Specialist Cadre Officer on Regular Basis” (${EXAM.notice}). The notice entry does not use the words Rajbhasha Adhikari in its title, so look for the advertisement number. The apply-online link opens the IBPS-hosted registration form.`,
  },
];

function when(m: Milestone): string {
  if (m.date) return formatDate(m.date);
  if (m.end && m.start) return `${formatDate(m.start)} to ${formatDate(m.end)}`;
  if (m.end) return formatDeadline(m.end);
  return m.tbaText ?? 'To be announced';
}

const UPDATES = [
  { date: '2026-12-02', text: 'Page published. Dates checked against the official advertisement and the SBI careers page. No extension announced.' },
];

export default function SbiRajbhashaAdhikariLastDatePage() {
  const toolSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'SBI Rajbhasha Adhikari 2026 Last Date Countdown',
    url: `${siteConfig.url}${PATH}/`,
    description: DESCRIPTION,
    applicationCategory: 'UtilitiesApplication',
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
          { name: 'SBI Rajbhasha Adhikari Last Date 2026', url: `${PATH}/` },
        ]}
      />

      {/* 1. Header */}
      <header className="mb-5 max-w-4xl">
        <p className="text-xs font-bold uppercase tracking-wide text-orange-600 mb-2">
          Free tool · Last checked {CHECKED}
        </p>
        <h1 className="text-3xl md:text-4xl font-black text-gray-900 leading-tight">{TITLE}</h1>
        <p className="text-sm text-gray-600 mt-2">
          {EXAM.notice} · 21 Rajbhasha Adhikari posts (JMGS-I) ·{' '}
          <a href={EXAM.noticeUrl} target="_blank" rel="noopener noreferrer" className="text-blue-600 underline">
            official notice
          </a>{' '}
          ·{' '}
          <a href={EXAM.portalUrl} target="_blank" rel="noopener noreferrer" className="text-blue-600 underline">
            SBI careers page
          </a>
        </p>
      </header>

      {/* 2. Answer line */}
      <div className="max-w-4xl rounded-2xl bg-gray-900 text-white p-5 mb-6">
        <p className="text-lg md:text-xl leading-relaxed">
          SBI Rajbhasha Adhikari last date 2026: <strong className="text-orange-300">{LAST}</strong>. Online registration
          and fee payment close together, and the notice gives no closing time, so apply a few days early.
        </p>
      </div>

      {/* 3 + 4. Tool inputs, result and next action */}
      <LastDateCountdown examId={EXAM.id} label="SBI Rajbhasha Adhikari" />

      <div className="max-w-4xl">
        {/* 5. How it works */}
        <section className="mt-10">
          <h2 className="text-2xl font-black text-gray-900 mb-3">How the countdown works</h2>
          <ul className="list-disc pl-5 space-y-2 text-gray-700">
            <li>It counts to the end of {LAST} in Indian time (11:59 PM IST), because the notice names the date but not a time.</li>
            <li>Fee payment is part of the deadline. The notice says registration is complete only once the fee is deposited.</li>
            <li>It runs in your browser and updates every 30 seconds, so the days left stay right between our checks.</li>
            <li>If SBI publishes an extension, we change the date here, and the countdown and reminders follow it.</li>
          </ul>
        </section>

        {/* 6. Quick answers */}
        <section className="mt-12">
          <h2 className="text-2xl font-black text-gray-900 mb-3">SBI Rajbhasha Adhikari last date: quick answers</h2>
          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {QUICK.map((x) => (
              <div key={x.q} className="rounded-xl border border-gray-200 bg-white p-4">
                <dt className="text-sm text-gray-500">{x.q}</dt>
                <dd className="text-base font-bold text-gray-900 mt-0.5">{x.a}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* 7. Missed it / can't do it */}
        <section className="mt-12">
          <h2 className="text-2xl font-black text-gray-900 mb-3">What if I miss the SBI Rajbhasha Adhikari last date?</h2>
          <ul className="space-y-3 text-gray-700">
            <li className="rounded-xl border border-gray-200 bg-white p-4">
              <span className="font-bold text-gray-900">Registered but didn’t pay:</span> your form is not complete. Log back in
              with your registration number and password and pay before {LAST}. A failed payment can be retried.
            </li>
            <li className="rounded-xl border border-gray-200 bg-white p-4">
              <span className="font-bold text-gray-900">Saved but didn’t submit:</span> you can reopen the saved form up to three
              times with the same login, but only until {LAST}.
            </li>
            <li className="rounded-xl border border-gray-200 bg-white p-4">
              <span className="font-bold text-gray-900">Missed {LAST} completely:</span> there is no late, offline or branch
              application. The only way back in is an extension notice on the{' '}
              <a href={EXAM.portalUrl} target="_blank" rel="noopener noreferrer" className="text-blue-600 underline">
                SBI careers page
              </a>
              . If one appears, the countdown above switches to the new date.
            </li>
            <li className="rounded-xl border border-gray-200 bg-white p-4">
              <span className="font-bold text-gray-900">Made a mistake after submitting:</span> the notice allows no changes after
              submission or after the window closes, so check every field before you pay.
            </li>
          </ul>
        </section>

        {/* 8. Reference table */}
        <section className="mt-12">
          <h2 className="text-2xl font-black text-gray-900 mb-3">SBI Rajbhasha Adhikari important dates 2026</h2>
          <div className="overflow-x-auto rounded-xl border border-gray-200">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 text-left">
                <tr>
                  <th className="px-4 py-3 font-semibold text-gray-900">Event</th>
                  <th className="px-4 py-3 font-semibold text-gray-900">Date</th>
                </tr>
              </thead>
              <tbody className="text-gray-700">
                {EXAM.milestones.map((m) => (
                  <tr key={m.id} className="border-t border-gray-100 align-top">
                    <td className="px-4 py-3 font-semibold">{m.label}</td>
                    <td className="px-4 py-3">{when(m)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-gray-500 mt-2">
            Some sites list a print deadline of 4 January 2027. The official notice does not give one, so we don’t show it as a
            deadline.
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

        {/* 10. Related */}
        <section className="mt-12">
          <h2 className="text-2xl font-black text-gray-900 mb-3">Other last-date tools</h2>
          <ul className="space-y-2">
            <li>
              <Link href="/tools/rrb-ntpc-graduate-last-date-2026/" className="text-blue-600 underline font-semibold">
                RRB NTPC Graduate last date 2026: live status
              </Link>
            </li>
            <li>
              <Link href="/tools/nmdc-kirandul-walk-in-day-finder/" className="text-blue-600 underline font-semibold">
                NMDC Kirandul walk-in date 2026: find your day by trade
              </Link>
            </li>
          </ul>
        </section>

        {/* 11. Trust footer */}
        <footer className="mt-12 rounded-2xl border border-gray-200 bg-gray-50 p-5 text-sm text-gray-700">
          <p>
            Compiled by{' '}
            <Link href="/author/supraja/" className="text-blue-600 underline">
              Supraja
            </Link>
            . Dates are copied from the official advertisement {EXAM.notice} dated 30 November 2026 and the SBI careers page,
            last checked on {CHECKED}.
          </p>
          <p className="font-bold text-gray-900 mt-4 mb-1">Sources</p>
          <ul className="list-disc pl-5 space-y-1">
            <li>
              <a href={EXAM.noticeUrl} target="_blank" rel="noopener noreferrer" className="text-blue-600 underline">
                SBI detailed advertisement {EXAM.notice} (PDF)
              </a>
            </li>
            <li>
              <a href={EXAM.portalUrl} target="_blank" rel="noopener noreferrer" className="text-blue-600 underline">
                SBI careers: Rajbhasha Adhikari ({EXAM.notice})
              </a>
            </li>
          </ul>
          <p className="font-bold text-gray-900 mt-4 mb-1">Update log</p>
          <ul className="space-y-1">
            {UPDATES.map((u) => (
              <li key={u.date}>
                <span className="font-semibold">{formatDate(u.date)}:</span> {u.text}
              </li>
            ))}
          </ul>
          <p className="text-xs text-gray-500 mt-4">
            Independent tool, not affiliated with the State Bank of India or IBPS. The official notice and any corrigendum on the
            SBI careers page are the final word.
          </p>
        </footer>
      </div>
    </div>
  );
}
