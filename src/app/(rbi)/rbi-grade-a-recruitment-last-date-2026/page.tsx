// One question drives this page: what has to be true, held and paid by 6 PM on 24 December 2026 for an
// RBI Grade 'A' (General) CSG cadre application to stand, and what follows before the 18 January exam?
// Facts come from Advt. No. RBISB/DA/03/2026-27 (notice Id=5241, Appendix I and II) and the IBPS-hosted form.
// Shared tools are components; shared explanations live on /how-we-check-dates/.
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
import { RECRUITMENTS, addDays, daysBetween, formatDate, formatTime } from '@/lib/recruitments';
import { CERTS, CHECKLIST, EDITABLE, FAQ, LOCKED, ONE_SHOT, SEATS } from './content';

const ID = 'rbi-grade-a-general-2026';
const R = RECRUITMENTS.find((x) => x.id === ID)!;
const PATH = R.pageUrl!;
const LAST = formatDate(R.end);
const START = formatDate(R.start);
const PRINT = formatDate(R.printEnd!);
const CLOSE_AT = formatTime(R.endTime!);
const CHECKED = formatDate(R.checkedOn);
const CHECK_TIME = '3:15 PM IST';
const H1 = 'RBI Grade A Recruitment 2026: Last Date to Apply';
const TITLE = `RBI Grade A Last Date 2026: ${LAST.replace(/ \d{4}$/, '')} by ${CLOSE_AT}, Certificates and Edit Window`;
const ELIGIBILITY_ON = '2026-12-01';
const EXAM = '2027-01-18';
const NOTICE_PAGE = R.sourcePage;
const AP1 = 'https://rbidocs.rbi.org.in/rdocs/content/pdfs/DARODR04122026_AP1.pdf';
const AP2 = 'https://rbidocs.rbi.org.in/rdocs/content/pdfs/DARODR04122026_AP2.pdf';
const VACANCIES = 'https://opportunities.rbi.org.in/scripts/vacancies.aspx';
// Grade 'B' (DR) General PY 2025, for the comparison in section 8.
const GRADE_B_2025_PHASE2 = 'https://opportunities.rbi.org.in/scripts/bs_viewcontent.aspx?Id=4773';

const WEEKDAY = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const weekday = (iso: string) => WEEKDAY[new Date(`${iso}T00:00:00Z`).getUTCDay()];
const short = (iso: string) => formatDate(iso).replace(/ \d{4}$/, '');

// Computed so the text stays right if the Board moves a date.
const OPEN_DAYS = daysBetween(R.start, R.end) + 1;
const SAT_SUN = Array.from({ length: OPEN_DAYS }, (_, i) => addDays(R.start, i)).filter((d) =>
  ['Saturday', 'Sunday'].includes(weekday(d)),
).length;
const TO_EXAM = daysBetween(R.end, EXAM);
const TOTAL_SEATS = SEATS.reduce((a, s) => a + s.n, 0);
const PAPER2_MULT = 15;
const PI_MULT = 3;

const AGE_POSTS = [
  {
    name: 'Grade ‘A’ (General)',
    min: 21,
    // "Must not have attained 28" on 1 Dec 2026 = at most 27 completed years; relaxations from para 4(b).
    max: { UR: 27, EWS: 27, OBC: 30, SC: 32, ST: 32, 'PwBD-UR': 37, 'PwBD-OBC': 40, 'PwBD-SC/ST': 42 },
  },
];

const DESCRIPTION = `RBI Officers in Grade ‘A’ (General) CSG cadre PY 2026, ${TOTAL_SEATS} posts: apply and pay by ${CLOSE_AT} IST on ${weekday(R.end)} ${LAST}. Certificates due by the same time, a paid edit window after it, printing till ${PRINT}, and the one-day exam on 18 Jan 2027.`;

