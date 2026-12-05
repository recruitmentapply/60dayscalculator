// One question drives this page: when must a Trainee applicant finish with National Seeds Corporation's 2026
// recruitment, and what does 8 January 2027 decide besides the form? Facts come from advertisement
// RECTT/2/NSC/2026, the NSC current-vacancy page and NSC's files for its 2023 and 2024 drives.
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
import { RECRUITMENTS, daysBetween, formatDate } from '@/lib/recruitments';
import { AFTER_2024, CHECKLIST, FAQ, OTHER_POSTS, PAST_DEADLINES, SYLLABUS, TRAINEES } from './content';

const ID = 'nsc-trainee-2026';
const R = RECRUITMENTS.find((x) => x.id === ID)!;
const PATH = R.pageUrl!;
const LAST = formatDate(R.end);
const START = formatDate(R.start);
const CHECKED = formatDate(R.checkedOn);
const CHECK_TIME = '1:40 PM IST';
// Whether the online application link was on the NSC page at the last check. Update after every re-check.
const FORM_LIVE = false;
const H1 = 'National Seeds Corporation Trainee Recruitment 2026: Last Date to Apply Online, 8 January 2027';
const TITLE = `NSC Trainee Recruitment 2026 Last Date: ${LAST} – Age, 60% Rule, 2024 Applications`;
const CBT = '2027-02-21';
const UPLOADED = '2026-12-04';

const WEEKDAY = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const weekday = (iso: string) => WEEKDAY[new Date(`${iso}T00:00:00Z`).getUTCDay()];
const short = (iso: string) => formatDate(iso).replace(/ \d{4}$/, '');

// Computed so the text stays right if NSC moves a date.
const WINDOW = daysBetween(R.start, R.end) + 1;
const TO_CBT = daysBetween(R.end, CBT);
const TRAINEE_SEATS = TRAINEES.reduce((a, t) => a + t.now, 0);
const AGRI = TRAINEES[0];
const AGRI_APPS = AGRI.apps24 ?? 0;
const AGRI_SEATS24 = AGRI.seats24 ?? 1;
const PER_SEAT = (apps: number, seats: number) => Math.round(apps / seats);
const AFTER_CLOSE_TO_LAST_DV = daysBetween(AFTER_2024[0].date, AFTER_2024[4].date);

const AGE_POSTS = [
  {
    name: 'Trainee and Diploma Trainee',
    min: 18,
    max: { UR: 27, EWS: 27, OBC: 30, SC: 32, ST: 32, 'PwBD-UR': 37, 'PwBD-OBC': 40, 'PwBD-SC/ST': 42 },
  },
];

const DESCRIPTION = `National Seeds Corporation 2026 (RECTT/2/NSC/2026): apply online ${short(R.start)} to ${weekday(R.end)} ${LAST}. ${TRAINEE_SEATS} Trainee and Diploma Trainee seats; age and 60% marks judged on the last date; CBT tentatively ${formatDate(CBT)}; how many applied in 2024.`;

const H2 = 'text-2xl font-black text-gray-900';

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: `${siteConfig.url}${PATH}` },
  openGraph: { title: TITLE, description: DESCRIPTION, type: 'website', url: `${siteConfig.url}${PATH}` },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
};

function Cl({ children }: { children: React.ReactNode }) {
  return <span className="text-xs text-gray-500">(clause {children})</span>;
}

