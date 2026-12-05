// One question drives this page: by when must a cyber security professional apply to India Post Payments Bank
// (Advt. IPPB/CO/HR/RECT/2026-27/02), and which earlier date decides eligibility? Facts come from the
// advertisement, the IBPS form page and IPPB's notices for its earlier officer-level drives.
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
import { RECRUITMENTS, addDays, daysBetween, formatDate } from '@/lib/recruitments';
import { AFTER_LINKS, CERTS, CHECKLIST, COO26, CXO25, DRIVES, FAQ, SEATS, SKILLS, UPLOADS } from './content';

const ID = 'ippb-cyber-security-expert-2026';
const R = RECRUITMENTS.find((x) => x.id === ID)!;
const PATH = R.pageUrl!;
const LAST = formatDate(R.end);
const START = formatDate(R.start);
const CHECKED = formatDate(R.checkedOn);
const CHECK_TIME = '3:49 PM IST';
const CUTOFF = '2026-10-01';
const H1 = 'IPPB Cyber Security Expert Recruitment 2026: Apply by 25 December, 11:59 PM';
const TITLE = `IPPB Cyber Security Expert Last Date 2026: ${LAST}, 11:59 PM – 7 Posts, Eligibility on 1 Oct`;

const WEEKDAY = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const weekday = (iso: string) => WEEKDAY[new Date(`${iso}T00:00:00Z`).getUTCDay()];
const short = (iso: string) => formatDate(iso).replace(/ \d{4}$/, '');

// Computed so the text stays right if IPPB moves a date.
const WINDOW = daysBetween(R.start, R.end) + 1;
const CUTOFF_BEFORE_ADVT = daysBetween(CUTOFF, R.noticeDate!);
const TOTAL = SEATS.reduce((a, s) => a + s.n, 0);
const EXTENDED = DRIVES.filter((d) => d.revised).length;
const COO_TO_SHORT = daysBetween(COO26.close, COO26.shortlist);
const COO_TO_RESULT = daysBetween(COO26.close, COO26.result);
const CXO_TO_RESULT = daysBetween(CXO25.close, CXO25.result);

// Clause 3 gives 25–45 and says relaxation follows Government of India guidelines without numbers;
// the OBC and SC figures below are the standard central relaxations (3 and 5 years).
const AGE_POSTS = [
  {
    name: 'Cyber Security Expert',
    min: 25,
    max: { UR: 45, EWS: 45, OBC: 48, SC: 50, ST: 50, 'PwBD-UR': 55, 'PwBD-OBC': 58, 'PwBD-SC/ST': 60 },
  },
];

const DESCRIPTION = `IPPB Cyber Security Expert (Advt. 2026-27/02): apply on the IBPS form by ${weekday(R.end)} ${LAST}, 11:59 PM; print till 9 Jan 2027. ${TOTAL} contract posts; age 25–45 and six years’ experience counted on 1 Oct 2026; interview and CTC negotiation; IPPB’s record of extensions.`;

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

