// One question drives this page: what has to be finished, and proven, by Exim Bank's 11 December deadline?
// Facts come from advertisement HRM/MT/M/2026-27/05, its 20 Nov 2026 addendum, the Exim careers page and
// the IBPS-hosted application page with its FAQ, photo guidelines and Important Points documents.
// Shared tools are components; shared explanations live on /how-we-check-dates/. See README part 3.
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import LastDateCountdown from '@/components/recruitment/LastDateCountdown';
import KeyDatesTimeline from '@/components/recruitment/KeyDatesTimeline';
import ApplicationWindowBar from '@/components/recruitment/ApplicationWindowBar';
import AgeOnCutoff from '@/components/recruitment/AgeOnCutoff';
import PriorityTracker from '@/components/recruitment/PriorityTracker';
import RelatedLastDates from '@/components/recruitment/RelatedLastDates';
import PageTrail from '@/components/recruitment/PageTrail';
import { siteConfig, MAINTAINER, MAINTAINER_URL } from '@/lib/config';
import { RECRUITMENTS, addDays, daysBetween, formatDate } from '@/lib/recruitments';
import { CHECKLIST, COMPLAINT_DETAILS, MISMATCHES, PREP, STEPS, TONE } from './content';

const ID = 'exim-bank-mt-manager-2026';
const R = RECRUITMENTS.find((x) => x.id === ID)!;
const PATH = R.pageUrl!;
const LAST = formatDate(R.end);
const START = formatDate(R.start);
const PRINT = formatDate(R.printEnd!);
const CHECKED = formatDate(R.checkedOn);
const CHECK_TIME = '9:40 PM IST';
const H1 = 'Exim Bank MT and Manager Last Date 2026';
const END_LONG = new Date(`${R.end}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', timeZone: 'UTC' });
const TITLE = `${H1}: What Must Be Complete by ${END_LONG}`;
const ADDENDUM = 'https://www.eximbankindia.in/sites/default/files/2026-11/Addendum%20-%20Final_0.pdf';
const AGE_CUTOFF = '2026-11-01';

// Last Management Trainee cycle, HRM/MT/2025-26/05, as published on the Exim careers page.
const PAST_AD = 'https://www.eximbankindia.in/assets/2026-02/Direct%20Recruitment%20Drive%20for%20Management%20Trainees%202025-26_0.pdf';
const PAST_SHORTLIST = 'https://www.eximbankindia.in/sites/default/files/2026-06/Merit%20List%20MT%20%28English%29.pdf';
const PAST_RESULT = 'https://www.eximbankindia.in/sites/default/files/2026-07/Result%20MT%20%28Banking%20Operations%29.pdf';

const WEEKDAY = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const weekday = (iso: string) => WEEKDAY[new Date(`${iso}T00:00:00Z`).getUTCDay()];
const short = (iso: string) => formatDate(iso).replace(/ \d{4}$/, '');

// Computed so the text stays right if Exim moves a date.
const OPEN_DAYS = daysBetween(R.start, R.end) + 1;
const OPEN_WEEKENDS = Array.from({ length: OPEN_DAYS }, (_, i) => addDays(R.start, i)).filter((d) =>
  ['Saturday', 'Sunday'].includes(weekday(d)),
).length;
const PRINT_ONLY_DAYS = daysBetween(R.end, R.printEnd!);
const END_DAY = weekday(R.end);
const OBC_FROM = formatDate(addDays(R.end, -364));
const DESCRIPTION = `Exim Bank Management Trainee and Manager 2026: registration, fee and edits all end ${END_DAY} ${LAST}; printing until ${PRINT}. When Exim counts an application as made, what to do when payment fails, and how to check for a date change.`;

const AGE_POSTS = [
  {
    name: 'Management Trainee',
    min: 21,
    max: { UR: 28, EWS: 28, OBC: 31, SC: 33, ST: 33, 'PwBD-UR': 38, 'PwBD-OBC': 41, 'PwBD-SC/ST': 43 },
  },
  {
    name: 'Manager (MM-II)',
    min: 24,
    max: { UR: 30, EWS: 30, OBC: 33, SC: 35, ST: 35, 'PwBD-UR': 40, 'PwBD-OBC': 43, 'PwBD-SC/ST': 45 },
  },
];
const [MT, MGR] = AGE_POSTS;
// Which post a General (UR) candidate's age on 1 Nov 2026 leaves open, from the two bands above.
const AGE_BANDS = [
  { ages: `Under ${MT.min}`, open: 'Neither post' },
  { ages: `${MT.min}–${MGR.min - 1}`, open: 'Management Trainee only' },
  { ages: `${MGR.min}–${MT.max.UR}`, open: 'Either; pick one' },
  { ages: `${MT.max.UR + 1}–${MGR.max.UR}`, open: 'Manager only' },
  { ages: `${MGR.max.UR + 1} and above`, open: 'Neither post' },
];

// Short answers shown under the last-date box; the box itself already covers closing time, printing and extensions.
const QUICK = [
  {
    q: 'When is the written test?',
    a: 'Tentatively December 2026. The exact date comes with the call letter.',
    href: '#known',
  },
  {
    q: `Age limit on ${formatDate(AGE_CUTOFF)}?`,
    a: `Management Trainee ${MT.min}–${MT.max.UR}, Manager ${MGR.min}–${MGR.max.UR} (General), with relaxations by category.`,
    href: '#choose-post',
  },
  {
    q: 'How much is the fee?',
    a: '₹600 for General and OBC; ₹100 for SC, ST, PwBD, EWS and women. Not refunded.',
    href: '#counted',
  },
  {
    q: 'Does 11/12/2026 mean 12 November?',
    a: 'No. Every Exim and IBPS date is day first: it is 11 December.',
    href: '#official-dates',
  },
];

const H2 = 'text-2xl font-black text-gray-900';

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: `${siteConfig.url}${PATH}` },
  openGraph: { title: TITLE, description: DESCRIPTION, type: 'website', url: `${siteConfig.url}${PATH}` },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
};

function Ref({ children }: { children: React.ReactNode }) {
  return <span className="text-xs text-gray-500">[{children}]</span>;
}

export default function EximBankLastDatePage() {
  const toolSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'Exim Bank MT and Manager 2026 Deadline Countdown and Checklist',
    url: `${siteConfig.url}${PATH}`,
    description: DESCRIPTION,
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Any',
    browserRequirements: 'Requires JavaScript',
    isAccessibleForFree: true,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
    inLanguage: 'en-IN',
    featureList: [
      `Countdown to ${LAST} in IST, with the ${short(R.printEnd!)} print deadline`,
      `Day-by-day view of the ${OPEN_DAYS}-day application window`,
      `Age check on ${formatDate(AGE_CUTOFF)} for Management Trainee and Manager, by category`,
      'Checklist grouped by do-by date, saved in your browser',
      'Annotated screenshot of the official IBPS dates table',
    ],
    screenshot: `${siteConfig.url}/images/how-to-check/exim-bank-mt-manager-application-dates.jpg`,
    author: { '@type': 'Person', name: MAINTAINER, url: `${siteConfig.url}${MAINTAINER_URL}` },
    publisher: { '@type': 'Organization', name: siteConfig.publisher.name, url: siteConfig.url },
    dateModified: R.checkedOn,
  };

  return (
    <article
      data-unique-scope={`recruitment:${ID}`}
      data-names="Exim Bank|Export-Import Bank of India|India Exim Bank|Exim|MT|Management Trainee|Management Trainees|Manager|Managers|IBPS"
      className="max-w-5xl mx-auto px-4 py-5"
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(toolSchema).replace(/</g, '\\u003c') }} />
      <Breadcrumb
        items={[
          { name: 'Last dates', url: '/' },
          { name: H1, url: PATH },
        ]}
      />

      <header className="mb-4">
        <p className="text-xs font-bold uppercase tracking-wide text-orange-700">
          Advt. {R.advtNo} · official pages re-read {CHECKED}, {CHECK_TIME}
        </p>
        <h1 className="text-[26px] sm:text-4xl font-black text-gray-900 leading-tight mt-1">{H1}</h1>
        <p className="text-sm text-gray-600 mt-2">
          <a href={R.noticeUrl} target="_blank" rel="noopener noreferrer" className="text-blue-700 underline">
            advertisement PDF
          </a>{' '}
          ·{' '}
          <a href={ADDENDUM} target="_blank" rel="noopener noreferrer" className="text-blue-700 underline">
            20 Nov addendum
          </a>{' '}
          ·{' '}
          <a href={R.applyUrl} target="_blank" rel="noopener noreferrer" className="text-blue-700 underline">
            application form
          </a>{' '}
          · by{' '}
          <Link href={MAINTAINER_URL} className="text-blue-700 underline">
            {MAINTAINER}
          </Link>
        </p>
      </header>

      <div className="rounded-2xl bg-gray-900 text-white p-4 sm:p-5 mb-5">
        <p className="text-xs font-bold uppercase tracking-wide text-orange-300">Last date for Exim Bank MT and Manager</p>
        <p className="text-2xl sm:text-3xl font-black mt-1">
          {END_DAY}, {LAST}
        </p>
        <ul className="mt-2 space-y-1 text-gray-100 text-base leading-relaxed">
          <li>Registration, fee payment and edits all end that day.</li>
          <li>Printing your submitted application continues until {PRINT}.</li>
          <li>Neither Exim nor IBPS gives a closing hour.</li>
          <li>
            No extension or date change as of {CHECKED}, {CHECK_TIME}.
          </li>
        </ul>
      </div>

      <dl className="mb-5 grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm" aria-label="Quick answers">
        {QUICK.map((x) => (
          <div key={x.q} className="rounded-xl border border-gray-200 bg-white p-3">
            <dt className="font-semibold text-gray-600">{x.q}</dt>
            <dd className="text-gray-900 mt-0.5">
              {x.a}{' '}
              <a href={x.href} className="text-blue-700 underline whitespace-nowrap">
                details
              </a>
            </dd>
          </div>
        ))}
      </dl>

      <LastDateCountdown recruitmentId={ID} label="Exim Bank MT and Manager" />

      <div className="max-w-3xl">
        {/* 1 */}
        <section id="official-dates" className="mt-10 scroll-mt-6" aria-labelledby="official-title">
          <h2 id="official-title" className={H2}>
            Official dates and where each is printed
          </h2>
          <p className="text-gray-700 mt-2">
            Exim’s advertisement gives only the opening day, one combined closing day and a month for the test. The editing and
            printing dates exist only on the IBPS form, which most summaries skip.
          </p>
          <div className="mt-4 rounded-2xl border border-gray-200 bg-white overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 text-left text-gray-600">
                <tr>
                  <th className="p-3 font-semibold">When</th>
                  <th className="p-3 font-semibold">What</th>
                  <th className="p-3 font-semibold">Source</th>
                </tr>
              </thead>
              <tbody>
                {[
                  [formatDate(AGE_CUTOFF), 'Your age is counted on this day', 'Advertisement p. 13'],
                  [START, 'Form and online payment open', 'Advertisement p. 1; IBPS table'],
                  [LAST, '“Last day for applying and payment of Examination fee”', 'Advertisement p. 1 and p. 21'],
                  [LAST, 'Closure for editing application details', 'IBPS table only'],
                  [PRINT, 'Last date for printing your application', 'IBPS table only'],
                  ['Dec 2026', 'Written test, marked tentative', 'Advertisement p. 1'],
                  ['None', 'Closing hour', 'Not stated anywhere'],
                ].map(([d, w, p]) => (
                  <tr key={w} className="border-t border-gray-100 align-top">
                    <td className="p-3 font-bold text-gray-900 whitespace-nowrap">{d}</td>
                    <td className="p-3 text-gray-700">{w}</td>
                    <td className="p-3 text-gray-600">{p}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-gray-700 mt-3">
            <strong>Three spellings, one date.</strong> The advertisement writes 11-12-2026, its How to Apply pages write
            11.12.2026 and the IBPS table writes 11/12/2026. All are day first: the eleventh of December, never 12 November.
          </p>
          <p className="text-sm text-gray-700 mt-2">
            <strong>A missing letter.</strong> The IBPS form calls the drive “HRM/ MT/ 2026-27/ 05”, without the M for Managers
            that the advertisement carries. Its page title names both posts, so it is the same recruitment.
          </p>
        </section>

        {/* 2 */}
        <section id="what-closes" className="mt-10 scroll-mt-6" aria-labelledby="closes-title">
          <h2 id="closes-title" className={H2}>
            What 11 December actually closes
          </h2>
          <p className="text-gray-700 mt-2">
            From {START} the form stays open for {OPEN_DAYS} days, the first and last included; {OPEN_WEEKENDS} of those are a
            Saturday or Sunday. Then the form goes print-only for another {PRINT_ONLY_DAYS} days.
          </p>
          <div className="mt-4">
            <ApplicationWindowBar recruitmentId={ID} />
          </div>
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
            <div className="rounded-xl border border-red-200 bg-red-50 p-4">
              <p className="font-bold text-red-900">Shuts on {short(R.end)}</p>
              <ul className="mt-2 space-y-2 text-red-900 list-disc pl-5">
                <li>
                  New registrations and the fee, together. The advertisement puts them in one row, so there is no extra day to
                  pay. <Ref>p. 1</Ref>
                </li>
                <li>
                  Edits, but only to forms still at the Saved stage. A form locked with COMPLETE REGISTRATION cannot be edited
                  even on day one. <Ref>How to Apply A.4</Ref>
                </li>
                <li>
                  The OBC certificate window: it must be valid on this date and issued within the year before it, so on or after{' '}
                  {OBC_FROM}. <Ref>p. 14</Ref>
                </li>
              </ul>
            </div>
            <div className="rounded-xl border border-green-200 bg-green-50 p-4">
              <p className="font-bold text-green-900">Not decided by {short(R.end)}</p>
              <ul className="mt-2 space-y-2 text-green-900 list-disc pl-5">
                <li>
                  Your age. It was fixed on {formatDate(AGE_CUTOFF)}, so applying early or late changes nothing.{' '}
                  <Ref>p. 13</Ref>
                </li>
                <li>
                  Your degree, if you are in the final year. Final exams by May 2027 are enough to sit the test; the degree is
                  needed by the joining date, no later than 30 June 2027. <Ref>p. 12</Ref>
                </li>
                <li>
                  Printing. That runs until {PRINT}, for applications already paid. <Ref>IBPS table</Ref>
                </li>
              </ul>
            </div>
          </div>
          <p className="text-gray-700 mt-4">
            <strong>{short(R.end)} is a {END_DAY}.</strong> Bank branches are open that day, which matters if a payment goes wrong.
            The next day, {short(addDays(R.end, 1))}, is the month’s second Saturday, a bank holiday, and by Monday{' '}
            {short(addDays(R.end, 3))} the form is shut. Any help you need from your bank has to come on the {END_DAY} or earlier.
          </p>
        </section>

        {/* 3 */}
        <section id="counted" className="mt-10 scroll-mt-6" aria-labelledby="counted-title">
          <h2 id="counted-title" className={H2}>
            Started is not completed: when Exim counts your application
          </h2>
          <p className="text-gray-700 mt-2">
            Exim’s form locks first, at COMPLETE REGISTRATION, and only then opens the Payment tab. That creates a stage where you can no longer fix anything and have still not
            applied.
          </p>
          <ol className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2">
            {STEPS.map((s, i) => (
              <li key={s.name} className="rounded-xl border border-gray-200 bg-white p-3 flex flex-col">
                <span className="text-xs font-bold text-gray-500">Step {i + 1}</span>
                <span className="text-lg font-black text-gray-900">{s.name}</span>
                <span className="text-sm text-gray-700 mt-1">{s.screen}</span>
                <span className={`mt-2 self-start rounded-full border px-2 py-0.5 text-xs font-bold ${TONE[s.tone]}`}>{s.status}</span>
                <span className="text-sm text-gray-600 mt-2">{s.note}</span>
                <span className="text-xs text-gray-500 mt-auto pt-2">{s.src}</span>
              </li>
            ))}
          </ol>
          <p className="text-sm text-gray-700 mt-3">
            Everyone pays something here. General and OBC candidates pay ₹600; SC, ST, PwBD, EWS and women candidates pay a
            ₹100 intimation charge. So every applicant, whatever the category, needs an e-Receipt before {short(R.end)} ends.
            Neither amount is refunded if you turn out to be ineligible. <Ref>Advertisement p. 15</Ref>
          </p>
        </section>

        {/* 4 */}
        <section id="before-form" className="mt-10 scroll-mt-6" aria-labelledby="before-title">
          <h2 id="before-title" className={H2}>
            Before you open the form
          </h2>
          <p className="text-gray-700 mt-2">
            The application is not registered until the photo, signature, thumb impression and declaration are uploaded, and
            the Preview tab is your last look before the lock. Having these ready turns a two-sitting job into one.
          </p>
          <dl className="mt-4 divide-y divide-gray-100 rounded-2xl border border-gray-200 bg-white">
            {PREP.map((p) => (
              <div key={p.t} className="p-3 sm:grid sm:grid-cols-[11rem_1fr] sm:gap-3">
                <dt className="font-bold text-gray-900">{p.t}</dt>
                <dd className="text-sm text-gray-700 mt-1 sm:mt-0">{p.d}</dd>
              </div>
            ))}
          </dl>
          <p className="text-xs text-gray-500 mt-2">
            Sizes from Annexure III of the advertisement and the photo guidelines on the IBPS page; where the two give a size,
            they agree.
          </p>
        </section>

        {/* 5 */}
        <section id="payment-problems" className="mt-10 scroll-mt-6" aria-labelledby="payment-title">
          <h2 id="payment-title" className={H2}>
            When payment and confirmation disagree
          </h2>
          <p className="text-gray-700 mt-2">
            The e-Receipt is the one signal Exim treats as success. A bank SMS, a registration email or a filled form is not.
            When those disagree with each other, this is what the official documents say to do.
          </p>
          <div className="mt-4 space-y-2">
            {MISMATCHES.map((m) => (
              <details key={m.s} className="rounded-xl border border-gray-200 bg-white px-4">
                <summary className="cursor-pointer py-3 font-semibold text-gray-900 min-h-[44px]">{m.s}</summary>
                <p className="pb-4 text-gray-700">
                  {m.r} <Ref>{m.src}</Ref>
                </p>
              </details>
            ))}
          </div>
          <h3 className="text-lg font-black text-gray-900 mt-6">Keep these records</h3>
          <p className="text-gray-700 mt-1">
            Provisional registration number and password; the e-Receipt; the application print with fee details; your bank’s
            transaction reference; and screenshots of any error. Without the number and password you cannot re-print or
            download the call letter. <Ref>FAQ 2</Ref>
          </p>
          <h3 className="text-lg font-black text-gray-900 mt-6">Who to contact</h3>
          <p className="text-gray-700 mt-1">
            Technical problems go to IBPS, which runs the form, through “Candidate Grievance Lodging and Redressal Mechanism” on{' '}
            <a href="https://www.ibps.in" target="_blank" rel="noopener noreferrer" className="text-blue-700 underline">
              ibps.in
            </a>
            . IBPS asks you to try once more from another computer and browser first, and to include:
          </p>
          <ul className="mt-2 space-y-1 text-gray-700 list-disc pl-5">
            {COMPLAINT_DETAILS.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
          <p className="text-sm text-gray-600 mt-2">
            A failed debit is between you and your bank. Exim’s advertisement gives no phone line for form problems, and says it
            will not answer correspondence from ineligible candidates. <Ref>FAQ 10; advertisement p. 15</Ref>
          </p>
        </section>

        {/* 6 */}
        <section id="choose-post" className="mt-10 scroll-mt-6" aria-labelledby="choose-title">
          <h2 id="choose-title" className={H2}>
            One deadline, two posts: choose once
          </h2>
          <p className="text-gray-700 mt-2">
            The advertisement allows one post per person. Register for both and Exim keeps only your latest completed
            registration, the one with the higher number; the fee on the other is forfeited. <Ref>p. 1(e)</Ref> Decide before
            you lock the form, not after.
          </p>
          <div className="mt-4 rounded-2xl border border-gray-200 bg-white overflow-hidden">
            <table className="w-full text-sm">
              <caption className="text-left p-3 text-gray-600 bg-gray-50">
                General (UR) age on {formatDate(AGE_CUTOFF)}, before any relaxation
              </caption>
              <tbody>
                {AGE_BANDS.map((b) => (
                  <tr key={b.ages} className="border-t border-gray-100">
                    <td className="p-3 font-bold text-gray-900 whitespace-nowrap">{b.ages}</td>
                    <td className="p-3 text-gray-700">{b.open}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-gray-700 mt-3">
            Age is only the first filter. Manager posts also need years of experience in the area, and each area has its own
            qualification row in the advertisement (pp. 3–12). The 20 November addendum merged the Banking Operations trainee
            areas (Credit and Loans, Treasury and Accounts, Internal Audit, Risk Management) into one 60-post position with a
            common test, so that is one choice on the form, not four.
          </p>
          <h3 className="text-lg font-black text-gray-900 mt-6 mb-2">Check your exact age for both posts</h3>
          <AgeOnCutoff
            cutoff={AGE_CUTOFF}
            posts={AGE_POSTS}
            categories={['UR', 'EWS', 'OBC', 'SC', 'ST', 'PwBD-UR', 'PwBD-OBC', 'PwBD-SC/ST']}
            pageRef="advertisement, page 13"
          />
        </section>

        {/* 7 */}
        <section id="known" className="mt-10 scroll-mt-6" aria-labelledby="known-title">
          <h2 id="known-title" className={H2}>
            Confirmed, tentative and not yet known
          </h2>
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-2 text-sm">
            <div className="rounded-xl border border-green-200 bg-green-50 p-4">
              <p className="font-bold text-green-900">Confirmed</p>
              <ul className="mt-2 space-y-1 list-disc pl-5 text-green-900">
                <li>Open {short(R.start)}</li>
                <li>Apply, pay and edit by {short(R.end)}</li>
                <li>Print by {short(R.printEnd!)}</li>
                <li>Age counted on {short(AGE_CUTOFF)}</li>
                <li>One post per person</li>
              </ul>
            </div>
            <div className="rounded-xl border border-amber-200 bg-amber-50 p-4">
              <p className="font-bold text-amber-900">Tentative</p>
              <ul className="mt-2 space-y-1 list-disc pl-5 text-amber-900">
                <li>Written test in December 2026; the exact date comes with the call letter</li>
                <li>Test centres, which Exim may change if a city gets too few candidates</li>
              </ul>
            </div>
            <div className="rounded-xl border border-gray-200 bg-white p-4">
              <p className="font-bold text-gray-900">Not announced</p>
              <ul className="mt-2 space-y-1 list-disc pl-5 text-gray-700">
                <li>A closing hour on {short(R.end)}</li>
                <li>Call letter release date</li>
                <li>Test day and shift</li>
                <li>Interview and result dates</li>
              </ul>
            </div>
          </div>
          <p className="text-sm text-gray-600 mt-3">
            This page will not guess the blanks. When Exim publishes one, it goes into the log in the next section with the
            time it was seen.
          </p>
        </section>

        {/* 8 */}
        <section id="date-change" className="mt-10 scroll-mt-6" aria-labelledby="change-title">
          <h2 id="change-title" className={H2}>
            Has the Exim Bank last date changed? How to check
          </h2>
          <p className="mt-2 rounded-xl border border-green-200 bg-green-50 p-3 text-green-900">
            <strong>Not changed.</strong> At {CHECK_TIME} on {CHECKED} the IBPS table still read 11/12/2026 for registration and
            editing and 26/12/2026 for printing. The only notice under this advertisement on the Exim careers page is the
            20 November addendum, which changes a post, not a date.
          </p>

          <h3 className="text-lg font-black text-gray-900 mt-6">How Exim announces a change</h3>
          <p className="text-gray-700 mt-1">
            Exim posts changes on its careers page as a PDF headed “Addendum to Advertisement No.” or “Corrigendum”. This
            drive’s own addendum came that way, signed by the General Manager (HRM), and so did addenda this year for other
            drives such as HRM/MT/2026-27/01. A new date would show in two places: such a PDF and the IBPS table.
          </p>
          <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
            <div className="rounded-xl border border-green-200 bg-green-50 p-4">
              <p className="font-bold text-green-900">Trust it when</p>
              <ul className="mt-2 space-y-1 list-disc pl-5 text-green-900">
                <li>the PDF sits on eximbankindia.in/careers and names {R.advtNo}</li>
                <li>the IBPS table at ibpsreg.ibps.in/iebmtmnov26 shows the same new date</li>
              </ul>
            </div>
            <div className="rounded-xl border border-red-200 bg-red-50 p-4">
              <p className="font-bold text-red-900">Doubt it when</p>
              <ul className="mt-2 space-y-1 list-disc pl-5 text-red-900">
                <li>it arrives as a forward, video or poster with no Exim link</li>
                <li>it quotes another Exim advertisement number, of which there are several this year</li>
                <li>it says “likely” or “expected”</li>
              </ul>
            </div>
          </div>

          <h3 className="text-lg font-black text-gray-900 mt-6">Read the IBPS table yourself</h3>
          <p className="text-sm text-gray-700 mt-1">
            The careers page links to the form at{' '}
            <a href={R.applyUrl} target="_blank" rel="noopener noreferrer" className="text-blue-700 underline">
              ibpsreg.ibps.in/iebmtmnov26
            </a>
            . Its “Important Events” box, as captured {CHECKED}:
          </p>
          <figure className="mt-3">
            <div className="overflow-x-auto rounded-xl border border-gray-200 max-w-2xl">
              <a href="/images/how-to-check/exim-bank-mt-manager-application-dates.jpg" target="_blank" rel="noopener noreferrer" className="block">
                <Image
                  src="/images/how-to-check/exim-bank-mt-manager-application-dates.jpg"
                  width={715}
                  height={407}
                  loading="lazy"
                  alt="Official Exim Bank application page for Management Trainees and Managers, with the title and the rows for closure of registration 11/12/2026, closure for editing 11/12/2026, last date for printing 26/12/2026 and online fee payment 27/11/2026 to 11/12/2026 highlighted"
                  className="w-full h-auto min-w-[560px] sm:min-w-0"
                />
              </a>
            </div>
            <figcaption className="mt-1 text-xs text-gray-500">
              <span data-shared="hint" className="sm:hidden">
                Swipe sideways or tap to open full size.{' '}
              </span>
              1: title, without the “M” · 2: registration ends 11/12/2026 · 3: editing ends the same day · 4: printing to
              26/12/2026 · 5: payment from 27/11/2026.
            </figcaption>
          </figure>

          <h3 className="text-lg font-black text-gray-900 mt-6">Every check of this page’s dates</h3>
          <ul className="mt-2 space-y-2 text-sm">
            {[...R.changes].reverse().map((c) => (
              <li key={c.text} className="rounded-lg border border-gray-200 bg-white p-3">
                <span className="font-semibold text-gray-900">{formatDate(c.date)}:</span>{' '}
                <span className="text-gray-700">{c.text}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* 9 */}
        <section id="after" className="mt-10 scroll-mt-6" aria-labelledby="after-title">
          <h2 id="after-title" className={H2}>
            After 11 December
          </h2>
          <p className="text-gray-700 mt-2">
            The form stops taking applications, payments and edits. Until {PRINT} you can still log in to re-print. Then the
            wait is for the written test call letter, which you download yourself from Exim’s website; an email or SMS alert
            may also come, so check junk folders. <Ref>Important Points 6 and 8</Ref>
          </p>
          <div className="mt-4">
            <KeyDatesTimeline recruitmentId={ID} />
          </div>
          <h3 className="text-lg font-black text-gray-900 mt-6">What happened last time</h3>
          <p className="text-gray-700 mt-1">
            Exim’s previous Management Trainee drive,{' '}
            <a href={PAST_AD} target="_blank" rel="noopener noreferrer" className="text-blue-700 underline">
              HRM/MT/2025-26/05
            </a>
            , closed on 15 Feb 2026 with its test also marked tentative for the closing month. Its{' '}
            <a href={PAST_SHORTLIST} target="_blank" rel="noopener noreferrer" className="text-blue-700 underline">
              interview shortlist
            </a>{' '}
            is dated 11 June 2026 and asked those named to email self-attested certificates by 15 June: four days. The{' '}
            <a href={PAST_RESULT} target="_blank" rel="noopener noreferrer" className="text-blue-700 underline">
              selection list
            </a>{' '}
            is dated 20 July 2026.
          </p>
          <p className="text-sm text-gray-600 mt-2">
            That is one earlier drive, not a forecast for this one. The practical point holds either way: keep your PDFs, your
            registration number and an inbox you read, because a shortlist can give you days, not weeks.
          </p>
        </section>

        {/* 10 */}
        <section id="checklist" className="mt-10 scroll-mt-6" aria-labelledby="checklist-title">
          <h2 id="checklist-title" className={H2}>
            Exim Bank deadline checklist, by do-by date
          </h2>
          <p className="text-gray-700 mt-2 mb-4">
            Ticks are saved in this browser only. The dates leave {END_DAY} {short(R.end)} free for problems, since the bank
            holiday after it gives no second chance.
          </p>
          <PriorityTracker groups={CHECKLIST} storageKey="exim-mt-manager-2026-checklist" />
        </section>

        <RelatedLastDates excludeId={ID} />

        <PageTrail
          organisation="Export-Import Bank of India"
          formHost="IBPS"
          sources={[
            { label: `Exim Bank advertisement ${R.advtNo} (PDF)`, href: R.noticeUrl },
            { label: 'Addendum dated 20 Nov 2026 (PDF)', href: ADDENDUM },
            { label: 'Exim Bank careers page', href: R.sourcePage },
            {
              label: 'Official application page (IBPS-hosted), with its FAQ, photo guidelines and Important Points documents',
              href: R.applyUrl!,
            },
            { label: 'Previous drive HRM/MT/2025-26/05: advertisement, shortlist and selection list (PDFs)', href: PAST_AD },
          ]}
          updates={[
            { date: '2026-12-02', text: 'Page published.' },
            { date: '2026-12-03', text: 'Added the bond, joining deadline and exam-city details from the advertisement.' },
            {
              date: '2026-12-03',
              text: 'Rebuilt around what must be complete by 11 December. Pay, bond, exam-city and qualification summaries removed to keep the page on the deadline; age check kept for choosing a post.',
            },
            { date: '2026-12-03', text: 'Added four quick answers under the last-date box: test month, age limits, fee and how to read 11/12/2026.' },
          ]}
        />
      </div>
    </article>
  );
}