export default function NscTraineeLastDatePage() {
  const toolSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'NSC Trainee 2026 Deadline Countdown, Age Check and Checklist',
    url: `${siteConfig.url}${PATH}`,
    description: DESCRIPTION,
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Any',
    browserRequirements: 'Requires JavaScript',
    isAccessibleForFree: true,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
    inLanguage: 'en-IN',
    featureList: [
      `Countdown to ${LAST} in IST`,
      `Age check on ${LAST} with category relaxations`,
      'Seats per Trainee post against 2024 applications received',
      'NSC’s past last-date extensions',
      'Checklist grouped by do-by date, saved in your browser',
    ],
    screenshot: `${siteConfig.url}/images/how-to-check/nsc-trainee-current-vacancy.jpg`,
    author: { '@type': 'Person', name: MAINTAINER, url: `${siteConfig.url}${MAINTAINER_URL}` },
    publisher: { '@type': 'Organization', name: siteConfig.publisher.name, url: siteConfig.url },
    dateModified: R.checkedOn,
  };

  return (
    <article
      data-unique-scope={`recruitment:${ID}`}
      data-names="National Seeds Corporation|National Seeds Corporation Limited|NSC|NSCL|Trainee|Trainees"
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
          Advt. No. {R.advtNo} · NSC page checked {CHECKED}, {CHECK_TIME}
        </p>
        <h1 className="text-[26px] sm:text-4xl font-black text-gray-900 leading-tight mt-1">{H1}</h1>
        <p className="text-sm text-gray-600 mt-2">
          <a href={R.noticeUrl} target="_blank" rel="noopener noreferrer" className="text-blue-700 underline">
            advertisement (29 pages)
          </a>{' '}
          ·{' '}
          <a href={R.sourcePage} target="_blank" rel="noopener noreferrer" className="text-blue-700 underline">
            NSC current vacancy
          </a>{' '}
          · by{' '}
          <Link href={MAINTAINER_URL} className="text-blue-700 underline">
            {MAINTAINER}
          </Link>
        </p>
      </header>

      <div className="rounded-2xl bg-gray-900 text-white p-4 sm:p-5 mb-5">
        <p className="text-xs font-bold uppercase tracking-wide text-orange-300">NSC Trainee last date to apply</p>
        <p className="text-2xl sm:text-3xl font-black mt-1">
          {weekday(R.end)}, {LAST}
        </p>
        <p className="text-xs text-gray-400 mt-1">Source: NSC current-vacancy page and the advertisement’s Important Dates (clause 19)</p>
        <ul className="mt-3 space-y-1 text-gray-100 text-base leading-relaxed">
          <li>
            The form opens on {weekday(R.start)} {START}.{' '}
            {FORM_LIVE ? 'The online link is live.' : `On ${short(R.checkedOn)} NSC’s page still said the link “will be Provided soon”.`}
          </li>
          <li>Your age and your degree are judged on {short(R.end)} itself, not on an earlier cut-off.</li>
          <li>
            {TRAINEE_SEATS} Trainee and Diploma Trainee seats; computer-based test tentatively {weekday(CBT)} {formatDate(CBT)}.
          </li>
          <li>No closing hour is printed. No extension or change as of {CHECKED}, {CHECK_TIME}.</li>
        </ul>
      </div>

      <LastDateCountdown recruitmentId={ID} label="NSC Trainee" />

      <div className="max-w-3xl">
        {/* 1 */}
        <section id="dates" className="mt-10 scroll-mt-6" aria-labelledby="dates-title">
          <h2 id="dates-title" className={H2}>
            Four dates on two NSC documents
          </h2>
          <div className="mt-4 rounded-2xl border border-gray-200 bg-white overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 text-left text-gray-600">
                <tr>
                  <th className="p-3 font-semibold">Date</th>
                  <th className="p-3 font-semibold">What</th>
                  <th className="p-3 font-semibold">Where</th>
                </tr>
              </thead>
              <tbody>
                {[
                  [formatDate(UPLOADED), 'Advertisement uploaded to the NSC site', 'Current-vacancy page'],
                  [START, 'Online application and fee payment open; also the advertisement’s “date of publication”', 'Advertisement cover; clause 19'],
                  [LAST, 'Last date to apply and pay; age and qualification counted on this day', 'Clauses 3.1, 5, 19'],
                  [formatDate(CBT), 'Computer-based test, marked tentative', 'Clause 19'],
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
          <p className="text-gray-700 mt-4">
            The window is {WINDOW} days and crosses New Year. The CBT is {TO_CBT} days after it closes. Not given anywhere: a
            closing hour, a print deadline or an edit window. The How to Apply section says nothing can be changed after
            COMPLETE REGISTRATION.
          </p>
          <div className="mt-4">
            <ApplicationWindowBar recruitmentId={ID} />
          </div>
        </section>

        {/* 2 */}
        <section id="eligibility-day" className="mt-10 scroll-mt-6" aria-labelledby="elig-title">
          <h2 id="elig-title" className={H2}>
            8 January is also the day your eligibility is measured
          </h2>
          <p className="text-gray-700 mt-2">
            Many recruitments fix age on an earlier date. NSC uses the last date for both age and qualification, which cuts
            both ways.
          </p>
          <ul className="mt-3 space-y-2 text-gray-700 list-disc pl-5">
            <li>
              <strong>Age:</strong> not over 27 on {LAST} for Trainee and Diploma Trainee, so born on or after 9 Jan 1999. Turning
              28 on 5 January rules you out even if you apply in December. Relaxation: SC/ST 5 years, OBC (NCL) 3, PwD 10, and
              never beyond 56 with every relaxation. <Cl>5, 5.6</Cl>
            </li>
            <li>
              <strong>Degree:</strong> must be complete by {LAST}. Final-year or final-semester students cannot apply, even with
              a result expected days later. <Cl>3.1</Cl>
            </li>
            <li>
              <strong>Marks:</strong> 60% in B.Sc. (Agri.) or B.Com, 55% in the diploma. No rounding: 59.99% is not 60%. If your
              university grades in CGPA, enter the equivalent percentage by its own norms and carry those norms to document
              verification. <Cl>3.2</Cl>
            </li>
            <li>
              <strong>Certificates:</strong> OBC (NCL) and EWS certificates must be issued on or after 1 Apr 2026. <Cl>5.2</Cl>
            </li>
          </ul>
          <h3 className="text-lg font-black text-gray-900 mt-6 mb-2">Check your age on {LAST}</h3>
          <AgeOnCutoff
            cutoff={R.end}
            posts={AGE_POSTS}
            categories={['UR', 'EWS', 'OBC', 'SC', 'ST', 'PwBD-UR', 'PwBD-OBC', 'PwBD-SC/ST']}
            pageRef="advertisement, clause 5"
            note="Ex-servicemen: 5 years for commissioned officers; 3 years after deducting military service for other ranks, on every Trainee post except Quality Control. The overall ceiling is 56."
          />
        </section>

        {/* 3 */}
        <section id="seats" className="mt-10 scroll-mt-6" aria-labelledby="seats-title">
          <h2 id="seats-title" className={H2}>
            Trainee seats in 2026, and how many applied in 2024
          </h2>
          <p className="text-gray-700 mt-2">
            NSC published a count of applications for its 2024 recruitment. Set against that year’s seats it shows how crowded
            each Trainee post was.
          </p>
          <div className="mt-4 rounded-2xl border border-gray-200 bg-white overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 text-left text-gray-600">
                <tr>
                  <th className="p-3 font-semibold">Post</th>
                  <th className="p-3 font-semibold text-right">2026 seats</th>
                  <th className="p-3 font-semibold text-right">2024 seats</th>
                  <th className="p-3 font-semibold text-right">2024 applications</th>
                  <th className="p-3 font-semibold text-right">Per seat</th>
                </tr>
              </thead>
              <tbody>
                {TRAINEES.map((t) => (
                  <tr key={t.post} className="border-t border-gray-100 align-top">
                    <td className="p-3 text-gray-900">
                      {t.post}
                      <span className="block text-xs text-gray-500">{t.qual}</span>
                    </td>
                    <td className="p-3 text-right font-bold">{t.now}</td>
                    <td className="p-3 text-right">{t.seats24 ?? '—'}</td>
                    <td className="p-3 text-right">{t.apps24 ? t.apps24.toLocaleString('en-IN') : '—'}</td>
                    <td className="p-3 text-right">{t.apps24 && t.seats24 ? PER_SEAT(t.apps24, t.seats24) : '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <ul className="mt-4 space-y-2 text-gray-700 list-disc pl-5">
            <li>
              Trainee (Agriculture) drew {AGRI_APPS.toLocaleString('en-IN')} applications in 2024, about{' '}
              {PER_SEAT(AGRI_APPS, AGRI_SEATS24)} per seat. Its seats rise to {AGRI.now} this time.
            </li>
            <li>Trainee (Quality Control) goes the other way, from 11 seats to 4, with the same B.Sc. (Agri.) requirement.</li>
            <li>
              Applications are not test-takers; some never sit the exam. Use these as a rough sense of competition, not odds.
            </li>
            <li>
              You may apply for one post only. If you apply for more, only the last one is considered. <Cl>7</Cl>
            </li>
          </ul>
          <p className="text-xs text-gray-500 mt-2">
            Same advertisement, not Trainee posts: {OTHER_POSTS}. 2024 counts from NSC’s “Category wise number of applications
            received” sheet for RECTT/2/NSC/2024.
          </p>
        </section>

        {/* 4 */}
        <section id="cbt" className="mt-10 scroll-mt-6" aria-labelledby="cbt-title">
          <h2 id="cbt-title" className={H2}>
            For Trainees the CBT is the whole contest
          </h2>
          <p className="text-gray-700 mt-2">
            Trainees have no interview. Candidates are called to document verification in order of CBT marks and selected if
            the documents hold up. <Cl>6</Cl>
          </p>
          <ul className="mt-3 space-y-1 text-gray-700 list-disc pl-5">
            <li>100 questions in 90 minutes: 70 on the post’s subject, 30 on aptitude (5 each of reasoning, current affairs, GK, MS Office, English, numerical aptitude).</li>
            <li>A quarter mark off for each wrong answer; at least 35 out of 100 to be considered, which alone does not guarantee a call.</li>
            <li>Cut-offs apply to the total, and only if you attempt both parts.</li>
            <li>Eleven tentative cities from Ahmedabad to Pune; the city you choose cannot be changed.</li>
          </ul>
          <div className="mt-4 space-y-2">
            {SYLLABUS.map((s) => (
              <div key={s.post} className="rounded-xl border border-gray-200 bg-white p-3 text-sm">
                <p className="font-bold text-gray-900">{s.post}</p>
                <p className="text-gray-700 mt-1">{s.areas}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 5 */}
        <section id="form" className="mt-10 scroll-mt-6" aria-labelledby="form-title">
          <h2 id="form-title" className={H2}>
            Fee, uploads and the point of no return
          </h2>
          <ul className="mt-3 space-y-2 text-gray-700 list-disc pl-5">
            <li>
              ₹1,350 (₹850 fee + ₹500 intimation charges) for UR, EWS and OBC; ₹500 for SC, ST, PwBD, women and ex-servicemen.
              Online only, not refunded, gateway charges extra. <Cl>13</Cl>
            </li>
            <li>
              Nothing can be changed after COMPLETE REGISTRATION, and the email and mobile you register stay fixed for the
              whole process. <Cl>10.3; 20 A.4</Cl>
            </li>
            <li>Uploads: photo, live photo by webcam or phone, signature (not in capitals), left thumb impression, a handwritten English declaration, and certificates as PDFs of up to 500 KB.</li>
            <li>No e-Receipt means the payment failed: log in again and repeat it. <Cl>20 B.5</Cl></li>
          </ul>
        </section>

        {/* 6 */}
        <section id="terms" className="mt-10 scroll-mt-6" aria-labelledby="terms-title">
          <h2 id="terms-title" className={H2}>
            What a Trainee signs up for
          </h2>
          <ul className="mt-3 space-y-2 text-gray-700 list-disc pl-5">
            <li>One year of training (extendable by six months) on a consolidated ₹27,047 a month including DA, plus HRA or accommodation; ₹35,002 for Diploma Trainees. <Cl>4</Cl></li>
            <li>On completion, possible absorption as Junior Executive (₹17,000–60,000) or, for Diploma Trainees, Junior Engineer Gd. IV (₹22,000–77,000). Absorption is not guaranteed.</li>
            <li>A surety bond of ₹1,40,000 (₹70,000 SC/ST) to finish training and serve three years after absorption; ₹1,70,000 (₹85,000) for Diploma Trainees. <Cl>12</Cl></li>
            <li>All-India service liability across 11 regional offices and 5 large farms. <Cl>2</Cl></li>
          </ul>
          <p className="text-sm text-gray-600 mt-2">For comparison, the 2024 advertisement’s Trainee stipend was ₹24,616 a month.</p>
        </section>

        {/* 7 */}
        <section id="extension" className="mt-10 scroll-mt-6" aria-labelledby="ext-title">
          <h2 id="ext-title" className={H2}>
            Will NSC extend 8 January? Its last two drives were extended
          </h2>
          <div className="mt-4 rounded-2xl border border-gray-200 bg-white overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 text-left text-gray-600">
                <tr>
                  <th className="p-3 font-semibold">Drive</th>
                  <th className="p-3 font-semibold">Advertised last date</th>
                  <th className="p-3 font-semibold">Revised to</th>
                </tr>
              </thead>
              <tbody>
                {PAST_DEADLINES.map((p) => (
                  <tr key={p.drive} className="border-t border-gray-100 align-top">
                    <td className="p-3 text-gray-900">{p.drive}</td>
                    <td className="p-3 text-gray-700">{p.original}</td>
                    <td className="p-3 font-semibold text-gray-900">{p.revised}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-gray-700 mt-3">
            Both are recorded on NSC’s own current-vacancy page. That is a pattern, not a promise: nothing says 2026 will be
            extended. Plan for {short(R.end)}.
          </p>
        </section>

        {/* 8 */}
        <section id="after" className="mt-10 scroll-mt-6" aria-labelledby="after-title">
          <h2 id="after-title" className={H2}>
            After the last date: the 2024 Trainee timeline
          </h2>
          <ol className="mt-4 relative border-l-2 border-gray-200 ml-2 space-y-3">
            {AFTER_2024.map((e) => (
              <li key={e.date} className="ml-4">
                <span className="absolute -left-[7px] mt-1.5 w-3 h-3 rounded-full bg-gray-400" />
                <span className="text-sm font-bold text-gray-900">{formatDate(e.date)}</span>
                <span className="block text-sm text-gray-700">
                  <a href={e.href} target="_blank" rel="noopener noreferrer" className="underline decoration-gray-300 hover:text-blue-700">
                    {e.what}
                  </a>
                </span>
              </li>
            ))}
          </ol>
          <p className="text-gray-700 mt-4">
            From the revised last date to the final Trainee document-verification notice took {AFTER_CLOSE_TO_LAST_DV} days,
            about a year and a half. The 2026 advertisement gives a tentative test date; whatever follows it, keep
            the registered email and mobile working, and the printed application, until NSC closes the process.
          </p>
          <div className="mt-4">
            <KeyDatesTimeline recruitmentId={ID} />
          </div>
        </section>

        {/* 9 */}
        <section id="date-check" className="mt-10 scroll-mt-6" aria-labelledby="check-title">
          <h2 id="check-title" className={H2}>
            Has the NSC Trainee last date changed? Check the vacancy page
          </h2>
          <p className="mt-2 rounded-xl border border-green-200 bg-green-50 p-3 text-green-900">
            <strong>No change.</strong> At {CHECK_TIME} on {CHECKED} the row still read 09 Dec 2026 to 08 Jan 2027, with no
            notice beside it.
          </p>
          <p className="text-gray-700 mt-3">
            NSC says all information on this recruitment will appear on indiaseeds.com only. In past drives the change showed up in
            the drive’s own row: a “Notice reg. Last Date Extension” link and a new “Last Date of Application” line in 2024,
            a “Revised Last Date” line in 2023.
          </p>
          <figure className="mt-4">
            <div className="overflow-x-auto rounded-xl border border-gray-200 max-w-2xl">
              <a href="/images/how-to-check/nsc-trainee-current-vacancy.jpg" target="_blank" rel="noopener noreferrer" className="block">
                <Image
                  src="/images/how-to-check/nsc-trainee-current-vacancy.jpg"
                  width={735}
                  height={424}
                  loading="lazy"
                  alt="National Seeds Corporation current vacancy page, Year 2026 row uploaded 04.12.2026 for Advertisement No. RECTT/2/NSC/2026, with commencement 09 Dec 2026, closing 08 Jan 2027 and the note that the online application link will be provided soon highlighted"
                  className="w-full h-auto min-w-[560px] sm:min-w-0"
                />
              </a>
            </div>
            <figcaption className="mt-1 text-xs text-gray-500">
              <span data-shared="hint" className="sm:hidden">
                Swipe sideways or tap to open full size.{' '}
              </span>
              {CHECKED}. 1: uploaded 04.12.2026 · 2: the window · 3: where the apply link and any notices will appear.
            </figcaption>
          </figure>
          <h3 className="text-lg font-black text-gray-900 mt-6">Checks</h3>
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
            NSC Trainee checklist, starting before the form opens
          </h2>
          <p className="text-gray-700 mt-2 mb-4">Kept in this browser. The plan is to be paid a week before {short(R.end)}.</p>
          <PriorityTracker groups={CHECKLIST} storageKey="nsc-trainee-2026-checklist" />
        </section>

        {/* FAQ */}
        <section id="faq" className="mt-10 scroll-mt-6" aria-labelledby="faq-title">
          <h2 id="faq-title" className={H2}>
            Exam-day questions the advertisement answers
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
          organisation="National Seeds Corporation Limited"
          sources={[
            { label: `Advertisement ${R.advtNo}, 29 pages (PDF)`, href: R.noticeUrl },
            { label: 'NSC current vacancy page', href: R.sourcePage },
            { label: 'Applications received under RECTT/2/NSC/2024 (PDF)', href: 'https://www.indiaseeds.com/career/2024(2)Rec/Rec24NoAppln.pdf' },
            { label: 'Advertisement RECTT/2/NSC/2024 (PDF)', href: 'https://www.indiaseeds.com/career/2024(2)Rec/RecAdv2024.pdf' },
            { label: '2024 Trainee notices and closure notice (PDFs, linked in the timeline)', href: AFTER_2024[5].href },
          ]}
          updates={[{ date: R.checkedOn, text: 'Page published before the application window opens.' }]}
        />
      </div>
    </article>
  );
}
