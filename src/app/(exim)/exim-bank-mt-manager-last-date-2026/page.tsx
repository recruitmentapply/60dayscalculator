// Page-specific by design: every section below exists because of something in Exim Bank advertisement
// HRM/MT/M/2026-27/05, its addendum or the official form. Shared tools are components; shared explanations
// live on /how-we-check-dates/. See "Page-worthiness checklist" in README.md before copying anything.
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import LastDateCountdown from '@/components/recruitment/LastDateCountdown';
import KeyDatesTimeline from '@/components/recruitment/KeyDatesTimeline';
import AtAGlance from '@/components/recruitment/AtAGlance';
import AgeOnCutoff from '@/components/recruitment/AgeOnCutoff';
import RelatedLastDates from '@/components/recruitment/RelatedLastDates';
import PageTrail from '@/components/recruitment/PageTrail';
import { siteConfig, MAINTAINER, MAINTAINER_URL } from '@/lib/config';
import { RECRUITMENTS, formatDate } from '@/lib/recruitments';

const ID = 'exim-bank-mt-manager-2026';
const R = RECRUITMENTS.find((x) => x.id === ID)!;
const PATH = R.pageUrl!;
const TITLE = 'Exim Bank MT and Manager Last Date 2026, Age Limits and the ₹3 Lakh Bond';
const LAST = formatDate(R.end);
const START = formatDate(R.start);
const CHECKED = formatDate(R.checkedOn);
const PRINT = formatDate(R.printEnd!);
const DESCRIPTION = `Exim Bank Management Trainee and Manager last date is ${LAST}, with the written test tentatively the same month. Countdown, age check for both posts, the ₹3 lakh bond and the 20 Nov addendum.`;
const ADDENDUM = 'https://www.eximbankindia.in/sites/default/files/2026-11/Addendum%20-%20Final_0.pdf';

