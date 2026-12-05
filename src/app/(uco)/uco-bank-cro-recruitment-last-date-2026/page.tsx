// One question drives this page: can a senior risk professional get a complete, provable UCO Bank CRO
// application in by 24 December 2026, and what do the bank's earlier CRO drives say about the process?
// Facts come from advertisement HO/HRM/RECR/2026-27/COM-03, the UCO careers list and the earlier CRO
// notices linked there. Shared tools are components; shared explanations live on /how-we-check-dates/.
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import LastDateCountdown from '@/components/recruitment/LastDateCountdown';
import KeyDatesTimeline from '@/components/recruitment/KeyDatesTimeline';
import ApplicationWindowBar from '@/components/recruitment/ApplicationWindowBar';
import PriorityTracker from '@/components/recruitment/PriorityTracker';
import AddToCalendar from '@/components/recruitment/AddToCalendar';
import RelatedLastDates from '@/components/recruitment/RelatedLastDates';
import PageTrail from '@/components/recruitment/PageTrail';
import { siteConfig, MAINTAINER, MAINTAINER_URL } from '@/lib/config';
import { RECRUITMENTS, addDays, daysBetween, formatDate } from '@/lib/recruitments';
import { CHANGED, CHECKLIST, DRIVES, FAQ, PROOF, UNCHANGED } from './content';

const ID = 'uco-bank-cro-2026';
const R = RECRUITMENTS.find((x) => x.id === ID)!;
const PATH = R.pageUrl!;
const LAST = formatDate(R.end);
const START = formatDate(R.start);
const CHECKED = formatDate(R.checkedOn);
const H1 = 'UCO Bank CRO Recruitment Last Date to Apply 2026';
const TITLE = `UCO Bank CRO Recruitment Last Date 2026: ${formatDate(R.end).replace(/ \d{4}$/, '')}, and What 5 Past Drives Show`;

// State of the official "Click Here to Apply Online" link at the last check. Update after every re-check.
const LINK_CHECK = { when: '4 Dec 2026, 6:00 PM IST', works: true, failedAt: '2:45 and 2:50 PM IST' };
// Latest look at the careers row for a corrigendum or extension. Update after every re-check.
const ROW_CHECK = `${CHECKED}, 7:57 AM IST`;
const UNION = RECRUITMENTS.find((x) => x.id === 'union-bank-cro-2026');

const ELIGIBILITY_ON = '2026-12-01';
const MIN_AGE = 40;
const MAX_AGE = 57;

const WEEKDAY = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const weekday = (iso: string) => WEEKDAY[new Date(`${iso}T00:00:00Z`).getUTCDay()];
const short = (iso: string) => formatDate(iso).replace(/ \d{4}$/, '');
const shiftYears = (iso: string, years: number) => `${+iso.slice(0, 4) + years}${iso.slice(4)}`;

// Computed so the text stays right if UCO moves a date.
const WINDOW = daysBetween(R.start, R.end) + 1;
const WEEKENDS = Array.from({ length: WINDOW }, (_, i) => addDays(R.start, i)).filter((d) =>
  ['Saturday', 'Sunday'].includes(weekday(d)),
).length;
const END_DAY = weekday(R.end);
const DAY_AFTER = addDays(R.end, 1);
// Completed years on 1 Dec 2026: 57 means not yet 58, 40 means at least 40.
const BORN_FROM = formatDate(addDays(shiftYears(ELIGIBILITY_ON, -(MAX_AGE + 1)), 1));
const BORN_TO = formatDate(shiftYears(ELIGIBILITY_ON, -MIN_AGE));
const LAST_GAP = daysBetween('2025-09-02', '2025-10-15');
const NO_SHORTLIST = DRIVES.filter((d) => d.outcome.includes('nobody shortlisted')).length;

const DESCRIPTION = `UCO Bank Chief Risk Officer (${R.advtNo}): apply and pay online by ${END_DAY} ${LAST}; eligibility, including age ${MIN_AGE}–${MAX_AGE}, counted on ${formatDate(ELIGIBILITY_ON)}. The apply-link status, what your uploads must prove, and what UCO's five earlier CRO drives show.`;

