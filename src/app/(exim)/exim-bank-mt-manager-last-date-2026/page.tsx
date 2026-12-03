import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import LastDateCountdown from '@/components/recruitment/LastDateCountdown';
import KeyDatesTimeline from '@/components/recruitment/KeyDatesTimeline';
import AtAGlance from '@/components/recruitment/AtAGlance';
import AgeOnCutoff from '@/components/recruitment/AgeOnCutoff';
import { siteConfig, MAINTAINER, MAINTAINER_URL, CONTACT_EMAIL, REPORT_URL } from '@/lib/config';
import { RECRUITMENTS, SITE_CHECKED_AT, formatDate, formatTime } from '@/lib/recruitments';

const ID = 'exim-bank-mt-manager-2026';
const R = RECRUITMENTS.find((x) => x.id === ID)!;
const PATH = R.pageUrl!;
const NAME = 'Exim Bank MT and Manager';
const TITLE = 'Exim Bank MT and Manager Last Date 2026: Days Left to Apply';
const LAST = formatDate(R.end);
const START = formatDate(R.start);
const CHECKED = formatDate(R.checkedOn);
const DESCRIPTION = `Exim Bank Management Trainee and Manager 2026 last date is ${LAST}. Live days-left countdown, fee and print deadlines, age check as on 1 Nov 2026, and where to confirm each date.`;
const ADDENDUM = 'https://www.eximbankindia.in/sites/default/files/2026-11/Addendum%20-%20Final_0.pdf';
const CUTOFF = '2026-11-01';

// Every value is from advertisement HRM/MT/M/2026-27/05; page numbers are as printed on each page.
const GLANCE = [
  {
    label: 'Posts',
    value: '120 in the vacancy table: 90 Management Trainees and 30 Managers (Scale MM-II). The 20 Nov 2026 addendum changes the Management Trainee (Banking Operations) area to 60 posts, so read it too.',
    ref: 'p. 2; addendum',
  },
  { label: 'Age', value: 'Management Trainee 21 to 28 years, Manager 24 to 30 years, as on 1 Nov 2026, with relaxation by category', ref: 'p. 13' },
  {
    label: 'Qualification',
    value: 'Differs by area. Most posts ask for at least 60% in graduation plus a relevant postgraduate or professional qualification. Manager posts also need post-qualification experience in the area.',
    ref: 'pp. 3–12',
  },
  { label: 'Final-year students', value: 'Can sit the written test if they finish their qualifying exams by May 2027', ref: 'p. 12' },
  { label: 'Pay', value: 'Management Trainees get ₹65,000 a month during one year of training, then join as Deputy Manager (JM-I)', ref: 'p. 14' },
  { label: 'Fee', value: '₹600 for General and OBC. ₹100 intimation charges only for SC, ST, PwBD, EWS and women. Not refundable', ref: 'p. 15' },
  { label: 'Selection', value: 'Written test (tentatively December 2026) in Chennai, Guwahati, Kolkata, Mumbai or New Delhi, then a personal interview', ref: 'pp. 1, 15' },
  { label: 'One post only', value: 'If you apply for more than one post, only the latest completed application is kept and the other fees are lost', ref: 'p. 1' },
];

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

const FAQS = [
  {
    q: 'What is the Exim Bank MT and Manager last date to apply in 2026?',
    a: `${LAST}. The form opened on ${START}, and registration and fee payment both close on ${LAST} under advertisement ${R.advtNo}.`,
  },
  {
    q: 'What time does the form close on 11 December?',
    a: 'Neither the advertisement nor the application page gives a closing time. This page counts to 11:59 PM IST, but do not leave it to the last evening.',
  },
  {
    q: 'Can I edit my application after submitting it?',
    a: `The official application page gives ${formatDate(R.editEnd!)} as the last date for editing application details, the same day registration closes.`,
  },
  {
    q: 'What is the last date to print the application?',
    a: `${formatDate(R.printEnd!)}, as listed on the official application page. Print it as soon as your payment goes through.`,
  },
  {
    q: 'Has the last date been extended?',
    a: `No, as of ${CHECKED}. The Exim Bank careers page lists only an addendum dated 20 Nov 2026, which changes the Management Trainee (Banking Operations) posts but not the dates.`,
  },
  {
    q: 'When is the written exam?',
    a: 'The advertisement says tentatively December 2026. The exact date comes in the call letter and on the Exim Bank careers page.',
  },
  {
    q: 'Can I apply for both Management Trainee and Manager?',
    a: 'No. The advertisement allows one post. If you register for more than one, only the latest completed application is kept and the fee for the others is lost.',
  },
];

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: `${siteConfig.url}${PATH}` },
  openGraph: { title: TITLE, description: DESCRIPTION, type: 'website', url: `${siteConfig.url}${PATH}` },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
};

