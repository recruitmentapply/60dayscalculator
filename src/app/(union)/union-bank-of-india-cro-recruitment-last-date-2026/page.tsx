// One question drives this page: can a senior risk professional get a complete, paid Union Bank of India
// CRO application in by 11:59:59 PM on 21 December 2026, judged entirely on where they stood on 1 December?
// Facts come from the notification dated 30.11.2026, the ekam career portal and the bank's earlier CRO
// notices. Shared tools are components; shared explanations live on /how-we-check-dates/.
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import LastDateCountdown from '@/components/recruitment/LastDateCountdown';
import KeyDatesTimeline from '@/components/recruitment/KeyDatesTimeline';
import ApplicationWindowBar from '@/components/recruitment/ApplicationWindowBar';
import PriorityTracker from '@/components/recruitment/PriorityTracker';
import RelatedLastDates from '@/components/recruitment/RelatedLastDates';
import PageTrail from '@/components/recruitment/PageTrail';
import { siteConfig, MAINTAINER, MAINTAINER_URL } from '@/lib/config';
import { RECRUITMENTS, addDays, daysBetween, formatDate } from '@/lib/recruitments';
import { CHECKLIST, DV_DOCS, FAQ, NOTICES, VS_UCO } from './content';

const ID = 'union-bank-cro-2026';
const R = RECRUITMENTS.find((x) => x.id === ID)!;
const UCO = RECRUITMENTS.find((x) => x.id === 'uco-bank-cro-2026');
const PATH = R.pageUrl!;
const LAST = formatDate(R.end);
const START = formatDate(R.start);
const CHECKED = formatDate(R.checkedOn);
const CHECK_TIME = '6:25 PM IST';
const H1 = 'Union Bank of India Chief Risk Officer Recruitment: Last Date to Apply 2026 Is 21 December';
const TITLE = `Union Bank of India CRO Recruitment 2026: Apply by ${LAST.replace(/ \d{4}$/, '')}, 11:59 PM – Cut-off, Portal, Past Drives`;
const CUT_OFF = '2026-12-01';
const MIN_AGE = 35;
const MAX_AGE = 55;
const PORTAL_CARD = '16 days to apply';

const WEEKDAY = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const weekday = (iso: string) => WEEKDAY[new Date(`${iso}T00:00:00Z`).getUTCDay()];
const short = (iso: string) => formatDate(iso).replace(/ \d{4}$/, '');
const shiftYears = (iso: string, years: number) => `${+iso.slice(0, 4) + years}${iso.slice(4)}`;

// Computed so the text stays right if the bank moves a date.
const SPAN = daysBetween(R.start, R.end) + 1;
const WEEKEND = Array.from({ length: SPAN }, (_, i) => addDays(R.start, i)).filter((d) => ['Saturday', 'Sunday'].includes(weekday(d))).length;
const BORN_FROM = formatDate(addDays(shiftYears(CUT_OFF, -(MAX_AGE + 1)), 1));
const BORN_TO = formatDate(shiftYears(CUT_OFF, -MIN_AGE));
const DAYS_LEFT_AT_CHECK = daysBetween(R.checkedOn, R.end);
// October 2022 drive: closed 8 Nov 2022, interviews 7 Dec 2022, selection announced 28 Mar 2023.
const GAP_INTERVIEW = daysBetween('2022-11-08', '2022-12-07');
const GAP_RESULT = daysBetween('2022-11-08', '2023-03-28');

const DESCRIPTION = `Union Bank of India Chief Risk Officer (contractual, Mumbai): apply and pay on the ekam portal by 11:59:59 PM on ${weekday(R.end)} ${LAST}. Age ${MIN_AGE}–${MAX_AGE}, certification and experience all judged on ${formatDate(CUT_OFF)}; the bank's CRO notices since 2020; how it compares with UCO Bank's CRO call.`;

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