const H2 = 'text-2xl font-black text-gray-900';

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: `${siteConfig.url}${PATH}` },
  openGraph: { title: TITLE, description: DESCRIPTION, type: 'website', url: `${siteConfig.url}${PATH}` },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
};

function Pg({ children }: { children: React.ReactNode }) {
  return <span className="text-xs text-gray-500">({children})</span>;
}

export default function UcoCroLastDatePage() {
  const toolSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'UCO Bank CRO 2026 Deadline Countdown and Application Checklist',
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
      `Day-by-day view of the ${WINDOW}-day application window`,
      'Checklist grouped by do-by date, saved in your browser',
      'Table of every UCO Bank CRO advertisement since 2023 and its outcome',
      'Annotated screenshot of the official careers listing',
    ],
    screenshot: `${siteConfig.url}/images/how-to-check/uco-bank-cro-careers-listing.jpg`,
    author: { '@type': 'Person', name: MAINTAINER, url: `${siteConfig.url}${MAINTAINER_URL}` },
    publisher: { '@type': 'Organization', name: siteConfig.publisher.name, url: siteConfig.url },
    dateModified: R.checkedOn,
  };

  return (
    <article
      data-unique-scope={`recruitment:${ID}`}
      data-names="UCO Bank|UCO|Chief Risk Officer|Chief Risk Officers|CRO"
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
          Advt. {R.advtNo} · careers page checked {ROW_CHECK}
        </p>
        <h1 className="text-[26px] sm:text-4xl font-black text-gray-900 leading-tight mt-1">{H1}</h1>
        <p className="text-sm text-gray-600 mt-2">
          <a href={R.noticeUrl} target="_blank" rel="noopener noreferrer" className="text-blue-700 underline">
            advertisement PDF (9 pages)
          </a>{' '}
          ·{' '}
          <a href={R.sourcePage} target="_blank" rel="noopener noreferrer" className="text-blue-700 underline">
            UCO careers list
          </a>{' '}
          · by{' '}
          <Link href={MAINTAINER_URL} className="text-blue-700 underline">
            {MAINTAINER}
          </Link>
        </p>
      </header>

      <div className="rounded-2xl bg-gray-900 text-white p-4 sm:p-5 mb-5">
        <p className="text-xs font-bold uppercase tracking-wide text-orange-300">UCO Bank CRO last date to apply</p>
        <p className="text-2xl sm:text-3xl font-black mt-1">
          {END_DAY}, {LAST}, 11:59 PM IST
        </p>
        <p className="text-xs text-gray-400 mt-1">Date: advertisement page 1 and part J · Time: the online application form</p>
        <ul className="mt-3 space-y-1 text-gray-100 text-base leading-relaxed">
          <li>
            <strong className="text-green-300">No extension.</strong> Careers page checked {ROW_CHECK}.
          </li>
          <li>Registration and fee payment close together. An application counts only once the fee is paid.</li>
          <li>
            It is Christmas Eve: {short(DAY_AFTER)} is a bank holiday, then a weekend. Age and experience are judged on{' '}
            {short(ELIGIBILITY_ON)}, not on the last date.
          </li>
          {!LINK_CHECK.works && (
            <li className="text-amber-200">
              The official apply link showed a “404 – Not Found” page at {LINK_CHECK.when}.{' '}
              <a href="#apply-link" className="underline">
                What to do
              </a>
            </li>
          )}
        </ul>
        <div className="mt-3">
          <AddToCalendar recruitmentId={ID} label="UCO Bank CRO" remindOn={addDays(R.end, -1)} />
        </div>
      </div>

      <LastDateCountdown recruitmentId={ID} label="UCO Bank CRO" />

      <div className="max-w-3xl">
        {/* 1 */}
        <section id="dates" className="mt-10 scroll-mt-6" aria-labelledby="dates-title">
          <h2 id="dates-title" className={H2}>
            UCO Bank CRO dates: what is printed and what is not
          </h2>
          <p className="text-gray-700 mt-2">
            The advertisement is dated the same day the window opens, and it prints the range twice, on page 1 and again in
            part J. Everything else a candidate might want a date for is missing.
          </p>
          <div className="mt-4 rounded-2xl border border-gray-200 bg-white overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 text-left text-gray-600">
                <tr>
                  <th className="p-3 font-semibold">Date</th>
                  <th className="p-3 font-semibold">Meaning</th>
                  <th className="p-3 font-semibold">Where</th>
                </tr>
              </thead>
              <tbody>
                {[
                  [formatDate(ELIGIBILITY_ON), 'Age, qualification and experience all counted on this day', 'Parts A and C'],
                  [START, 'Advertisement issued; registration and payment open', 'Page 1'],
                  [LAST, 'Registration and payment close, together', 'Page 1; part J'],
                  ['11:59 PM', 'Closing time, given on the form only', 'Application form'],
                  ['Not given', 'Edit window: the form cannot be changed once submitted', 'Part K'],
                  ['Not given', 'Separate print deadline', '—'],
                  ['Not given', 'Shortlist, interview and result', 'Part G'],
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
            The eligibility date sits two days <em>before</em> the window opens, and age is frozen there. Turning 40 on 2 or 3
            December means too young, though 40 when the form opens; turning 58 on 2 or 3 December still qualifies, though
            58 when applying.
          </p>

          <h3 className="text-lg font-black text-gray-900 mt-6">Earlier UCO CRO last dates, for comparison</h3>
          <ul className="mt-2 space-y-1 text-gray-700 list-disc pl-5 text-sm">
            <li>COM-02, August 2025: 12 Aug – 2 Sep 2025, also online and also a 22-day window.</li>
            <li>November 2023: 21 Nov – 10 Dec 2023, hard copies by post; that process was later cancelled.</li>
            <li>May 2023: 22 May – 9 Jun 2023, hard copies by post.</li>
          </ul>
          <p className="text-sm text-gray-700 mt-2">
            <strong>If a site shows 2 September as the last date,</strong> it is quoting the 2025 COM-02 notice. The current
            advertisement is COM-03, and its last date is {LAST}.
          </p>
          {UNION?.pageUrl ? (
            <p className="text-sm text-gray-700 mt-2">
              <strong>Applying to Union Bank of India’s CRO post too?</strong> That one closes on {formatDate(UNION.end)} at
              11:59:59 PM, {daysBetween(UNION.end, R.end)} days before UCO’s.{' '}
              <Link href={UNION.pageUrl} className="text-blue-700 underline">
                Union Bank CRO last date
              </Link>
            </p>
          ) : null}
        </section>

        {/* 2 */}
        <section id="apply-link" className="mt-10 scroll-mt-6" aria-labelledby="link-title">
          <h2 id="link-title" className={H2}>
            The apply link: 404 in the afternoon, working by evening
          </h2>
          {LINK_CHECK.works ? (
            <p className="mt-2 rounded-xl border border-green-200 bg-green-50 p-3 text-green-900">
              <strong>Working.</strong> At {LINK_CHECK.when} the careers row’s “Click Here to Apply Online” opened the CRO
              registration form. Earlier the same day, at {LINK_CHECK.failedAt}, that address returned “HTTP Status 404 – Not
              Found”, so anyone who found it broken earlier should try again.
            </p>
          ) : (
            <p className="mt-2 rounded-xl border border-amber-200 bg-amber-50 p-3 text-amber-900">
              At {LINK_CHECK.when}, the careers row’s “Click Here to Apply Online” pointed to{' '}
              <span className="break-all">onlineappl.ucoonline.bank.in/CRO_RCER/</span> and that address returned “HTTP Status
              404 – Not Found”. Other UCO forms on the same server opened normally, so the server was up; this one form was
              not.
            </p>
          )}
          <h3 className="text-lg font-black text-gray-900 mt-6">What the live form adds to the advertisement</h3>
          <ul className="mt-2 space-y-2 text-gray-700 list-disc pl-5">
            <li>
              <strong>A closing time.</strong>{' '}
              Its Application window box reads “Last date to submit &amp; pay 24-12-2026, 11:59
              PM”. The advertisement gives only the date, so the countdown on this page now runs to 11:59 PM, with the form as
              its source.
            </li>
            <li>
              <strong>A different advertisement number.</strong> The form’s banner says HO/HRM/RECR/2026-27/COM-02; the
              advertisement PDF and the careers row say COM-03. Everything else on the form, the post, dates, age band and fees,
              matches COM-03, and COM-02 on the careers list is this year’s apprentice notice. Treat it as a label slip, but quote
              COM-03 in any email to the bank.
            </li>
            <li>
              <strong>Save and return.</strong> The form can be saved and reopened until you submit; after submission it locks. It
              works in six steps: register with a mobile OTP, personal details, qualifications, experience spells, documents,
              then submit and pay.
            </li>
            <li>
              <strong>One registration per email and mobile.</strong> A second attempt with the same email or number is not a
              second application.
            </li>
            <li>Emails arrive at registration, at submission and on successful payment. If the payment email does not come, sign in and check the payment status before the deadline.</li>
          </ul>
          <figure className="mt-4">
            <div className="overflow-x-auto rounded-xl border border-gray-200 max-w-2xl">
              <a href="/images/how-to-check/uco-bank-cro-application-form.jpg" target="_blank" rel="noopener noreferrer" className="block">
                <Image
                  src="/images/how-to-check/uco-bank-cro-application-form.jpg"
                  width={800}
                  height={551}
                  loading="lazy"
                  alt="UCO Bank Chief Risk Officer online application form, with the banner label HO/HRM/RECR/2026-27/COM-02, the Register and apply button, and the row Last date to submit and pay 24-12-2026, 11:59 PM highlighted"
                  className="w-full h-auto min-w-[560px] sm:min-w-0"
                />
              </a>
            </div>
            <figcaption className="mt-1 text-xs text-gray-500">
              <span data-shared="hint" className="sm:hidden">
                Swipe sideways or tap to open full size.{' '}
              </span>
              The form at {LINK_CHECK.when}. 1: banner says COM-02 · 2: where to start · 3: closing time 11:59 PM.
            </figcaption>
          </figure>
          <p className="text-sm text-gray-700 mt-4">
            Use only the link in the row on{' '}
            <a href={R.sourcePage} target="_blank" rel="noopener noreferrer" className="text-blue-700 underline">
              uco.bank.in/job-opportunities
            </a>
            ; part J accepts no other mode. For problems, the advertisement prints the HRM Department, 033-4455 7379 and
            hohrd.calcutta@uco.bank.in.
          </p>
        </section>

        {/* 3 */}
        <section id="window" className="mt-10 scroll-mt-6" aria-labelledby="window-title">
          <h2 id="window-title" className={H2}>
            Three weeks that end on Christmas Eve
          </h2>
          <p className="text-gray-700 mt-2">
            The window runs {WINDOW} days counting both ends, {WEEKENDS} of them weekend days. It closes on a {END_DAY}, and{' '}
            {short(DAY_AFTER)} is Christmas, a bank holiday, followed by a weekend. Plan as if {short(addDays(R.end, -2))} were the
            real end.
          </p>
          <div className="mt-4">
            <ApplicationWindowBar recruitmentId={ID} />
          </div>
          <p className="text-sm text-gray-700 mt-3">
            Payment is online only, by debit or credit card, internet banking or UPI, through the gateway built into the form.
            Bank charges are yours, and the advertisement says the fee cannot be refunded or held over for another selection.{' '}
            <Pg>parts I and K</Pg>
          </p>
        </section>

        {/* 4 */}
        <section id="final" className="mt-10 scroll-mt-6" aria-labelledby="final-title">
          <h2 id="final-title" className={H2}>
            No second draft: when the UCO form becomes final
          </h2>
          <ol className="mt-4 space-y-2">
            {[
              {
                t: 'New registration',
                d: '“Click here for new registration” with your basic details. A provisional registration number and password appear on screen and come by SMS.',
              },
              {
                t: 'Uploads gate the form',
                d: 'The system will not move forward until the photo and signature meet the specification, and will not submit without the documents.',
              },
              {
                t: 'Submission is final',
                d: 'Name, category, date of birth, address, mobile and email are treated as final. No change is possible after submitting, in any field.',
              },
              {
                t: 'Fee paid',
                d: `Registration is complete only when the fee reaches the Bank online by ${short(R.end)}. An unpaid or failed payment leaves the application invalid.`,
              },
              {
                t: 'Printout kept',
                d: 'Print the system-generated form, check it, and keep it with the registration number and password. Do not post it to the Bank.',
              },
            ].map((s, i) => (
              <li key={s.t} className="rounded-xl border border-gray-200 bg-white p-3 flex gap-3">
                <span className="shrink-0 w-7 h-7 rounded-full bg-gray-900 text-white text-sm font-bold flex items-center justify-center">
                  {i + 1}
                </span>
                <span>
                  <span className="font-bold text-gray-900">{s.t}.</span> <span className="text-gray-700">{s.d}</span>
                </span>
              </li>
            ))}
          </ol>
          <p className="text-sm text-gray-700 mt-3">
            Two rules make a careless first attempt expensive. Nothing can be corrected, and a second application replaces the
            first: only the last completed one is kept and the earlier fee is forfeited. <Pg>part K note; general information 7</Pg>
          </p>
        </section>

        {/* 5 */}
        <section id="eligible" className="mt-10 scroll-mt-6" aria-labelledby="eligible-title">
          <h2 id="eligible-title" className={H2}>
            Eligible on {formatDate(ELIGIBILITY_ON)}?
          </h2>
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-2 text-sm">
            <div className="rounded-xl border border-gray-200 bg-white p-4">
              <p className="font-bold text-gray-900">Age</p>
              <p className="text-gray-700 mt-1">
                {MIN_AGE} to {MAX_AGE} in completed years: born on or after {BORN_FROM} and on or before {BORN_TO}. The
                advertisement prints one band and no category relaxation. <Pg>part A</Pg>
              </p>
            </div>
            <div className="rounded-xl border border-gray-200 bg-white p-4">
              <p className="font-bold text-gray-900">Qualification, one route</p>
              <ul className="text-gray-700 mt-1 list-disc pl-4 space-y-1">
                <li>Graduate with GARP’s FRM</li>
                <li>Graduate with PRMIA’s PRM</li>
                <li>Graduate with two years as CRO of a regulated lender required to have a Board-approved CRO</li>
              </ul>
              <p className="text-gray-500 mt-1">
                Desirable: CFA charter, CA or CMA. <Pg>part C</Pg>
              </p>
            </div>
            <div className="rounded-xl border border-gray-200 bg-white p-4">
              <p className="font-bold text-gray-900">Experience</p>
              <p className="text-gray-700 mt-1">
                Five years in corporate credit and risk management at AGM or above in a PSB, or similar roles at a regulated
                lender, including at least one year in each. Analytics and market, liquidity or operational risk count as
                desirable. <Pg>part C</Pg>
              </p>
            </div>
          </div>
          <p className="text-gray-700 mt-4">
            Meeting these is the entry ticket, not a place on the shortlist. Part G says the screening committee sets its own
            parameters, calls only the “most suitable”, and takes no representation about it. The next two sections are about
            that gap.
          </p>
        </section>

        {/* 6 */}
        <section id="proof" className="mt-10 scroll-mt-6" aria-labelledby="proof-title">
          <h2 id="proof-title" className={H2}>
            What your uploads must prove to the screening committee
          </h2>
          <p className="text-gray-700 mt-2">
            Shortlisting is done from the uploads, before any document check. Point 3 on page 1 says candidature will not be
            considered without them. Each requirement needs a file that shows it plainly.
          </p>
          <div className="mt-4 space-y-2">
            {PROOF.map((p) => (
              <div key={p.need} className="rounded-xl border border-gray-200 bg-white p-3 text-sm">
                <p className="font-bold text-gray-900">{p.need}</p>
                <p className="text-gray-700 mt-1">
                  <span className="font-semibold">Upload:</span> {p.file}
                </p>
                <p className="text-gray-600 mt-1">{p.tip}</p>
              </div>
            ))}
          </div>
          <p className="text-xs text-gray-500 mt-2">File limits from Annexure II (page 9). Photo and signature specifications are in the checklist below.</p>
        </section>

        {/* 7 */}
        <section id="history" className="mt-10 scroll-mt-6" aria-labelledby="history-title">
          <h2 id="history-title" className={H2}>
            Sixth time advertised: UCO Bank’s CRO drives since 2023
          </h2>
          <p className="text-gray-700 mt-2">
            The careers page carries notices for {DRIVES.length} Chief Risk Officer drives in three and a half years. The three
            before this one each ended with a notice that nobody was taken forward, and the November 2023 process was
            cancelled.
          </p>
          <div className="mt-4 rounded-2xl border border-gray-200 bg-white overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 text-left text-gray-600">
                <tr>
                  <th className="p-3 font-semibold">Advertisement</th>
                  <th className="p-3 font-semibold">Window</th>
                  <th className="p-3 font-semibold">Outcome posted</th>
                </tr>
              </thead>
              <tbody>
                {DRIVES.map((d) => (
                  <tr key={d.advt} className="border-t border-gray-100 align-top">
                    <td className="p-3">
                      <a href={d.href} target="_blank" rel="noopener noreferrer" className="text-blue-700 underline">
                        {d.advt}
                      </a>
                      <span className="block text-xs text-gray-500">
                        {d.mode}
                        {d.minAge ? `, minimum age ${d.minAge}` : ''}
                      </span>
                    </td>
                    <td className="p-3 text-gray-700">{d.window}</td>
                    <td className="p-3 text-gray-700">{d.outcome}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-gray-500 mt-2">
            The COM-60 result notice is dated 25.02.2024 on its face, though it refers to an advertisement of 06-11-2024; the
            file itself was created in February 2025.
          </p>
          <h3 className="text-lg font-black text-gray-900 mt-6">What the record does and does not tell you</h3>
          <ul className="mt-2 space-y-2 text-gray-700 list-disc pl-5">
            <li>
              It shows screening is real. In {NO_SHORTLIST} of the last three drives nobody cleared it, and in the other the
              completed selection process found no one suitable.
            </li>
            <li>
              It does not say why. UCO publishes no reasons, and the advertisement says it will not discuss screening, so
              anything beyond the notices is guesswork.
            </li>
            <li>
              It does mean a clear, well-documented application matters more than speed. The deadline is the easy part.
            </li>
            <li>The minimum age dropped from 45 in May 2023 to 40 from November 2023 onwards, widening the field.</li>
            <li>
              No extension notice appears against any of these CRO drives on the careers page, so plan on {short(R.end)}
              holding.
            </li>
          </ul>
        </section>

        {/* 8 */}
        <section id="changed" className="mt-10 scroll-mt-6" aria-labelledby="changed-title">
          <h2 id="changed-title" className={H2}>
            What changed since the August 2025 advertisement
          </h2>
          <p className="text-gray-700 mt-2">
            If you applied under COM-02, most of this notice will look familiar. Compared line by line, these are the only
            differences:
          </p>
          <div className="mt-4 rounded-2xl border border-gray-200 bg-white overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 text-left text-gray-600">
                <tr>
                  <th className="p-3 font-semibold">Item</th>
                  <th className="p-3 font-semibold">COM-02, Aug 2025</th>
                  <th className="p-3 font-semibold">COM-03, Dec 2026</th>
                </tr>
              </thead>
              <tbody>
                {CHANGED.map((c) => (
                  <tr key={c.what} className="border-t border-gray-100 align-top">
                    <td className="p-3 font-semibold text-gray-900">{c.what}</td>
                    <td className="p-3 text-gray-600">{c.before}</td>
                    <td className="p-3 text-gray-900">{c.now}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-gray-700 mt-3">
            <strong>Unchanged:</strong> {UNCHANGED}
          </p>
          <p className="text-sm text-gray-600 mt-2">
            A previous application carries nothing forward. The fee “cannot be held in reserve”, so this drive needs a new
            registration and a new payment.
          </p>
        </section>

        {/* 9 */}
        <section id="employed" className="mt-10 scroll-mt-6" aria-labelledby="employed-title">
          <h2 id="employed-title" className={H2}>
            Applying while serving in a PSB, PSU or government office
          </h2>
          <p className="text-gray-700 mt-2">
            Most eligible candidates are serving senior officers, and the advertisement adds steps that depend on an employer.
          </p>
          <ul className="mt-3 space-y-2 text-gray-700 list-disc pl-5">
            <li>
              A No Objection Certificate is due <strong>at the interview</strong>, not with the form. Without it the candidature
              is not considered, so ask early; it does not need to be ready by {short(R.end)}. <Pg>general information 12</Pg>
            </li>
            <li>If selected, a relieving letter and any required clearances are needed at engagement.</li>
            <li>Pending criminal cases have to be declared when applying, at interview and on reporting. <Pg>8</Pg></li>
            <li>
              The engagement is a three-year contract, extendable on review, ending automatically unless extended; either side
              can end it with 30 days’ notice. PF and pension do not apply, and taxes are borne by the officer. <Pg>part H; part D</Pg>
            </li>
          </ul>
        </section>

        {/* 10 */}
        <section id="date-check" className="mt-10 scroll-mt-6" aria-labelledby="check-title">
          <h2 id="check-title" className={H2}>
            Has the UCO Bank CRO last date changed? Check it yourself
          </h2>
          <p className="mt-2 rounded-xl border border-green-200 bg-green-50 p-3 text-green-900">
            <strong>No change.</strong> At {ROW_CHECK} the careers row still showed the 03 December 2026 advertisement
            with no corrigendum beside it.
          </p>
          <p className="text-gray-700 mt-3">
            UCO’s earlier CRO outcome notices mention “window advertisements” in leading newspapers as well as the website.
            Whatever a newspaper carries, this advertisement says in capitals that revisions and corrigenda are hosted on the
            Bank’s website only.
          </p>
          <figure className="mt-4">
            <div className="overflow-x-auto rounded-xl border border-gray-200 max-w-2xl">
              <a href="/images/how-to-check/uco-bank-cro-careers-listing.jpg" target="_blank" rel="noopener noreferrer" className="block">
                <Image
                  src="/images/how-to-check/uco-bank-cro-careers-listing.jpg"
                  width={742}
                  height={252}
                  loading="lazy"
                  alt="UCO Bank Job Opportunities table, row 1: Engagement of Chief Risk Officer (CRO) on Fixed Term Employment Basis, Advertisement No. HO/HRM/RECR/2026-27/COM-03, Click Here to Apply Online link, dated 03 December 2026, highlighted"
                  className="w-full h-auto min-w-[560px] sm:min-w-0"
                />
              </a>
            </div>
            <figcaption className="mt-1 text-xs text-gray-500">
              <span data-shared="hint" className="sm:hidden">
                Swipe sideways or tap to open full size.{' '}
              </span>
              Captured 4 Dec 2026. 1: post and advertisement number · 2: the apply link · 3: date posted. A date change would
              appear as a new line or file in this row.
            </figcaption>
          </figure>
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
            <div className="rounded-xl border border-green-200 bg-green-50 p-4">
              <p className="font-bold text-green-900">Believe it if</p>
              <ul className="mt-2 space-y-1 list-disc pl-5 text-green-900">
                <li>it is a PDF in this row on uco.bank.in, issued by the HRM Department, Head Office, Kolkata</li>
                <li>it names {R.advtNo}, not COM-01 or COM-02</li>
              </ul>
            </div>
            <div className="rounded-xl border border-red-200 bg-red-50 p-4">
              <p className="font-bold text-red-900">Doubt it if</p>
              <ul className="mt-2 space-y-1 list-disc pl-5 text-red-900">
                <li>it gives 12 Aug – 2 Sep 2025, which were COM-02’s dates</li>
                <li>it arrives as a forward or video with no uco.bank.in link</li>
              </ul>
            </div>
          </div>
          <h3 className="text-lg font-black text-gray-900 mt-6">Our checks</h3>
          <ul className="mt-2 space-y-2 text-sm">
            {[...R.changes].reverse().map((c) => (
              <li key={c.text} className="rounded-lg border border-gray-200 bg-white p-3">
                <span className="font-semibold text-gray-900">{formatDate(c.date)}:</span>{' '}
                <span className="text-gray-700">{c.text}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* 11 */}
        <section id="after" className="mt-10 scroll-mt-6" aria-labelledby="after-title">
          <h2 id="after-title" className={H2}>
            Once the window shuts: screening, interview, outcome notice
          </h2>
          <p className="text-gray-700 mt-2">
            No test, no admit card. A screening committee checks eligibility from the uploads, shortlists, and invites the
            chosen few by email. Shortlisting is provisional; documents are verified later, and anyone found ineligible at the
            interview is not allowed to sit it. <Pg>page 1 points 4–5; part G</Pg>
          </p>
          <div className="mt-4">
            <KeyDatesTimeline recruitmentId={ID} />
          </div>
          <p className="text-gray-700 mt-4">
            For timing, the only complete pair on record is COM-02: it closed on 2 Sep 2025 and its outcome notice is dated
            15 Oct 2025, {LAST_GAP} days later. That is one drive, not a promise for this one. Keep the registration email
            address active and read the careers page, where UCO says shortlists and results are posted.
          </p>
        </section>

        {/* 12 */}
        <section id="checklist" className="mt-10 scroll-mt-6" aria-labelledby="checklist-title">
          <h2 id="checklist-title" className={H2}>
            UCO Bank CRO application checklist
          </h2>
          <p className="text-gray-700 mt-2 mb-4">
            Saved in this browser only. The last group is a fallback; the plan is to be done by {short(addDays(R.end, -2))}.
          </p>
          <PriorityTracker groups={CHECKLIST} storageKey="uco-cro-2026-checklist" />
        </section>

        {/* FAQ */}
        <section id="faq" className="mt-10 scroll-mt-6" aria-labelledby="faq-title">
          <h2 id="faq-title" className={H2}>
            Four details from the advertisement’s small print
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
          organisation="UCO Bank"
          sources={[
            { label: `UCO Bank advertisement ${R.advtNo}, dated 03-12-2026 (PDF)`, href: R.noticeUrl },
            { label: 'UCO Bank careers: Job Opportunities', href: R.sourcePage },
            { label: 'Previous CRO advertisement 2025-26/COM-02 (PDF)', href: 'https://www.uco.bank.in/documents/20120/388920/Notification+Chief+Risk+Officer.pdf/aa69cb7f-e809-3b19-f7dd-a3f3b70b9c62?t=1754973293062' },
            { label: 'Outcome notices for COM-60, COM-01 and COM-02 (PDFs, linked in the history table)', href: DRIVES[2].href },
          ]}
          updates={[
            { date: '2026-12-04', text: 'Page published; apply-link status and form closing time added the same evening.' },
            {
              date: '2026-12-05',
              text: 'Top box reshaped as a short answer with source, check time and a calendar reminder; earlier last dates, the Union Bank comparison and the cancelled 2023 drive added.',
            },
          ]}
        />
      </div>
    </article>
  );
}