// From advertisement HRM/MT/M/2026-27/05; page numbers as printed.
const GLANCE = [
  { label: 'Posts', value: '90 Management Trainees and 30 Managers (Scale MM-II) in the vacancy table', ref: 'p. 2' },
  { label: 'Age', value: 'Management Trainee 21–28, Manager 24–30, on 1 Nov 2026', ref: 'p. 13' },
  {
    label: 'Qualification',
    value: 'The advertisement sets it separately for 13 trainee areas and 12 manager areas, from Credit and Treasury to Cyber Security, Legal and ESG. Almost all need 60% marks plus a named degree or qualification; manager areas add experience',
    ref: 'pp. 3–12',
  },
  { label: 'Pay', value: '₹65,000 a month for the training year; the bank puts starting CTC at about ₹25 lakh (Deputy Manager) and ₹30 lakh (Manager)', ref: 'p. 14' },
  { label: 'Fee', value: '₹600 for General and OBC; ₹100 intimation charge for SC, ST, PwBD, EWS and women. Lost if you turn out ineligible', ref: 'p. 15' },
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

const KNOW = [
  {
    t: 'The test may come within days of closing',
    d: `Registration ends ${LAST} and the written test is “tentatively December 2026”. Keep an eye on email and SMS from the day you submit.`,
    ref: 'p. 1',
  },
  {
    t: 'One post per person',
    d: 'Register for MT and Manager both and only the later, higher-numbered application survives. The other fee is forfeited.',
    ref: 'p. 1',
  },
  {
    t: 'The 20 November addendum merged the Banking Operations trainee areas',
    d: 'Credit/Loans/Advances, Treasury & Accounts, Internal Audit and Risk Management now share one 60-post Management Trainee position and one common exam.',
    ref: 'addendum',
  },
  {
    t: 'Final-year students are allowed in',
    d: 'If your final exams finish by May 2027 you can sit the test, but you must prove the degree by joining, and joining is no later than 30 June 2027.',
    ref: 'p. 12',
  },
  {
    t: 'Joining means signing a ₹3 lakh bond',
    d: 'Management Trainees bond for the training year plus five years as Deputy Manager. Managers also bond for ₹3 lakh; the notice says “minimum period of 3” without a unit.',
    ref: 'p. 16',
  },
  {
    t: 'Five exam cities, two interview cities',
    d: 'Chennai, Guwahati, Kolkata, Mumbai or New Delhi for the test; interviews in Mumbai and/or New Delhi. Centres can change if too few candidates pick one.',
    ref: 'p. 1',
  },
  {
    t: 'The form drops the “M” from the advertisement number',
    d: 'The IBPS page says HRM/ MT/ 2026-27/ 05. It is the same drive; its title names both posts.',
    ref: 'application page',
  },
];

const FAQS = [
  {
    q: 'What is the Exim Bank MT and Manager last date 2026?',
    a: `${LAST}. The window opened ${START}; no closing hour is printed anywhere.`,
  },
  {
    q: 'Has the Exim Bank last date been extended?',
    a: `No, as of ${CHECKED}. The only later notice on the careers page is the 20 November addendum, and it changes posts, not dates.`,
  },
  {
    q: 'I am in the final year of my MBA. Can I apply?',
    a: 'Yes, as long as your final exams are over by May 2027. The joining offer depends on producing the degree by the joining date.',
  },
  {
    q: 'When do I get the Exim Bank call letter?',
    a: 'The advertisement gives only “December 2026” for the test. The exact date comes in the call letter and on the Exim Bank careers page.',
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
      'Countdown to 11 Dec 2026 in IST, with the 26 Dec print deadline',
      'Age check on 1 Nov 2026 for Management Trainee and Manager, by category',
      'Annotated screenshot of the official IBPS dates table',
      'Google Calendar reminders',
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
    <article
      data-unique-scope={`recruitment:${ID}`}
      data-names="Exim Bank|Export-Import Bank of India|India Exim Bank|MT|Management Trainee|Management Trainees|Manager|Managers|IBPS"
      className="max-w-5xl mx-auto px-4 py-5"
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(toolSchema).replace(/</g, '\\u003c') }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema).replace(/</g, '\\u003c') }} />
      <Breadcrumb
        items={[
          { name: 'Last dates', url: '/' },
          { name: 'Exim Bank MT and Manager last date 2026', url: PATH },
        ]}
      />

      <header className="mb-4">
        <p className="text-xs font-bold uppercase tracking-wide text-orange-700">Export-Import Bank of India · re-checked {CHECKED}</p>
        <h1 className="text-[22px] sm:text-3xl font-black text-gray-900 leading-tight mt-1">{TITLE}</h1>
        <p className="text-sm text-gray-600 mt-2">
          Advt. {R.advtNo} ·{' '}
          <a href={R.noticeUrl} target="_blank" rel="noopener noreferrer" className="text-blue-700 underline">
            advertisement PDF
          </a>{' '}
          ·{' '}
          <a href={ADDENDUM} target="_blank" rel="noopener noreferrer" className="text-blue-700 underline">
            addendum
          </a>{' '}
          · by{' '}
          <Link href={MAINTAINER_URL} className="text-blue-700 underline">
            {MAINTAINER}
          </Link>
        </p>
      </header>

      <div className="rounded-2xl bg-gray-900 text-white p-4 sm:p-5 mb-5">
        <p className="text-base sm:text-lg leading-relaxed">
          <strong className="text-orange-300">{LAST}</strong> closes registration, fee and edits in one go. Unlike most bank
          drives, the written test is pencilled in for the same month, so submit early and print by {PRINT}.
        </p>
      </div>

      <LastDateCountdown recruitmentId={ID} label="Exim Bank MT and Manager" />

      <div className="max-w-3xl">
        <section id="know" className="mt-10 scroll-mt-6" aria-labelledby="know-title">
          <h2 id="know-title" className="text-2xl font-black text-gray-900">
            Seven things to know before you register
          </h2>
          <p className="text-gray-600 mt-1">From the 26-page advertisement, its one-page addendum and the IBPS form.</p>
          <ol className="mt-4 space-y-2">
            {KNOW.map((m, i) => (
              <li key={m.t} className="flex gap-3 rounded-xl border border-gray-200 bg-white p-4">
                <span className="w-7 h-7 shrink-0 rounded-full bg-blue-900 text-white font-black flex items-center justify-center text-sm">
                  {i + 1}
                </span>
                <span>
                  <span className="block font-bold text-gray-900">{m.t}</span>
                  <span className="text-gray-700">{m.d}</span>{' '}
                  <span className="text-xs text-gray-500">({m.ref})</span>
                </span>
              </li>
            ))}
          </ol>
        </section>

        <section id="at-a-glance" className="mt-10 scroll-mt-6" aria-labelledby="glance-title">
          <h2 id="glance-title" className="text-2xl font-black text-gray-900">
            120 posts, ₹600 fee, two age bands
          </h2>
          <div className="mt-4">
            <AtAGlance
              rows={GLANCE}
              source={
                <>
                  From the{' '}
                  <a href={R.noticeUrl} target="_blank" rel="noopener noreferrer" className="underline">
                    advertisement
                  </a>
                  , read {CHECKED}.
                </>
              }
            />
          </div>
          <h3 id="age-check" className="text-lg font-black text-gray-900 mt-6 mb-2 scroll-mt-6">
            Trainee 21–28 or Manager 24–30: your age on 1 November 2026
          </h3>
          <AgeOnCutoff
            cutoff="2026-11-01"
            posts={AGE_POSTS}
            categories={['UR', 'EWS', 'OBC', 'SC', 'ST', 'PwBD-UR', 'PwBD-OBC', 'PwBD-SC/ST']}
            pageRef="advertisement, page 13"
          />
        </section>

        <section id="key-dates" className="mt-10 scroll-mt-6" aria-labelledby="dates-title">
          <h2 id="dates-title" className="text-2xl font-black text-gray-900">
            Everything stops on 11 December except printing
          </h2>
          <div className="mt-4">
            <KeyDatesTimeline recruitmentId={ID} />
          </div>
        </section>

        <section className="mt-10" aria-labelledby="howto-title">
          <h2 id="howto-title" className="text-2xl font-black text-gray-900">
            Where the official form shows 11/12/2026
          </h2>
          <p className="text-gray-600 mt-1">
            The careers page at eximbankindia.in/careers links to{' '}
            <a href={R.applyUrl} target="_blank" rel="noopener noreferrer" className="text-blue-700 underline">
              ibpsreg.ibps.in/iebmtmnov26
            </a>
            . Its “Important Events” table, captured {CHECKED}:
          </p>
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
              <span data-shared="hint" className="sm:hidden">Swipe sideways or tap to open full size. </span>
              1: title without the “M” · 2: registration closes 11/12/2026 · 3: edits close the same day · 4: print until
              26/12/2026 · 5: fee window from 27/11/2026.
            </figcaption>
          </figure>
        </section>

        <section className="mt-10" aria-labelledby="faq-title">
          <h2 id="faq-title" className="text-2xl font-black text-gray-900 mb-3">
            Before you pay the Exim Bank fee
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

        <RelatedLastDates excludeId={ID} />

        <PageTrail
          organisation="Export-Import Bank of India"
          formHost="IBPS"
          sources={[
            { label: `Exim Bank advertisement ${R.advtNo} (PDF)`, href: R.noticeUrl },
            { label: 'Addendum, 20 Nov 2026 (PDF)', href: ADDENDUM },
            { label: 'Exim Bank careers page', href: R.sourcePage },
            { label: 'Official application page (IBPS-hosted)', href: R.applyUrl! },
          ]}
          updates={[
            ...R.changes,
            { date: '2026-12-03', text: 'Page published.' },
            { date: '2026-12-03', text: 'Added the bond, joining deadline and exam-city details from the advertisement.' },
          ]}
        />
      </div>
    </article>
  );
}