const H2 = 'text-2xl font-black text-gray-900';

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: `${siteConfig.url}${PATH}` },
  openGraph: { title: TITLE, description: DESCRIPTION, type: 'website', url: `${siteConfig.url}${PATH}` },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
};

function Para({ children }: { children: React.ReactNode }) {
  return <span className="text-xs text-gray-500 whitespace-nowrap">— {children}</span>;
}

export default function RbiGradeALastDatePage() {
  const toolSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'RBI Grade A 2026 Deadline Countdown, Age Check and Checklist',
    url: `${siteConfig.url}${PATH}`,
    description: DESCRIPTION,
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Any',
    browserRequirements: 'Requires JavaScript',
    isAccessibleForFree: true,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
    inLanguage: 'en-IN',
    featureList: [
      `Countdown to ${CLOSE_AT} IST on ${LAST}`,
      `Age check on ${formatDate(ELIGIBILITY_ON)} with category relaxations`,
      'Certificate deadlines by category',
      'Exam shortlisting numbers worked out from the vacancies',
      'Checklist grouped by do-by date, saved in your browser',
    ],
    screenshot: `${siteConfig.url}/images/how-to-check/rbi-grade-a-application-dates.jpg`,
    author: { '@type': 'Person', name: MAINTAINER, url: `${siteConfig.url}${MAINTAINER_URL}` },
    publisher: { '@type': 'Organization', name: siteConfig.publisher.name, url: siteConfig.url },
    dateModified: R.checkedOn,
  };

  return (
    <article
      data-unique-scope={`recruitment:${ID}`}
      data-names="RBI|Reserve Bank of India|Reserve Bank of India Services Board|RBISB|Grade ‘A’|Grade 'A'|Grade A|CSG|Combined Seniority Group|IBPS"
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
          Advt. No. {R.advtNo} · notice and form read {CHECKED}, {CHECK_TIME}
        </p>
        <h1 className="text-[26px] sm:text-4xl font-black text-gray-900 leading-tight mt-1">{H1}</h1>
        <p className="text-sm text-gray-600 mt-2">
          <a href={NOTICE_PAGE} target="_blank" rel="noopener noreferrer" className="text-blue-700 underline">
            RBI notice
          </a>{' '}
          ·{' '}
          <a href={R.noticeUrl} target="_blank" rel="noopener noreferrer" className="text-blue-700 underline">
            full PDF
          </a>{' '}
          ·{' '}
          <a href={R.applyUrl} target="_blank" rel="noopener noreferrer" className="text-blue-700 underline">
            online form
          </a>{' '}
          · by{' '}
          <Link href={MAINTAINER_URL} className="text-blue-700 underline">
            {MAINTAINER}
          </Link>
        </p>
      </header>

      <div className="rounded-2xl bg-gray-900 text-white p-4 sm:p-5 mb-5">
        <p className="text-xs font-bold uppercase tracking-wide text-orange-300">RBI Grade ‘A’ (General) 2026 closes</p>
        <p className="text-2xl sm:text-3xl font-black mt-1">
          {weekday(R.end)}, {LAST}, {CLOSE_AT} IST
        </p>
        <ul className="mt-2 space-y-1 text-gray-100 text-base leading-relaxed">
          <li>Registration and fee payment both stop at {CLOSE_AT}, not midnight.</li>
          <li>SC, ST, OBC, EWS and PwBD certificates must already be in your hands by then.</li>
          <li>
            A paid two-day edit window follows; printing runs to {PRINT}; the exam is on Monday {formatDate(EXAM)}.
          </li>
          <li>{TOTAL_SEATS} posts. No date change as of {CHECKED}, {CHECK_TIME}.</li>
        </ul>
      </div>

      <LastDateCountdown recruitmentId={ID} label="RBI Grade A" />

      <div className="max-w-3xl">
        {/* 1 */}
        <section id="dates" className="mt-10 scroll-mt-6" aria-labelledby="dates-title">
          <h2 id="dates-title" className={H2}>
            RBI Grade A 2026 dates, with where each one is written
          </h2>
          <p className="text-gray-700 mt-2">
            The notice and the IBPS form agree on the window. Two dates appear in only one of them, and one has no date yet.
          </p>
          <div className="mt-4 rounded-2xl border border-gray-200 bg-white overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 text-left text-gray-600">
                <tr>
                  <th className="p-3 font-semibold">When</th>
                  <th className="p-3 font-semibold">What happens</th>
                  <th className="p-3 font-semibold">Written in</th>
                </tr>
              </thead>
              <tbody>
                {[
                  [formatDate(ELIGIBILITY_ON), 'Age and qualification are judged on this day', 'Notice paras 4–5'],
                  [`${START}, 12:00 AM`, 'Registration and online payment open', 'Notice para 1; form'],
                  [`${LAST}, ${CLOSE_AT}`, 'Registration, payment and your own edits close; certificates must be held', 'Notice paras 1, 14; form'],
                  ['Not yet dated', 'Two-day paid “Edit Window” after closing', 'Notice para 15; Appendix I (E)'],
                  [PRINT, 'Last day to print the application with fee details', 'Form; Appendix I (C)(ix)'],
                  [formatDate(EXAM), 'Online/CBT exam, Monday; more shifts or days possible', 'Notice para 2; Appendix II'],
                ].map(([d, w, p]) => (
                  <tr key={w} className="border-t border-gray-100 align-top">
                    <td className="p-3 font-bold text-gray-900">{d}</td>
                    <td className="p-3 text-gray-700">{w}</td>
                    <td className="p-3 text-gray-600">{p}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-gray-700 mt-3">
            The form’s address ends in <span className="font-mono">rbiocsgaug26</span>, with “aug” in it, but the page title and
            every date on it are for this December notice. It is the link the RBI notice itself gives.
          </p>
        </section>

        {/* 2 */}
        <section id="six-pm" className="mt-10 scroll-mt-6" aria-labelledby="sixpm-title">
          <h2 id="sixpm-title" className={H2}>
            {CLOSE_AT} on {short(R.end)}, not the end of the day
          </h2>
          <p className="text-gray-700 mt-2">
            The window is {OPEN_DAYS} days long and {SAT_SUN} of them fall on a weekend. The last one is a {weekday(R.end)} that
            ends at {CLOSE_AT}: anyone planning to finish after work that evening has missed it. The countdown above counts to
            {' '}{CLOSE_AT}.
          </p>
          <div className="mt-4">
            <ApplicationWindowBar recruitmentId={ID} />
          </div>
          <p className="text-sm text-gray-700 mt-3">
            The fee is part of the same deadline. ₹850 + 18% GST for General, OBC and EWS; ₹100 + 18% GST intimation charges for
            SC, ST and PwBD; nil for eligible RBI staff. An application without it is “summarily rejected”, and nothing is
            refunded. <Para>para 13</Para>
          </p>
        </section>

        {/* 3 */}
        <section id="certificates" className="mt-10 scroll-mt-6" aria-labelledby="certs-title">
          <h2 id="certs-title" className={H2}>
            Certificates are due on 24 December too, though nobody asks for them yet
          </h2>
          <p className="text-gray-700 mt-2">
            Nothing is uploaded except images. Age, degree and category proofs are checked only at the Personal Interaction,
            weeks or months later. But each category certificate has to be <em>dated</em> on or before the closing date, so a
            certificate obtained in January will not rescue a reserved-category application made in December.
          </p>
          <div className="mt-4 space-y-2">
            {CERTS.map((c) => (
              <div key={c.who} className="rounded-xl border border-gray-200 bg-white p-3 text-sm sm:grid sm:grid-cols-[9rem_1fr_8rem] sm:gap-3">
                <p className="font-bold text-gray-900">{c.who}</p>
                <p className="text-gray-700 mt-1 sm:mt-0">{c.rule}</p>
                <p className="text-gray-900 font-semibold mt-1 sm:mt-0">{c.window}</p>
              </div>
            ))}
          </div>
          <p className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-3 text-amber-900 text-sm">
            <strong>No certificate by {short(R.end)}?</strong> The notice’s instruction is to apply under General. Choosing a
            reserved category without one risks cancellation at the interaction stage, and the category cannot be switched
            later. <Para>How to Apply note; 29(n)</Para>
          </p>
        </section>

        {/* 4 */}
        <section id="eligible" className="mt-10 scroll-mt-6" aria-labelledby="eligible-title">
          <h2 id="eligible-title" className={H2}>
            Eligible on {formatDate(ELIGIBILITY_ON)}: age, degree marks, attempts
          </h2>
          <p className="text-gray-700 mt-2">
            The Board admits everyone who pays to the exam and checks eligibility only at the final stage. A wrong guess here
            costs a fee, three weeks of preparation and a seat at an exam you cannot be selected from. <Para>para 11</Para>
          </p>
          <div className="mt-4">
            <AgeOnCutoff
              cutoff={ELIGIBILITY_ON}
              posts={AGE_POSTS}
              categories={['UR', 'EWS', 'OBC', 'SC', 'ST', 'PwBD-UR', 'PwBD-OBC', 'PwBD-SC/ST']}
              pageRef="notice, para 4"
              reading="The notice says at least 21 and “must not have attained the age of 28”, so the top limit here is 27 completed years before relaxation."
              note="Ex-servicemen and some retrenched staff get up to five years more; RBI staff follow separate circulars."
            />
          </div>
          <h3 className="text-lg font-black text-gray-900 mt-6">Graduation marks: how RBI counts 55%</h3>
          <ul className="mt-2 space-y-2 text-gray-700 list-disc pl-5">
            <li>
              Aggregate of <strong>all semesters or years and all subjects</strong>, honours and optional papers included. A
              strong final year does not lift a weak first year.
            </li>
            <li>Fractions are dropped: 54.99% counts as below 55%.</li>
            <li>
              Grade points without a university conversion rule: 6.25 out of 10 is treated as 55%, 5.25 as 45%.
            </li>
            <li>A postgraduate degree with a pass class qualifies on its own, whatever the graduation marks.</li>
            <li>
              The date of passing is the one on the marksheet or provisional certificate. A result declared after{' '}
              {short(ELIGIBILITY_ON)} does not count, even if it arrives before {short(R.end)}. <Para>para 5, notes II–VI</Para>
            </li>
          </ul>
          <p className="text-sm text-gray-700 mt-4">
            <strong>Attempts:</strong> General and EWS candidates get six in this exam; SC, ST, OBC and PwBD have no limit if the
            post is reserved for them. <Para>para 6</Para>
          </p>
        </section>

        {/* 5 */}
        <section id="edit-window" className="mt-10 scroll-mt-6" aria-labelledby="edit-title">
          <h2 id="edit-title" className={H2}>
            The ₹200 edit window after the closing date
          </h2>
          <p className="text-gray-700 mt-2">
            The IBPS table lists “closure for editing” at {CLOSE_AT} on {short(R.end)}. That is the end of free changes to your
            own form. The notice then promises a separate two-day window, dates to be announced on rbi.org.in, with tight rules:
          </p>
          <ul className="mt-3 space-y-1 text-gray-700 list-disc pl-5">
            <li>Only for applications completed and paid by {CLOSE_AT} on {short(R.end)}. It cannot be used to apply late.</li>
            <li>₹200 including GST, same for every category, not refunded.</li>
            <li>One correction only; a mistake in the corrected form stays.</li>
            <li>If you applied twice, edit the latest application only.</li>
          </ul>
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
            <div className="rounded-xl border border-green-200 bg-green-50 p-4">
              <p className="font-bold text-green-900">Can be changed</p>
              <ul className="mt-2 space-y-1 list-disc pl-5 text-green-900">
                {EDITABLE.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </div>
            <div className="rounded-xl border border-red-200 bg-red-50 p-4">
              <p className="font-bold text-red-900">Cannot be changed</p>
              <ul className="mt-2 space-y-1 list-disc pl-5 text-red-900">
                {LOCKED.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </div>
          </div>
          <p className="text-xs text-gray-500 mt-2">Notice para 15 and Appendix I (E), points 1–8.</p>
        </section>

        {/* 6 */}
        <section id="one-shot" className="mt-10 scroll-mt-6" aria-labelledby="oneshot-title">
          <h2 id="oneshot-title" className={H2}>
            Choices in the form you get one chance at
          </h2>
          <p className="text-gray-700 mt-2">
            The form follows the usual IBPS pattern: save as you go, preview, COMPLETE REGISTRATION, then pay until an e-Receipt
            appears. DigiLocker is built in, optionally, to fetch Aadhaar and degree details. These are the entries the
            notice treats as final:
          </p>
          <dl className="mt-4 divide-y divide-gray-100 rounded-2xl border border-gray-200 bg-white">
            {ONE_SHOT.map((o) => (
              <div key={o.t} className="p-3 sm:grid sm:grid-cols-[11rem_1fr] sm:gap-3">
                <dt className="font-bold text-gray-900">{o.t}</dt>
                <dd className="text-sm text-gray-700 mt-1 sm:mt-0">
                  {o.d} <Para>{o.ref}</Para>
                </dd>
              </div>
            ))}
          </dl>
          <p className="text-sm text-gray-700 mt-3">
            Applying twice is allowed but costly: only the completed application with the higher registration ID counts, and a
            fee paid on one cannot be moved to another. <Para>para 26(a)</Para>
          </p>
        </section>

        {/* 7 */}
        <section id="to-exam" className="mt-10 scroll-mt-6" aria-labelledby="exam-title">
          <h2 id="exam-title" className={H2}>
            {TO_EXAM} days from closing to the exam, and how few go further
          </h2>
          <p className="text-gray-700 mt-2">
            Selection is a single exam day plus a Personal Interaction. Both papers are taken on {short(EXAM)}, in 180 minutes:
          </p>
          <ul className="mt-3 space-y-1 text-gray-700 list-disc pl-5">
            <li>
              Paper I, objective, 170 marks: Reasoning 50, Quantitative Aptitude with data interpretation 50, English 20,
              General Awareness 50. Wrong answers cost a third of a mark.
            </li>
            <li>Paper II, descriptive English typed on the keyboard, 30 marks: two short essays and a précis.</li>
            <li>Personal Interaction, 40 marks: a group discussion and a case-study activity (about six per group, 10 marks each) and a 20-mark interview.</li>
          </ul>
          <p className="text-gray-700 mt-4">
            Paper II is marked only for the top scorers in Paper I, up to {PAPER2_MULT} times the vacancies in each category.
            The interaction list is cut to {PI_MULT} times. With {TOTAL_SEATS} posts, that works out as follows.
          </p>
          <div className="mt-3 rounded-2xl border border-gray-200 bg-white overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 text-left text-gray-600">
                <tr>
                  <th className="p-3 font-semibold">Category</th>
                  <th className="p-3 font-semibold text-right">Posts</th>
                  <th className="p-3 font-semibold text-right">Paper II marked, up to</th>
                  <th className="p-3 font-semibold text-right">Interaction, up to</th>
                </tr>
              </thead>
              <tbody>
                {[...SEATS, { cat: 'Total', n: TOTAL_SEATS }].map((s) => (
                  <tr key={s.cat} className={`border-t border-gray-100 ${s.cat === 'Total' ? 'font-bold' : ''}`}>
                    <td className="p-3 text-gray-900">{s.cat}</td>
                    <td className="p-3 text-right">{s.n}</td>
                    <td className="p-3 text-right">{s.n * PAPER2_MULT}</td>
                    <td className="p-3 text-right">{s.n * PI_MULT}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-gray-500 mt-2">
            “Up to”: the Board sets cut-offs “to the extent of” these multiples, subject to enough candidates qualifying. PwBD
            seats (one each in categories B and C) sit inside these numbers. <a href={AP2} target="_blank" rel="noopener noreferrer" className="underline">Appendix II</a>.
          </p>
          <div className="mt-4">
            <KeyDatesTimeline recruitmentId={ID} />
          </div>
        </section>

        {/* 8 */}
        <section id="not-grade-b" className="mt-10 scroll-mt-6" aria-labelledby="gradeb-title">
          <h2 id="gradeb-title" className={H2}>
            Not the Grade B exam: what is different about this notice
          </h2>
          <p className="text-gray-700 mt-2">
            Much “RBI Grade” advice online is written for the Grade ‘B’ (DR) General exam. Its 2025 cycle took applications in
            September and ran in phases, with Phase II held on 6 Dec 2025 only for those who cleared Phase I (
            <a href={GRADE_B_2025_PHASE2} target="_blank" rel="noopener noreferrer" className="text-blue-700 underline">
              RBI notice
            </a>
            ). This December notice is a separate post with its own rules:
          </p>
          <ul className="mt-3 space-y-2 text-gray-700 list-disc pl-5">
            <li>Grade ‘A’ in the Combined Seniority Group cadre, starting basic pay ₹62,500 on two years’ probation.</li>
            <li>Age 21 to 27 completed years and a 55% graduation aggregate.</li>
            <li>One exam day, not two phases, with English typed as a descriptive paper.</li>
          </ul>
          <p className="text-sm text-gray-600 mt-3">
            RBI’s other Grade ‘A’ posts, such as Assistant Manager (Rajbhasha) or (Protocol &amp; Security), come under separate
            notices with different eligibility.
          </p>
        </section>

        {/* 9 */}
        <section id="date-check" className="mt-10 scroll-mt-6" aria-labelledby="check-title">
          <h2 id="check-title" className={H2}>
            Has the RBI Grade A last date changed? How to tell
          </h2>
          <p className="mt-2 rounded-xl border border-green-200 bg-green-50 p-3 text-green-900">
            <strong>No change.</strong> At {CHECK_TIME} on {CHECKED} the form still showed {short(R.end)}, {CLOSE_AT}, for
            registration, editing and payment, and the RBI vacancies list had no corrigendum.
          </p>
          <p className="text-gray-700 mt-3">
            The notice says twice that any corrigendum or addendum appears only on rbi.org.in. RBI’s own vacancies page carries a
            caution that fraudsters use look-alike domains and send fake appointment letters. Three checks follow from that:
          </p>
          <ol className="mt-2 space-y-1 text-gray-700 list-decimal pl-5">
            <li>The change is listed on opportunities.rbi.org.in under Vacancies, dated, above or beside this notice.</li>
            <li>It names Advt. No. {R.advtNo}. The 2025 Grade B notice carried the look-alike number RBISB/DA/03/2025-26.</li>
            <li>The IBPS form’s Important Events table shows the same new date.</li>
          </ol>
          <figure className="mt-4">
            <div className="overflow-x-auto rounded-xl border border-gray-200 max-w-2xl">
              <a href="/images/how-to-check/rbi-grade-a-vacancies-listing.jpg" target="_blank" rel="noopener noreferrer" className="block">
                <Image
                  src="/images/how-to-check/rbi-grade-a-vacancies-listing.jpg"
                  width={800}
                  height={347}
                  loading="lazy"
                  alt="RBI Opportunities vacancies page with the Dec 04, 2026 listing for Officers in Grade A (DR) (General) in CSG Cadre PY 2026 highlighted, and RBI's caution about fake domains and appointment letters highlighted on the left"
                  className="w-full h-auto min-w-[560px] sm:min-w-0"
                />
              </a>
            </div>
            <figcaption className="mt-1 text-xs text-gray-500">
              <span data-shared="hint" className="sm:hidden">
                Swipe sideways or tap to open full size.{' '}
              </span>
              {VACANCIES.replace('https://', '')}, {CHECKED}. 1: the notice, dated Dec 04, 2026 · 2: RBI’s fraud caution.
            </figcaption>
          </figure>
          <figure className="mt-4">
            <div className="rounded-xl border border-gray-200 max-w-sm">
              <a href="/images/how-to-check/rbi-grade-a-application-dates.jpg" target="_blank" rel="noopener noreferrer" className="block">
                <Image
                  src="/images/how-to-check/rbi-grade-a-application-dates.jpg"
                  width={415}
                  height={407}
                  loading="lazy"
                  alt="IBPS-hosted RBI Grade A CSG cadre PY 2026 form showing closure of registration 24/12/2026 (06:00 PM), closure for editing 24/12/2026 (06:00 PM), last date for printing 10/01/2027 and online fee payment 04/12/2026 to 24/12/2026 (06:00 PM)"
                  className="w-full h-auto"
                />
              </a>
            </div>
            <figcaption className="mt-1 text-xs text-gray-500">
              The form’s Important Events, {CHECKED}. 1: post title · 2: registration closes · 3: editing closes · 4: print
              until 10/01/2027 · 5: payment window.
            </figcaption>
          </figure>
          <h3 className="text-lg font-black text-gray-900 mt-6">Check log</h3>
          <ul className="mt-2 space-y-2 text-sm">
            {[...R.changes].reverse().map((c) => (
              <li key={c.text} className="rounded-lg border border-gray-200 bg-white p-3">
                <span className="font-semibold text-gray-900">{formatDate(c.date)}:</span>{' '}
                <span className="text-gray-700">{c.text}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* 10 */}
        <section id="checklist" className="mt-10 scroll-mt-6" aria-labelledby="checklist-title">
          <h2 id="checklist-title" className={H2}>
            RBI Grade A checklist, from eligibility to admit card
          </h2>
          <p className="text-gray-700 mt-2 mb-4">
            Ticks stay in this browser. The do-by dates aim to have the form paid by {short(addDays(R.end, -3))}, leaving the
            last days for payment failures.
          </p>
          <PriorityTracker groups={CHECKLIST} storageKey="rbi-grade-a-2026-checklist" />
        </section>

        {/* FAQ */}
        <section id="faq" className="mt-10 scroll-mt-6" aria-labelledby="faq-title">
          <h2 id="faq-title" className={H2}>
            Smaller questions the notice answers
          </h2>
          <div className="mt-4 space-y-2">
            {FAQ.map((f) => (
              <details key={f.q} className="rounded-xl border border-gray-200 bg-white px-4">
                <summary className="cursor-pointer py-3 font-semibold text-gray-900 min-h-[44px]">{f.q}</summary>
                <p className="pb-4 text-gray-700">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        <RelatedLastDates excludeId={ID} />

        <PageTrail
          organisation="Reserve Bank of India"
          formHost="IBPS"
          sources={[
            { label: `RBI notice, Advt. No. ${R.advtNo}, dated Dec 04, 2026`, href: NOTICE_PAGE },
            { label: 'Full notice (PDF)', href: R.noticeUrl },
            { label: 'Appendix I: How to Apply (PDF)', href: AP1 },
            { label: 'Appendix II: Scheme of Selection (PDF)', href: AP2 },
            { label: 'Official application form (IBPS-hosted)', href: R.applyUrl! },
            { label: 'RBI Opportunities: Vacancies', href: VACANCIES },
            { label: 'Grade B (DR) General PY 2025: Phase I result and Phase II date', href: GRADE_B_2025_PHASE2 },
          ]}
          updates={[{ date: R.checkedOn, text: 'Page published on the day the notice opened.' }]}
        />
      </div>
    </article>
  );
}