export default function UnionBankCroLastDatePage() {
  const toolSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'Union Bank of India CRO 2026 Deadline Countdown and Checklist',
    url: `${siteConfig.url}${PATH}`,
    description: DESCRIPTION,
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Any',
    browserRequirements: 'Requires JavaScript',
    isAccessibleForFree: true,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
    inLanguage: 'en-IN',
    featureList: [
      `Countdown to 11:59 PM IST on ${LAST}`,
      'Every Union Bank CRO notice since 2020, with dates and outcomes',
      'Side-by-side with UCO Bank’s December 2026 CRO notice',
      'Checklist grouped by do-by date, saved in your browser',
      'Annotated screenshots of the ekam career portal',
    ],
    screenshot: `${siteConfig.url}/images/how-to-check/union-bank-cro-job-details.jpg`,
    author: { '@type': 'Person', name: MAINTAINER, url: `${siteConfig.url}${MAINTAINER_URL}` },
    publisher: { '@type': 'Organization', name: siteConfig.publisher.name, url: siteConfig.url },
    dateModified: R.checkedOn,
  };

  return (
    <article
      data-unique-scope={`recruitment:${ID}`}
      data-names="Union Bank of India|Union Bank|UBI|Chief Risk Officer|Chief Risk Officers|CRO"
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
          Notification dated 30.11.2026 · checked {CHECKED}, {CHECK_TIME}
        </p>
        <h1 className="text-[26px] sm:text-4xl font-black text-gray-900 leading-tight mt-1">{H1}</h1>
        <p className="text-sm text-gray-600 mt-2">
          <a href={R.noticeUrl} target="_blank" rel="noopener noreferrer" className="text-blue-700 underline">
            notification (9 pages)
          </a>{' '}
          ·{' '}
          <a href={R.applyUrl} target="_blank" rel="noopener noreferrer" className="text-blue-700 underline">
            ekam career portal
          </a>{' '}
          · by{' '}
          <Link href={MAINTAINER_URL} className="text-blue-700 underline">
            {MAINTAINER}
          </Link>
        </p>
      </header>

      <div className="rounded-2xl bg-gray-900 text-white p-4 sm:p-5 mb-5">
        <p className="text-xs font-bold uppercase tracking-wide text-orange-300">Union Bank of India CRO closes</p>
        <p className="text-2xl sm:text-3xl font-black mt-1">
          {weekday(R.end)}, {LAST}, 11:59:59 PM
        </p>
        <ul className="mt-2 space-y-1 text-gray-100 text-base leading-relaxed">
          <li>Online application and fee payment, on the ekam portal only.</li>
          <li>
            Age {MIN_AGE}–{MAX_AGE}, qualification, certification and experience are all judged as of {formatDate(CUT_OFF)}.
          </li>
          <li>One post, unreserved, Central Office Mumbai; three-year contract, up to five.</li>
          <li>No corrigendum as of {CHECKED}, {CHECK_TIME}.</li>
        </ul>
      </div>

      <LastDateCountdown recruitmentId={ID} label="Union Bank of India CRO" />

      <div className="max-w-3xl">
        {/* 1 */}
        <section id="window" className="mt-10 scroll-mt-6" aria-labelledby="window-title">
          <h2 id="window-title" className={H2}>
            1 to 21 December, ending at 11:59:59 PM
          </h2>
          <p className="text-gray-700 mt-2">
            The schedule of events gives exact times at both ends, 00:00:00 hrs on {START} and 23:59:59 hrs on {LAST}. That
            makes {SPAN} days, {WEEKEND} of them weekend days, and the last is a {weekday(R.end)}.
          </p>
          <div className="mt-4">
            <ApplicationWindowBar recruitmentId={ID} />
          </div>
          <p className="text-gray-700 mt-4">
            <strong>Trust the date, not the portal’s counter.</strong> On the afternoon of {short(R.checkedOn)} the opportunity
            card on ekam read “{PORTAL_CARD}”, while {DAYS_LEFT_AT_CHECK} calendar days remained to {short(R.end)} and the job
            page itself showed “Last date to apply 21/12/2026”. A counter that rounds down is harmless early on and confusing
            in the final days.
          </p>
          <p className="text-sm text-gray-700 mt-3">
            Not given anywhere: a print deadline, an edit window, or any date for shortlisting or the interview.
          </p>
        </section>

        {/* 2 */}
        <section id="cut-off" className="mt-10 scroll-mt-6" aria-labelledby="cutoff-title">
          <h2 id="cutoff-title" className={H2}>
            Everything is measured on the opening day, 1 December
          </h2>
          <p className="text-gray-700 mt-2">
            Section 4 fixes one cut-off for age, education, certification and work experience: {formatDate(CUT_OFF)}. Days
            worked during the application window do not count towards the five years.
          </p>
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-2 text-sm">
            <div className="rounded-xl border border-gray-200 bg-white p-4">
              <p className="font-bold text-gray-900">Age</p>
              <p className="text-gray-700 mt-1">
                {MIN_AGE} to {MAX_AGE}: born on or after {BORN_FROM} and on or before {BORN_TO}. The one post is unreserved and
                the notification prints no relaxation.
              </p>
            </div>
            <div className="rounded-xl border border-gray-200 bg-white p-4">
              <p className="font-bold text-gray-900">Certification</p>
              <p className="text-gray-700 mt-1">
                The date of passing is the date on the certificate, or the date the result was posted online if the institute
                certifies it. An FRM or PRM awarded after {short(CUT_OFF)} does not qualify. <Cl>11 iv</Cl>
              </p>
            </div>
            <div className="rounded-xl border border-gray-200 bg-white p-4">
              <p className="font-bold text-gray-900">Experience</p>
              <p className="text-gray-700 mt-1">
                Five years at AGM level or higher handling corporate credit and risk management, with a minimum of one year
                on each side, completed by {short(CUT_OFF)}.
              </p>
            </div>
          </div>
          <p className="text-sm text-gray-700 mt-4">
            This is stricter than Union Bank’s own last CRO notice. In October 2022 age was counted on 1 Oct 2022 but
            qualification and experience on the closing date, 8 Nov 2022, so the application window itself counted.
          </p>
        </section>

        {/* 3 */}
        <section id="portal" className="mt-10 scroll-mt-6" aria-labelledby="portal-title">
          <h2 id="portal-title" className={H2}>
            Locked at sign-up, locked again at payment
          </h2>
          <ol className="mt-4 space-y-2">
            {[
              ['Sign up', 'First, middle and last name, mobile number and email ID. These cannot be edited after sign-up, so type them as they appear in your service records.'],
              ['Fill in and upload', 'Recent colour passport photo, signature, CV or resume, and educational and professional certificates. Unsupported or incomplete applications are rejected.'],
              ['Check before paying', 'The notification says to verify and modify the form before payment, because no change is permitted after it.'],
              ['Pay', `₹1,180 including GST, or ₹177 for SC, ST and PwBD, by net banking, card or UPI. Gateway charges are yours.`],
              ['Successful transaction', 'Only then is the application valid and complete. Print the system-generated form.'],
            ].map(([t, d], i) => (
              <li key={t} className="rounded-xl border border-gray-200 bg-white p-3 flex gap-3">
                <span className="shrink-0 w-7 h-7 rounded-full bg-blue-900 text-white text-sm font-bold flex items-center justify-center">
                  {i + 1}
                </span>
                <span className="text-gray-700">
                  <span className="font-bold text-gray-900">{t}.</span> {d}
                </span>
              </li>
            ))}
          </ol>
          <p className="text-sm text-gray-600 mt-3">
            Notification section 7 and clause B. The ekam portal adds its own warning that no modification request may be
            considered after submission.
          </p>
        </section>

        {/* 4 */}
        <section id="committee" className="mt-10 scroll-mt-6" aria-labelledby="committee-title">
          <h2 id="committee-title" className={H2}>
            What decides it: the selection committee and one interview score
          </h2>
          <p className="text-gray-700 mt-2">
            Eligibility needs a graduate degree plus GARP’s FRM, PRMIA’s PRM, or two years as CRO of a regulated lender that
            must appoint one with Board approval. CFA, CA or CMA is desirable. The experience clause carries a qualifier worth
            reading twice: “similar roles” in a regulated lending entity count only “in the opinion of the CRO recruiting PSB and
            its CRO Selection Committee”.
          </p>
          <ul className="mt-3 space-y-2 text-gray-700 list-disc pl-5">
            <li>
              Shortlisting is from qualifications, suitability and experience; meeting the minimum does not earn an interview.{' '}
              <Cl>9 i–iii</Cl>
            </li>
            <li>
              Final selection is on interview marks alone, though the bank may change the method depending on numbers.{' '}
              <Cl>9 ii</Cl>
            </li>
            <li>Remuneration is negotiated, on a cost-to-company basis, with tax deducted at source.</li>
          </ul>
          <h3 className="text-lg font-black text-gray-900 mt-6">Originals to carry if called</h3>
          <ul className="mt-2 space-y-1 text-gray-700 list-disc pl-5">
            {DV_DOCS.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>
          <p className="text-sm text-gray-600 mt-2">
            Self-attested copies plus originals; without the originals the process stops there. <Cl>10 ii–iii</Cl>
          </p>
        </section>

        {/* 5 */}
        <section id="role" className="mt-10 scroll-mt-6" aria-labelledby="role-title">
          <h2 id="role-title" className={H2}>
            The role: CGM rank, reporting to the MD &amp; CEO
          </h2>
          <ul className="mt-3 space-y-2 text-gray-700 list-disc pl-5">
            <li>Equivalent designation Chief General Manager (TEGS-VIII); reports to the MD &amp; CEO and the Risk Management Committee of the Board.</li>
            <li>Three-year term, extendable one year at a time to five, with annual performance review; no claim to regular employment.</li>
            <li>Attends Credit Approval Committee meetings; convenes CRMC, ALCO and the business continuity committee.</li>
            <li>Represents the bank at IBA, CAFRA, CORDEX and similar risk forums.</li>
          </ul>
        </section>

        {/* 6 */}
        <section id="history" className="mt-10 scroll-mt-6" aria-labelledby="history-title">
          <h2 id="history-title" className={H2}>
            Union Bank’s CRO notices since 2020
          </h2>
          <p className="text-gray-700 mt-2">The recruitment page still links three earlier calls for this post:</p>
          <div className="mt-4 space-y-2">
            {NOTICES.map((n) => (
              <div key={n.label} className="rounded-xl border border-gray-200 bg-white p-3 text-sm">
                <p className="font-bold text-gray-900">
                  <a href={n.href} target="_blank" rel="noopener noreferrer" className="text-blue-700 underline">
                    {n.label}
                  </a>{' '}
                  <span className="font-normal text-gray-600">· {n.window}</span>
                </p>
                <p className="text-gray-700 mt-1">
                  {n.note}
                  {n.extra ? (
                    <>
                      {' '}
                      (
                      <a href={n.extra.href} target="_blank" rel="noopener noreferrer" className="text-blue-700 underline">
                        {n.extra.label}
                      </a>
                      )
                    </>
                  ) : null}
                </p>
              </div>
            ))}
          </div>
          <ul className="mt-4 space-y-2 text-gray-700 list-disc pl-5">
            <li>
              In 2022 the interviews came {GAP_INTERVIEW} days after applications closed, and the selection was announced{' '}
              {GAP_RESULT} days after. That is one drive, not a timetable for this one.
            </li>
            <li>The only extension notice on the page is the 2020 one, which cited the lockdown.</li>
            <li>
              The age band has been 35 to 55 in every notice. The tenure rule of three years, extendable to five, was already in
              the 2022 notice.
            </li>
          </ul>
          <div className="mt-4">
            <KeyDatesTimeline recruitmentId={ID} />
          </div>
        </section>

        {/* 7 */}
        <section id="vs-uco" className="mt-10 scroll-mt-6" aria-labelledby="vsuco-title">
          <h2 id="vsuco-title" className={H2}>
            Also applying to UCO Bank’s CRO post?
          </h2>
          <p className="text-gray-700 mt-2">
            Two public sector banks are hiring a Chief Risk Officer in the same month, and their qualification and experience
            wording is the same. The practical differences are dates, age and fees.
          </p>
          <div className="mt-4 rounded-2xl border border-gray-200 bg-white overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 text-left text-gray-600">
                <tr>
                  <th className="p-3 font-semibold">Item</th>
                  <th className="p-3 font-semibold">Union Bank</th>
                  <th className="p-3 font-semibold">UCO Bank</th>
                </tr>
              </thead>
              <tbody>
                {VS_UCO.map((r) => (
                  <tr key={r.item} className="border-t border-gray-100 align-top">
                    <td className="p-3 font-semibold text-gray-900">{r.item}</td>
                    <td className="p-3 text-gray-700">{r.union}</td>
                    <td className="p-3 text-gray-700">{r.uco}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-gray-700 mt-3">
            Someone aged 56 or 57 fits only UCO; someone aged 35 to 39 fits only Union Bank.
            {UCO?.pageUrl ? (
              <>
                {' '}
                Our{' '}
                <Link href={UCO.pageUrl} className="text-blue-700 underline">
                  UCO Bank CRO page
                </Link>{' '}
                covers that notice.
              </>
            ) : null}
          </p>
        </section>

        {/* 8 */}
        <section id="date-check" className="mt-10 scroll-mt-6" aria-labelledby="check-title">
          <h2 id="check-title" className={H2}>
            Has the Union Bank CRO last date changed? Where to look
          </h2>
          <p className="mt-2 rounded-xl border border-green-200 bg-green-50 p-3 text-green-900">
            <strong>Same date.</strong> At {CHECK_TIME} on {CHECKED} the portal’s job page said 21/12/2026, and the recruitment
            page listed only the notification and the apply link.
          </p>
          <p className="text-gray-700 mt-3">
            Addenda and corrigenda will appear only on unionbankofindia.bank.in under Recruitments, and the bank says it will
            not write separately to anyone. Two places to compare:
          </p>
          <figure className="mt-4">
            <div className="rounded-xl border border-gray-200 max-w-md">
              <a href="/images/how-to-check/union-bank-cro-portal-card.jpg" target="_blank" rel="noopener noreferrer" className="block">
                <Image
                  src="/images/how-to-check/union-bank-cro-portal-card.jpg"
                  width={560}
                  height={432}
                  loading="lazy"
                  alt="Union Bank ekam career portal, Current Opportunities, with the Chief Risk Officer on Contractual Basis card and its label 16 days to apply highlighted"
                  className="w-full h-auto"
                />
              </a>
            </div>
            <figcaption className="mt-1 text-xs text-gray-500">
              ekam Current Opportunities, {CHECKED}. 1: the only opening listed · 2: the day counter.
            </figcaption>
          </figure>
          <figure className="mt-4">
            <div className="overflow-x-auto rounded-xl border border-gray-200 max-w-2xl">
              <a href="/images/how-to-check/union-bank-cro-job-details.jpg" target="_blank" rel="noopener noreferrer" className="block">
                <Image
                  src="/images/how-to-check/union-bank-cro-job-details.jpg"
                  width={800}
                  height={372}
                  loading="lazy"
                  alt="Union Bank ekam job details page for Chief Risk Officer on Contractual Basis showing Last date to apply 21/12/2026 and a Roles and Responsibilities box filled with repeated placeholder text, both highlighted"
                  className="w-full h-auto min-w-[560px] sm:min-w-0"
                />
              </a>
            </div>
            <figcaption className="mt-1 text-xs text-gray-500">
              <span data-shared="hint" className="sm:hidden">
                Swipe sideways or tap to open full size.{' '}
              </span>
              ekam job details, {CHECKED}. 1: the last date · 2: placeholder text where the job role should be; the notification
              has the real list.
            </figcaption>
          </figure>
          <h3 className="text-lg font-black text-gray-900 mt-6">Writing to the help desk</h3>
          <p className="text-gray-700 mt-1">
            The notification gives recruitment@unionbankofindia.bank.in; the portal page shows recruitment@unionbankofindia.bank.
            Use the subject “Appointment of Chief Risk Officer on Contractual Basis - Union Bank of India”: the portal warns that
            mail without a proper subject is quarantined, and asks for file-upload problems to be sent there with the file.
          </p>
          <h3 className="text-lg font-black text-gray-900 mt-6">Check record</h3>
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
        <section id="checklist" className="mt-10 scroll-mt-6" aria-labelledby="checklist-title">
          <h2 id="checklist-title" className={H2}>
            Before 21 December: Union Bank CRO checklist
          </h2>
          <p className="text-gray-700 mt-2 mb-4">
            Stored in this browser only. The plan is to have paid by {short(addDays(R.end, -2))}.
          </p>
          <PriorityTracker groups={CHECKLIST} storageKey="union-cro-2026-checklist" />
        </section>

        {/* FAQ */}
        <section id="faq" className="mt-10 scroll-mt-6" aria-labelledby="faq-title">
          <h2 id="faq-title" className={H2}>
            Short answers from the notification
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
          organisation="Union Bank of India"
          sources={[
            { label: 'Notification: Recruitment of Chief Risk Officer on Contractual Basis, dated 30.11.2026 (PDF)', href: R.noticeUrl },
            { label: 'Union Bank of India recruitment page', href: R.sourcePage },
            { label: 'ekam career portal', href: R.applyUrl! },
            { label: 'Earlier CRO notices of 2020 and 2022, and the 2023 result (PDFs, linked in the history section)', href: NOTICES[2].href },
          ]}
          updates={[{ date: R.checkedOn, text: 'Page published.' }]}
        />
      </div>
    </article>
  );
}