export default function IppbCyberSecurityLastDatePage() {
  const toolSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'IPPB Cyber Security Expert 2026 Deadline Countdown, Age Check and Checklist',
    url: `${siteConfig.url}${PATH}`,
    description: DESCRIPTION,
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Any',
    browserRequirements: 'Requires JavaScript',
    isAccessibleForFree: true,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
    inLanguage: 'en-IN',
    featureList: [
      `Countdown to ${LAST}, 11:59 PM IST`,
      'Age check on the 1 Oct 2026 cut-off',
      'Day-by-day application and print window',
      'IPPB’s last-date extensions in its recent officer-level drives',
      'Checklist grouped by do-by date, saved in your browser',
    ],
    screenshot: `${siteConfig.url}/images/how-to-check/ippb-cyber-security-application-dates.jpg`,
    author: { '@type': 'Person', name: MAINTAINER, url: `${siteConfig.url}${MAINTAINER_URL}` },
    publisher: { '@type': 'Organization', name: siteConfig.publisher.name, url: siteConfig.url },
    dateModified: R.checkedOn,
  };

  return (
    <article
      data-unique-scope={`recruitment:${ID}`}
      data-names="India Post Payments Bank|IPPB|Cyber Security Expert|Cyber Security Experts"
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
          Advt. No. {R.advtNo} · form checked {CHECKED}, {CHECK_TIME}
        </p>
        <h1 className="text-[26px] sm:text-4xl font-black text-gray-900 leading-tight mt-1">{H1}</h1>
        <p className="text-sm text-gray-600 mt-2">
          <a href={R.noticeUrl} target="_blank" rel="noopener noreferrer" className="text-blue-700 underline">
            advertisement (20 pages)
          </a>{' '}
          ·{' '}
          <a href={R.applyUrl} target="_blank" rel="noopener noreferrer" className="text-blue-700 underline">
            IBPS application form
          </a>{' '}
          · by{' '}
          <Link href={MAINTAINER_URL} className="text-blue-700 underline">
            {MAINTAINER}
          </Link>
        </p>
      </header>

      <div className="rounded-2xl bg-gray-900 text-white p-4 sm:p-5 mb-5">
        <p className="text-xs font-bold uppercase tracking-wide text-orange-300">IPPB Cyber Security Expert last date to apply</p>
        <p className="text-2xl sm:text-3xl font-black mt-1">
          {weekday(R.end)}, {LAST}, 11:59 PM
        </p>
        <p className="text-xs text-gray-400 mt-1">Source: advertisement clause 1 and the IBPS form’s Important Events</p>
        <ul className="mt-3 space-y-1 text-gray-100 text-base leading-relaxed">
          <li>It is Christmas Day, a holiday. Registration, edits and the fee all close at that minute; printing runs to 9 Jan 2027.</li>
          <li>Age (25 to 45) and the six years of cyber security experience are counted on 1 Oct 2026, not on the last date.</li>
          <li>{TOTAL} contract posts: 5 unreserved, 1 OBC, 1 SC. No written test; screening, interview, then pay is negotiated.</li>
          <li>
            IBPS opened registration on {START} at 10 AM. Checked {CHECKED}, {CHECK_TIME}: dates as advertised, nothing extended.
          </li>
        </ul>
      </div>

      <LastDateCountdown recruitmentId={ID} label="IPPB Cyber Security Expert" />

      <div className="max-w-3xl">
        {/* 1 */}
        <section id="window" className="mt-10 scroll-mt-6" aria-labelledby="window-title">
          <h2 id="window-title" className={H2}>
            What closes on 25 December, and what stays open till 9 January
          </h2>
          <div className="mt-4 rounded-2xl border border-gray-200 bg-white overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 text-left text-gray-600">
                <tr>
                  <th className="p-3 font-semibold">On the IBPS form</th>
                  <th className="p-3 font-semibold">Until</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['New registration', `${short(R.end)}, 11:59 PM`],
                  ['Fee payment', `${short(R.end)}, 11:59 PM`],
                  ['Editing application details', `${short(R.end)}, 11:59 PM`],
                  ['Printing the application', formatDate(R.printEnd!)],
                ].map(([w, u]) => (
                  <tr key={w} className="border-t border-gray-100 align-top">
                    <td className="p-3 text-gray-900">{w}</td>
                    <td className="p-3 font-bold text-gray-900 whitespace-nowrap">{u}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <ul className="mt-4 space-y-2 text-gray-700 list-disc pl-5">
            <li>
              The window is {WINDOW} days. The form is run by IBPS for IPPB; the link is on IPPB’s current-openings page and at the end
              of the advertisement.
            </li>
            <li>
              The IBPS page lists editing until {short(R.end)}, but the advertisement’s How to Apply says nothing can change after you
              press COMPLETE REGISTRATION. Treat that button as final.
            </li>
            <li>The only query route the advertisement gives is email, careers@ippbonline.in. On a holiday evening, do not count on a reply.</li>
          </ul>
          <div className="mt-4">
            <ApplicationWindowBar recruitmentId={ID} />
          </div>
        </section>

        {/* 2 */}
        <section id="cut-off" className="mt-10 scroll-mt-6" aria-labelledby="cutoff-title">
          <h2 id="cutoff-title" className={H2}>
            Experience and age are counted to 1 October 2026
          </h2>
          <p className="text-gray-700 mt-2">
            The cut-off is {CUTOFF_BEFORE_ADVT} days before the advertisement’s own date. Anything you gain after 1 October, a work
            anniversary or a birthday, does not help. <Cl>4.i</Cl>
          </p>
          <ul className="mt-3 space-y-2 text-gray-700 list-disc pl-5">
            <li>
              <strong>Six years after the degree:</strong> the experience must be post-qualification, in the cyber security domain, in a
              reputed organisation. So the qualifying degree should be dated on or before 1 Oct 2020. The passing date is taken from the
              original certificate, not a web result. <Cl>3; 4.iv</Cl>
            </li>
            <li>
              <strong>Degrees accepted:</strong> B.Sc or M.Sc in Electronics, Physics, Applied Electronics, Computer Science or IT; B.Tech,
              B.E., M.E. or M.Tech in Electronics, IT or Computer Science; or MCA. Full-time and regular only. IIT and other
              Institutes of National Importance are an “added advantage”.
            </li>
            <li>
              <strong>Proof of experience:</strong> certificates must show the nature of each role, its dates, responsibilities and your
              annual CTC. Without them IPPB can cancel your candidature at any point.
            </li>
            <li>
              <strong>Marks:</strong> enter the exact percentage, never rounded (59.78% stays 59.78%). Grades must be converted by your
              university’s own formula for your programme and year. <Cl>4.ii, 4.iii</Cl>
            </li>
          </ul>
          <h3 className="text-lg font-black text-gray-900 mt-6 mb-2">Inside the 25–45 band on the cut-off?</h3>
          <AgeOnCutoff
            cutoff={CUTOFF}
            posts={AGE_POSTS}
            categories={['UR', 'OBC', 'SC']}
            pageRef="advertisement, clause 3"
            reading="The advertisement says “not less than 25 years and not more than 45 years of age” and that SC, ST, OBC and PwBD relaxation follows Government of India guidelines, without giving years. The OBC (+3) and SC (+5) limits here are the standard central figures."
          />
        </section>

        {/* 3 */}
        <section id="seats" className="mt-10 scroll-mt-6" aria-labelledby="seats-title">
          <h2 id="seats-title" className={H2}>
            Seven seats, two of them carried-over backlog
          </h2>
          <div className="mt-4 grid grid-cols-3 sm:grid-cols-6 gap-2">
            {SEATS.map((s) => (
              <div key={s.cat} className={`rounded-xl border p-3 text-center ${s.n ? 'border-orange-300 bg-orange-50' : 'border-gray-200 bg-white'}`}>
                <p className={`text-2xl font-black ${s.n ? 'text-gray-900' : 'text-gray-400'}`}>{s.n}</p>
                <p className="text-xs text-gray-600">{s.cat}</p>
                {s.note && <p className="text-[10px] text-gray-500">{s.note}</p>}
              </div>
            ))}
          </div>
          <ul className="mt-4 space-y-2 text-gray-700 list-disc pl-5">
            <li>The OBC and SC seats include backlog, meaning reserved seats not filled earlier and carried forward. <Cl>2</Cl></li>
            <li>None are reserved for EWS, ST or any PwBD category.</li>
            <li>One application per candidate. If you submit more than one, IPPB keeps the last complete one.</li>
            <li>The category you register with cannot be changed later.</li>
          </ul>
        </section>

        {/* 4 */}
        <section id="profile" className="mt-10 scroll-mt-6" aria-labelledby="profile-title">
          <h2 id="profile-title" className={H2}>
            The stack and skills IPPB names in the job profile
          </h2>
          <p className="text-gray-700 mt-2">
            Shortlisting is done on your application alone, so this list is worth matching line by line in the form. The Bank calls
            it indicative, not exhaustive.
          </p>
          <div className="mt-4 space-y-2">
            {SKILLS.map((s) => (
              <div key={s.area} className="rounded-xl border border-gray-200 bg-white p-3 text-sm">
                <p className="font-bold text-gray-900">{s.area}</p>
                <p className="text-gray-700 mt-1">{s.items}</p>
              </div>
            ))}
          </div>
          <p className="text-gray-700 mt-3">
            Preferred certifications: {CERTS.join(', ')}. Experience in banking or BFSI is also preferred. None of these is mandatory.
          </p>
        </section>

        {/* 5 */}
        <section id="selection" className="mt-10 scroll-mt-6" aria-labelledby="selection-title">
          <h2 id="selection-title" className={H2}>
            Screening, a 100-mark interview, then a pay negotiation
          </h2>
          <ol className="mt-3 space-y-2 text-gray-700 list-decimal pl-5">
            <li>IPPB screens applications on qualification, experience and profile, and calls as many as it decides to interview.</li>
            <li>
              Interview, online or offline, for 100 marks. To qualify: 60 (UR/EWS), 55 (OBC), 50 (SC/ST). The merit list goes by interview
              score; on equal marks the older candidate ranks higher.
            </li>
            <li>
              CTC negotiation with those on the merit list. Turn down the offered pay and you are treated as a voluntary exit; the next
              person on the wait list is called. <Cl>7</Cl>
            </li>
            <li>Offer of engagement after checks on credentials and references, a medical, and police verification of antecedents.</li>
          </ol>
          <ul className="mt-4 space-y-2 text-gray-700 list-disc pl-5">
            <li>No salary figure is published. The package is meant to reflect your experience and current remuneration. <Cl>8</Cl></li>
            <li>Government, PSU and nationalised-bank employees should bring an NOC to the interview. No TA/DA is paid. <Cl>10.vi, 10.vii</Cl></li>
            <li>A CIBIL score of 650 or more is expected at the offer stage, with any loan or card default cleared. <Cl>10.ix</Cl></li>
          </ul>
        </section>

        {/* 6 */}
        <section id="extensions" className="mt-10 scroll-mt-6" aria-labelledby="ext-title">
          <h2 id="ext-title" className={H2}>
            Will IPPB extend 25 December? {EXTENDED} of its last {DRIVES.length} officer drives were extended
          </h2>
          <p className="text-gray-700 mt-2">
            Every officer-level drive on IPPB’s current and archived openings pages since January 2025, from the Bank’s own notices.
          </p>
          <div className="mt-4 space-y-2">
            {DRIVES.map((d) => (
              <div key={d.advt} className={`rounded-xl border p-3 text-sm ${d.revised ? 'border-amber-300 bg-amber-50' : 'border-gray-200 bg-white'}`}>
                <p className="font-bold text-gray-900">
                  {d.what} <span className="font-normal text-gray-500">({d.advt})</span>
                </p>
                <p className="text-gray-700 mt-1">
                  Last date {d.original}
                  {d.revised ? (
                    <>
                      {' '}→ <strong>{d.revised}</strong>
                    </>
                  ) : null}
                  .{' '}
                  <a href={d.href} target="_blank" rel="noopener noreferrer" className="underline decoration-gray-300 hover:text-blue-700">
                    {d.notice}
                  </a>
                  {d.revised ? '' : '. No extension notice posted.'}
                </p>
              </div>
            ))}
          </div>
          <p className="text-gray-700 mt-3">
            Two things stand out. The extensions came late: two notices were dated the last day itself, and one was issued four days
            after it. The other three show no extension notice at all. Nothing says this drive will be extended; plan for{' '}
            {short(R.end)}.
          </p>
        </section>

        {/* 7 */}
        <section id="after" className="mt-10 scroll-mt-6" aria-labelledby="after-title">
          <h2 id="after-title" className={H2}>
            After the last date: two recent IPPB drives with interviews
          </h2>
          <ul className="mt-3 space-y-2 text-gray-700 list-disc pl-5">
            <li>
              <strong>Chief Operating Officer, 2026:</strong> closed {formatDate(COO26.close)} after two extensions;{' '}
              <a href={AFTER_LINKS.cooShort} target="_blank" rel="noopener noreferrer" className="text-blue-700 underline">
                shortlist of {COO26.shortlisted}
              </a>{' '}
              on {formatDate(COO26.shortlist)} ({COO_TO_SHORT} days);{' '}
              <a href={AFTER_LINKS.cooResult} target="_blank" rel="noopener noreferrer" className="text-blue-700 underline">
                result
              </a>{' '}
              on {formatDate(COO26.result)} ({COO_TO_RESULT} days).
            </li>
            <li>
              <strong>COO, CCO, CFO and CHRO, 2025:</strong> closed {formatDate(CXO25.close)}. The{' '}
              <a href={AFTER_LINKS.cxoShort} target="_blank" rel="noopener noreferrer" className="text-blue-700 underline">
                shortlist
              </a>{' '}
              found no eligible candidate for two of the four posts; the{' '}
              <a href={AFTER_LINKS.cxoResult} target="_blank" rel="noopener noreferrer" className="text-blue-700 underline">
                result
              </a>{' '}
              named one CFO on {formatDate(CXO25.result)}, {CXO_TO_RESULT} days after closing.
            </li>
          </ul>
          <p className="text-gray-700 mt-3">
            Both lists were published by registration number only, so keep yours. These are past gaps, not a schedule; IPPB has given no
            dates for this drive. Your email and mobile need to stay valid for at least a year. <Cl>10.xiv</Cl>
          </p>
          <div className="mt-4">
            <KeyDatesTimeline recruitmentId={ID} />
          </div>
        </section>

        {/* 8 */}
        <section id="form" className="mt-10 scroll-mt-6" aria-labelledby="form-title">
          <h2 id="form-title" className={H2}>
            Scans, fee and the e-Receipt
          </h2>
          <div className="mt-4 rounded-2xl border border-gray-200 bg-white overflow-hidden">
            <table className="w-full text-sm">
              <tbody>
                {UPLOADS.map((u) => (
                  <tr key={u.item} className="border-t first:border-t-0 border-gray-100 align-top">
                    <td className="p-3 font-bold text-gray-900 w-1/3">{u.item}</td>
                    <td className="p-3 text-gray-700">{u.spec}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <ul className="mt-4 space-y-2 text-gray-700 list-disc pl-5">
            <li>
              The declaration text is printed in Annexure I. Copy it by hand in English; one written or uploaded by anyone else makes the
              application invalid.
            </li>
            <li>Fee: ₹1,000 for UR, OBC and EWS; ₹250 for SC and ST; GST extra. Card, net banking or UPI. Not refunded or carried to another drive. <Cl>6</Cl></li>
            <li>No e-Receipt means the payment failed. Log in again with your provisional registration number and pay again.</li>
          </ul>
        </section>

        {/* 9 */}
        <section id="date-check" className="mt-10 scroll-mt-6" aria-labelledby="check-title">
          <h2 id="check-title" className={H2}>
            Has the IPPB Cyber Security Expert last date changed?
          </h2>
          <p className="mt-2 rounded-xl border border-green-200 bg-green-50 p-3 text-green-900">
            <strong>No change.</strong> At {CHECK_TIME} on {CHECKED} the IBPS form read closure of registration 25/12/2026 at 11:59 PM, and
            the IPPB row had only the apply link and the advertisement.
          </p>
          <p className="text-gray-700 mt-3">
            When IPPB extended the COO drive, the notices appeared as “Extension Notice” and “Extension Notice 2” inside that drive’s row
            on the current-openings page. Look there first, then at the IBPS form’s date table.
          </p>
          <figure className="mt-4">
            <div className="overflow-x-auto rounded-xl border border-gray-200 max-w-xl">
              <a href="/images/how-to-check/ippb-cyber-security-current-openings.jpg" target="_blank" rel="noopener noreferrer" className="block">
                <Image
                  src="/images/how-to-check/ippb-cyber-security-current-openings.jpg"
                  width={600}
                  height={209}
                  loading="lazy"
                  alt="IPPB current openings page with the row Recruitment of Cyber Security Experts on Contract Basis, IPPB/CO/HR/RECT/2026-27/02 (01/12/2026), and its Click here to apply and Download Advertisement links highlighted"
                  className="w-full h-auto"
                />
              </a>
            </div>
            <figcaption className="mt-1 text-xs text-gray-500">{CHECKED}. 1: the drive’s row · 2: apply link · 3: advertisement. Notices would be added below 3.</figcaption>
          </figure>
          <figure className="mt-4">
            <div className="overflow-x-auto rounded-xl border border-gray-200 max-w-md">
              <a href="/images/how-to-check/ippb-cyber-security-application-dates.jpg" target="_blank" rel="noopener noreferrer" className="block">
                <Image
                  src="/images/how-to-check/ippb-cyber-security-application-dates.jpg"
                  width={476}
                  height={370}
                  loading="lazy"
                  alt="Important Events table on the IBPS form for IPPB Cyber Security Experts: registration from 05/12/2026 10:00 AM, closure of registration and of editing 25/12/2026 11:59 PM, printing until 09/01/2027, fee payment 05/12/2026 to 25/12/2026 11:59 PM"
                  className="w-full h-auto"
                />
              </a>
            </div>
            <figcaption className="mt-1 text-xs text-gray-500">
              {CHECKED}, {CHECK_TIME}. 1: opening · 2: registration closes · 3: editing closes · 4: printing · 5: fee window.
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
            IPPB Cyber Security Expert checklist
          </h2>
          <p className="text-gray-700 mt-2 mb-4">Kept in this browser. The plan is to be paid by {short(addDays(R.end, -5))}, well clear of Christmas.</p>
          <PriorityTracker groups={CHECKLIST} storageKey="ippb-cyber-security-2026-checklist" />
        </section>

        {/* FAQ */}
        <section id="faq" className="mt-10 scroll-mt-6" aria-labelledby="faq-title">
          <h2 id="faq-title" className={H2}>
            Pay, certifications and other questions on this IPPB drive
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
          organisation="India Post Payments Bank"
          formHost="IBPS"
          sources={[
            { label: `Advertisement ${R.advtNo}, 20 pages (PDF)`, href: R.noticeUrl },
            { label: 'IBPS application form and Important Events', href: R.applyUrl! },
            { label: 'IPPB current openings', href: R.sourcePage },
            { label: 'IPPB archived openings', href: 'https://ippbonline.bank.in/web/ippb/archived-openings' },
            { label: 'Earlier drives’ extension notices and results (PDFs, linked above)', href: AFTER_LINKS.cooResult },
          ]}
          updates={[{ date: R.checkedOn, text: 'Page published on the day the application window opened.' }]}
        />
      </div>
    </article>
  );
}