export default function EximBankLastDatePage() {
  const checkedDay = SITE_CHECKED_AT.slice(0, 10);
  const others = RECRUITMENTS.filter((x) => x.id !== ID && x.end >= checkedDay).sort((a, b) => a.end.localeCompare(b.end));

  const toolSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'Exim Bank MT and Manager 2026 Last Date Countdown',
    url: `${siteConfig.url}${PATH}`,
    description: DESCRIPTION,
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Any',
    browserRequirements: 'Requires JavaScript',
    isAccessibleForFree: true,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
    inLanguage: 'en-IN',
    featureList: [
      'Live countdown to the last date in days, hours and minutes (IST)',
      'Every deadline with days remaining: apply, fee payment, editing, printing',
      '"Apply before the last date" planner',
      'Google Calendar reminders',
      'Age check as on the 1 Nov 2026 cut-off date, by post and category',
      'Key facts from the advertisement with page numbers',
      'Highlighted screenshot of the dates on the official application page',
    ],
    screenshot: `${siteConfig.url}/images/how-to-check/exim-bank-mt-manager-application-dates.jpg`,
    author: { '@type': 'Person', name: MAINTAINER, url: `${siteConfig.url}${MAINTAINER_URL}` },
    publisher: { '@type': 'Organization', name: siteConfig.publisher.name, url: siteConfig.url },
    dateModified: R.checkedOn,
  };
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-5">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(toolSchema).replace(/</g, '\\u003c') }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema).replace(/</g, '\\u003c') }} />
      <Breadcrumb
        items={[
          { name: 'Last dates', url: '/' },
          { name: `${NAME} last date 2026`, url: PATH },
        ]}
      />

      <header className="mb-4">
        <p className="text-xs font-bold uppercase tracking-wide text-orange-700">Free tool · last checked {CHECKED}</p>
        <h1 className="text-[22px] sm:text-3xl font-black text-gray-900 leading-tight mt-1">{TITLE}</h1>
        <p className="text-sm text-gray-600 mt-2">
          Export-Import Bank of India · Advt. {R.advtNo} · {R.vacancies} posts ·{' '}
          <a href={R.noticeUrl} target="_blank" rel="noopener noreferrer" className="text-blue-700 underline">
            official advertisement
          </a>{' '}
          ·{' '}
          <a href={R.sourcePage} target="_blank" rel="noopener noreferrer" className="text-blue-700 underline">
            Exim Bank careers page
          </a>
        </p>
        <p className="text-sm text-gray-600 mt-1">
          Checked by{' '}
          <Link href={MAINTAINER_URL} className="font-semibold text-blue-700 underline">
            {MAINTAINER}
          </Link>
        </p>
      </header>

      <div className="rounded-2xl bg-gray-900 text-white p-4 sm:p-5 mb-5">
        <p className="text-base sm:text-lg leading-relaxed">
          Exim Bank MT and Manager last date 2026: <strong className="text-orange-300">{LAST}</strong>. Registration, fee
          payment and editing all close that day, with no closing time given. Print your application by{' '}
          {formatDate(R.printEnd!)}.
        </p>
      </div>

      <LastDateCountdown recruitmentId={ID} label={NAME} />

      <section id="at-a-glance" className="mt-10 max-w-3xl scroll-mt-6" aria-labelledby="glance-title">
        <h2 id="glance-title" className="text-2xl font-black text-gray-900">
          Exim Bank MT and Manager 2026 at a glance
        </h2>
        <p className="text-gray-600 mt-1 mb-4">Check these before you pay. Each fact has the page of the advertisement it is printed on.</p>
        <AtAGlance
          rows={GLANCE}
          source={
            <>
              From the{' '}
              <a href={R.noticeUrl} target="_blank" rel="noopener noreferrer" className="underline">
                advertisement
              </a>{' '}
              and the{' '}
              <a href={ADDENDUM} target="_blank" rel="noopener noreferrer" className="underline">
                addendum of 20 Nov 2026
              </a>
              , read on {CHECKED}.
            </>
          }
        />
        <h3 id="age-check" className="text-lg font-black text-gray-900 mt-6 mb-2 scroll-mt-6">
          Check your age as on 1 November 2026
        </h3>
        <AgeOnCutoff
          cutoff={CUTOFF}
          posts={AGE_POSTS}
          categories={['UR', 'EWS', 'OBC', 'SC', 'ST', 'PwBD-UR', 'PwBD-OBC', 'PwBD-SC/ST']}
          pageRef="advertisement, page 13"
        />
      </section>

      <section id="key-dates" className="mt-10 max-w-3xl scroll-mt-6" aria-labelledby="dates-title">
        <h2 id="dates-title" className="text-2xl font-black text-gray-900">
          Important dates and days left
        </h2>
        <p className="text-gray-600 mt-1 mb-4">Every deadline in one place, counted in IST.</p>
        <KeyDatesTimeline recruitmentId={ID} />
      </section>

      <div className="max-w-3xl">
        <section className="mt-10" aria-labelledby="howto-title">
          <h2 id="howto-title" className="text-2xl font-black text-gray-900">
            How to check the Exim Bank last date yourself
          </h2>
          <ol className="mt-3 space-y-2 text-gray-700 list-decimal pl-5">
            <li>
              Open the{' '}
              <a href={R.sourcePage} target="_blank" rel="noopener noreferrer" className="text-blue-700 underline">
                Exim Bank careers page
              </a>{' '}
              and find “Advertisement No. HRM/MT/M/2026-27/05”. The addendum and the online application link sit next to it.
            </li>
            <li>
              The application link opens{' '}
              <a href={R.applyUrl} target="_blank" rel="noopener noreferrer" className="text-blue-700 underline">
                ibpsreg.ibps.in/iebmtmnov26
              </a>
              , the official form hosted by IBPS. Its “Important Events” table, below, has every deadline.
            </li>
          </ol>
          <figure className="mt-4">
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
              <span className="sm:hidden">Swipe sideways to see the whole screenshot, or tap it to open full size. </span>
              Highlighted rows on the official application page, {CHECKED}.
            </figcaption>
          </figure>
          <ol className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
            {[
              ['1', 'Page title', 'Names the drive and advertisement 2026-27/05'],
              ['2', 'Closure of registration', `${LAST}, the last date to apply`],
              ['3', 'Closure for editing', `${formatDate(R.editEnd!)}, no changes after this`],
              ['4', 'Last date for printing', `${formatDate(R.printEnd!)}`],
              ['5', 'Online fee payment', `${START} to ${formatDate(R.feeEnd!)}`],
            ].map(([n, t, d]) => (
              <li key={n} className="flex gap-3 rounded-xl border border-gray-200 bg-white p-3">
                <span className="w-7 h-7 shrink-0 rounded-full bg-orange-600 text-white font-black flex items-center justify-center">{n}</span>
                <span>
                  <span className="block font-bold text-gray-900">{t}</span>
                  <span className="text-gray-600">{d}</span>
                </span>
              </li>
            ))}
          </ol>
          <p className="mt-3 rounded-xl border border-amber-200 bg-amber-50 p-3 text-sm text-amber-900">
            <strong>Watch out:</strong> the application page writes the number as “HRM/ MT/ 2026-27/ 05”, without the “M”
            the advertisement uses. It is the same recruitment; the page title names both Management Trainees and Managers.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="text-2xl font-black text-gray-900 mb-3">Frequently asked questions</h2>
          <div className="space-y-2">
            {FAQS.map((f) => (
              <details key={f.q} className="rounded-xl border border-gray-200 bg-white px-4">
                <summary className="cursor-pointer py-3 font-semibold text-gray-900 min-h-[44px]">{f.q}</summary>
                <p className="pb-4 text-gray-600">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="mt-10" aria-labelledby="related-title">
          <h2 id="related-title" className="text-2xl font-black text-gray-900 mb-3">
            Other last dates closing soon
          </h2>
          <ul className="space-y-2">
            {others.map((o) => (
              <li key={o.id} className="rounded-xl border border-gray-200 bg-white p-3 text-gray-700">
                <a
                  href={o.pageUrl ?? o.noticeUrl}
                  className="text-blue-700 underline font-semibold"
                  {...(o.pageUrl ? {} : { target: '_blank', rel: 'noopener noreferrer' })}
                >
                  {o.orgShort} {o.post}
                  {o.pageUrl ? '' : ' (notice ↗)'}
                </a>
                <span className="block text-sm">
                  Last date {formatDate(o.end)}
                  {o.endTime ? `, ${formatTime(o.endTime)} IST` : ''}
                </span>
              </li>
            ))}
            <li className="p-3">
              <Link href="/" className="text-blue-700 underline font-semibold">
                All government job last dates, nearest first
              </Link>
            </li>
          </ul>
        </section>

        <footer className="mt-10 rounded-2xl border border-gray-200 bg-gray-50 p-5 text-sm text-gray-700">
          <p>
            Compiled and checked by{' '}
            <Link href={MAINTAINER_URL} className="text-blue-700 underline">
              {MAINTAINER}
            </Link>
            . Dates come from Exim Bank advertisement {R.advtNo}, its addendum, the Exim Bank careers page and the official
            application page it links to, last checked on {CHECKED}.
          </p>
          <p className="font-bold text-gray-900 mt-4 mb-1">Sources</p>
          <ul className="list-disc pl-5 space-y-1">
            <li>
              <a href={R.noticeUrl} target="_blank" rel="noopener noreferrer" className="text-blue-700 underline">
                Advertisement {R.advtNo} (PDF)
              </a>
            </li>
            <li>
              <a href={ADDENDUM} target="_blank" rel="noopener noreferrer" className="text-blue-700 underline">
                Addendum, 20 Nov 2026 (PDF)
              </a>
            </li>
            <li>
              <a href={R.sourcePage} target="_blank" rel="noopener noreferrer" className="text-blue-700 underline">
                Exim Bank careers page
              </a>
            </li>
            <li>
              <a href={R.applyUrl} target="_blank" rel="noopener noreferrer" className="text-blue-700 underline">
                Official application page (IBPS-hosted)
              </a>
            </li>
          </ul>
          <p className="font-bold text-gray-900 mt-4 mb-1">Update log</p>
          <ul className="space-y-1">
            {[...R.changes, { date: '2026-12-03', text: 'Page published on this site.' }].map((u) => (
              <li key={u.text}>
                <span className="font-semibold">{formatDate(u.date)}:</span> {u.text}
              </li>
            ))}
          </ul>
          <p className="mt-4">
            Spotted a wrong date? Email{' '}
            <a href={`mailto:${CONTACT_EMAIL}`} className="text-blue-700 underline">
              {CONTACT_EMAIL}
            </a>{' '}
            or{' '}
            <a href={REPORT_URL} target="_blank" rel="noopener noreferrer" className="text-blue-700 underline">
              report it on GitHub
            </a>
            .
          </p>
          <p className="text-xs text-gray-500 mt-3">
            Independent tool, not run by or connected with Export-Import Bank of India or IBPS. The official advertisement
            and any notice on the Exim Bank careers page are the final word.
          </p>
        </footer>
      </div>
    </div>
  );
}
