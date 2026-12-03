// Built around one question: what does SBI's 20 December closing date actually mean for an applicant?
// Every claim comes from advertisement CRPD/SCO/2026-27/32, the SBI careers page, or the official
// IBPS-hosted application page and its How to Apply, FAQ and Points to be Noted documents.
// Shared tools are components; shared explanations live on /how-we-check-dates/. See README part 3.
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
import { SBI_SCO_DEADLINES, SBI_SCO_CHECKED_ON, SBI_CAREERS } from '@/lib/sbi-extensions';
import { CHECKLIST, READING, STAGES, STALE_SIGNS, CASES, TONE } from './content';

const ID = 'sbi-rajbhasha-adhikari-2026';
const R = RECRUITMENTS.find((x) => x.id === ID)!;
const PATH = R.pageUrl!;
const LAST = formatDate(R.end);
const START = formatDate(R.start);
const PRINT = formatDate(R.printEnd!);
const CHECKED = formatDate(R.checkedOn);
const H1 = 'SBI Rajbhasha Adhikari Last Date 2026';
const TITLE = `SBI Rajbhasha Adhikari Last Date 2026: What the ${LAST.replace(/ \d{4}$/, '')} Closing Date Means`;
const HINDI_NOTICE =
  'https://sbi.bank.in/documents/77530/57941334/01122026_SBI+-+CRPD-SCO-2026-27_32+-+Hindi.pdf/e230c462-5474-b42d-c889-24925a105b9c?t=1796104744849';

const WEEKDAY = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const weekday = (iso: string) => WEEKDAY[new Date(`${iso}T00:00:00Z`).getUTCDay()];

// Window facts, computed from the dates so they stay right if SBI changes them.
const WINDOW_DAYS = daysBetween(R.start, R.end) + 1;
const WEEKEND_DAYS = Array.from({ length: WINDOW_DAYS }, (_, i) => addDays(R.start, i)).filter((d) =>
  ['Saturday', 'Sunday'].includes(weekday(d)),
).length;
const PRINT_TAIL = daysBetween(R.end, R.printEnd!);
const END_DAY = weekday(R.end);
const DESCRIPTION = `SBI Rajbhasha Adhikari 2026 closes on ${END_DAY} ${LAST} for registration, fee and edits together; printing runs to ${PRINT}. What the date means, how to verify an extension, and a deadline checklist.`;

const H2 = 'text-2xl font-black text-gray-900';

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: `${siteConfig.url}${PATH}` },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    type: 'website',
    url: `${siteConfig.url}${PATH}`,
    images: [{ url: '/images/sbi-rajbhasha-adhikari-last-date-2026.jpg', width: 1200, height: 630, alt: `${H1}: ${LAST}` }],
  },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
};

function Src({ children }: { children: React.ReactNode }) {
  return <span className="text-xs text-gray-500">({children})</span>;
}

const MEANINGS = [
  {
    t: 'Three deadlines, not one',
    d: 'Registration, fee payment and editing all end on the same day. There is no grace day for paying after you register.',
    s: 'IBPS page',
  },
  {
    t: 'A date with no time',
    d: 'Neither SBI nor IBPS prints a closing hour, and SBI accepts no responsibility for failures caused by website load. Treat the afternoon as the real limit.',
    s: 'Points to be Noted 2',
  },
  {
    t: `A ${END_DAY}`,
    d: `Online payment works on a ${END_DAY}, but your bank branch does not. If a payment fails and you need the bank’s help, ${weekday(addDays(R.end, -1))} ${formatDate(addDays(R.end, -1))} is the last chance: as the month’s third Saturday it is normally a bank working day. Check with your branch.`,
    s: 'calendar; RBI Saturday rule',
  },
  {
    t: 'The moment your fee must be through',
    d: 'Registration counts as complete only when the fee is deposited on or before the last date for payment. A form submitted on the last day with a payment that fails is not an application.',
    s: 'Points to be Noted 1',
  },
  {
    t: 'The end of corrections, permanently',
    d: 'After the window closes SBI allows no change “under any circumstances” and rejects requests by post, email or in person.',
    s: 'Points to be Noted 3',
  },
  {
    t: 'Not the print deadline',
    d: `Printing until ${PRINT} lets you re-print what you already submitted. It does not let anyone apply or pay late.`,
    s: 'IBPS page',
  },
];

export default function SbiRajbhashaAdhikariLastDatePage() {
  const extendedAds = SBI_SCO_DEADLINES.filter((x) => x.final !== x.printed);
  const addedDays = extendedAds.map((x) => daysBetween(x.printed, x.final));

  const toolSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'SBI Rajbhasha Adhikari 2026 Last Date Countdown and Deadline Checklist',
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
      `Day-by-day view of the window from ${START} to ${PRINT}`,
      'Deadline checklist grouped by do-by date, saved in your browser',
      'SBI 2026-27 specialist officer extension record, printed vs final last date',
      'Annotated screenshots of the SBI careers card and the IBPS dates table',
    ],
    screenshot: `${siteConfig.url}/images/how-to-check/sbi-rajbhasha-application-dates.jpg`,
    author: { '@type': 'Person', name: MAINTAINER, url: `${siteConfig.url}${MAINTAINER_URL}` },
    publisher: { '@type': 'Organization', name: siteConfig.publisher.name, url: siteConfig.url },
    dateModified: R.checkedOn,
  };

  return (
    <article
      data-unique-scope={`recruitment:${ID}`}
      data-names="SBI|State Bank of India|Rajbhasha Adhikari|राजभाषा अधिकारी|IBPS"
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
          Advt. {R.advtNo} · sources re-checked {CHECKED}, 10:40 AM IST
        </p>
        <h1 className="text-[26px] sm:text-4xl font-black text-gray-900 leading-tight mt-1">{H1}</h1>
        <p className="text-gray-700 mt-1" lang="hi">
          SBI {R.hindiName} अंतिम तिथि 2026: {LAST}
        </p>
        <p className="text-sm text-gray-600 mt-2">
          <a href={R.noticeUrl} target="_blank" rel="noopener noreferrer" className="text-blue-700 underline">
            English PDF
          </a>{' '}
          ·{' '}
          <a href={HINDI_NOTICE} target="_blank" rel="noopener noreferrer" className="text-blue-700 underline">
            हिंदी PDF
          </a>{' '}
          ·{' '}
          <a href={R.applyUrl} target="_blank" rel="noopener noreferrer" className="text-blue-700 underline">
            official application page
          </a>{' '}
          · by{' '}
          <Link href={MAINTAINER_URL} className="text-blue-700 underline">
            {MAINTAINER}
          </Link>
        </p>
      </header>

      <div className="rounded-2xl bg-gray-900 text-white p-4 sm:p-5 mb-5">
        <p className="text-xs font-bold uppercase tracking-wide text-orange-300">Official application closing date</p>
        <p className="text-2xl sm:text-3xl font-black mt-1">
          {END_DAY}, {LAST}
        </p>
        <p className="text-base leading-relaxed mt-2 text-gray-100">
          One date closes three things at once: registration, fee payment and editing. No closing hour is printed. Only
          printing continues, until {PRINT}. No extension has been announced.
        </p>
      </div>

      <LastDateCountdown recruitmentId={ID} label="SBI Rajbhasha Adhikari" />

      <div className="max-w-3xl">
        {/* 1 */}
        <section id="closing-date" className="mt-10 scroll-mt-6" aria-labelledby="closing-title">
          <h2 id="closing-title" className={H2}>
            SBI Rajbhasha Adhikari 2026 – Official Application Closing Date
          </h2>
          <p className="text-gray-700 mt-2">
            The dates are split across three official places, and two of them appear only on the IBPS form. This is where each
            one is printed.
          </p>
          <div className="mt-4 rounded-2xl border border-gray-200 bg-white overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 text-left text-gray-600">
                <tr>
                  <th className="p-3 font-semibold">Date</th>
                  <th className="p-3 font-semibold">Opens or closes</th>
                  <th className="p-3 font-semibold">Printed on</th>
                </tr>
              </thead>
              <tbody>
                {[
                  [START, 'Registration and fee payment open', 'Careers card, IBPS page, PDF p. 1'],
                  [LAST, 'Registration closes', 'Careers card, IBPS page, PDF p. 1'],
                  [LAST, 'Fee payment closes', 'IBPS page, PDF p. 1'],
                  [LAST, 'Editing closes', 'IBPS page only'],
                  [PRINT, 'Printing your application closes', 'IBPS page only'],
                  ['No hour', 'Closing time', 'Not printed anywhere'],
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
        </section>

        {/* 2 */}
        <section id="window" className="mt-10 scroll-mt-6" aria-labelledby="window-title">
          <h2 id="window-title" className={H2}>
            How Long Is the SBI Rajbhasha Adhikari Application Window Open?
          </h2>
          <p className="text-gray-700 mt-2">
            <strong>{WINDOW_DAYS} calendar days</strong>, {START} to {LAST}, both included. {WEEKEND_DAYS} of them fall on a
            Saturday or Sunday; the window opens on a {weekday(R.start)} and closes on a {END_DAY}. After it, a {PRINT_TAIL}-day
            print-only tail runs to {PRINT}.
          </p>
          <div className="mt-4">
            <ApplicationWindowBar recruitmentId={ID} />
          </div>
          <ul className="mt-4 space-y-2 text-gray-700 list-disc pl-5">
            <li>
              <strong>Your age, degree and experience are judged on 31 Oct 2026</strong>, a month before the window opened.
              Applying on day 1 or day {WINDOW_DAYS} changes none of them. <Src>PDF pp. 1, 3, 4</Src>
            </li>
            <li>
              <strong>Your OBC non-creamy-layer status is judged on the last date of registration</strong>, not on 31 October.
              The OBC certificate shown at interview must be issued between 1 Apr 2026 and the interview date.{' '}
              <Src>PDF p. 3</Src>
            </li>
            <li>
              <strong>The usable window is shorter if your files are not ready.</strong> A saved form can be reopened only three
              times, so the photo, signature, thumb impression, declaration and up to 10 PDFs should be ready before you start.{' '}
              <Src>How to Apply</Src>
            </li>
          </ul>
        </section>

        {/* 3 */}
        <section id="meaning" className="mt-10 scroll-mt-6" aria-labelledby="meaning-title">
          <h2 id="meaning-title" className={H2}>
            What Does the Application Closing Date Actually Mean?
          </h2>
          <p className="text-gray-700 mt-2">
            {LAST} is more than “the day the form closes”. Read against SBI’s own rules, it means six separate things.
          </p>
          <ol className="mt-4 space-y-2">
            {MEANINGS.map((m, i) => (
              <li key={m.t} className="flex gap-3 rounded-xl border border-gray-200 bg-white p-4">
                <span className="w-7 h-7 shrink-0 rounded-full bg-gray-900 text-white font-black flex items-center justify-center text-sm">
                  {i + 1}
                </span>
                <span>
                  <span className="block font-bold text-gray-900">{m.t}</span>
                  <span className="text-gray-700">{m.d}</span> <Src>{m.s}</Src>
                </span>
              </li>
            ))}
          </ol>

          <h3 className="text-lg font-black text-gray-900 mt-6">How to read SBI’s deadline wording without misreading it</h3>
          <div className="mt-3 space-y-2">
            {READING.map((x) => (
              <div key={x.see} className="rounded-xl border border-gray-200 bg-white p-3">
                <p className="font-mono text-[13px] text-gray-900 bg-gray-50 rounded px-2 py-1 break-words">{x.see}</p>
                <p className="text-sm text-gray-700 mt-2">
                  {x.means} <Src>{x.where}</Src>
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 4 */}
        <section id="submission" className="mt-10 scroll-mt-6" aria-labelledby="submission-title">
          <h2 id="submission-title" className={H2}>
            Application Deadline vs Final Submission – Understand the Difference
          </h2>
          <p className="text-gray-700 mt-2">
            The deadline is SBI’s. Final submission is yours, and it is only one of four stages. Many candidates stop at stage 1
            and believe they have applied.
          </p>
          <ol className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2">
            {STAGES.map((s, i) => (
              <li key={s.name} className="rounded-xl border border-gray-200 bg-white p-3 flex flex-col">
                <span className="text-xs font-bold text-gray-500">Stage {i + 1}</span>
                <span className="text-lg font-black text-gray-900">{s.name}</span>
                <span className="text-sm text-gray-700 mt-1">{s.you}</span>
                <span className={`mt-2 self-start rounded-full border px-2 py-0.5 text-xs font-bold ${TONE[s.tone]}`}>
                  Counts as applied: {s.counts}
                </span>
                <span className="text-sm text-gray-600 mt-2">{s.rule}</span>
                <span className="text-xs text-gray-500 mt-auto pt-2">{s.src}</span>
              </li>
            ))}
          </ol>
          <h3 className="text-lg font-black text-gray-900 mt-6">When the stages do not line up</h3>
          <div className="mt-3 space-y-2">
            {CASES.map((c) => (
              <details key={c.s} className="rounded-xl border border-gray-200 bg-white px-4">
                <summary className="cursor-pointer py-3 font-semibold text-gray-900 min-h-[44px]">{c.s}</summary>
                <p className="pb-4 text-gray-700">
                  {c.r} <Src>{c.src}</Src>
                </p>
              </details>
            ))}
          </div>
        </section>

        {/* 5 */}
        <section id="extension" className="mt-10 scroll-mt-6" aria-labelledby="ext-title">
          <h2 id="ext-title" className={H2}>
            Has SBI Extended the Rajbhasha Adhikari Last Date 2026?
          </h2>
          <p className="mt-2 rounded-xl border border-green-200 bg-green-50 p-3 text-green-900">
            <strong>No.</strong> As of {CHECKED}, 10:40 AM IST, the SBI careers card still reads “Last date to apply: 20-12-2026”,
            the IBPS table is unchanged, and no corrigendum is listed.
          </p>

          <h3 className="text-lg font-black text-gray-900 mt-6">SBI’s record this year: printed vs final last date</h3>
          <p className="text-gray-700 mt-1">
            Of SBI’s {SBI_SCO_DEADLINES.length} specialist officer advertisements of 2026-27 that have closed,{' '}
            <strong>
              {extendedAds.length} were extended, by {Math.min(...addedDays)} to {Math.max(...addedDays)} days
            </strong>
            . Five of those were contract or fixed-term posts; among regular posts like this one, two moved and two did not.
          </p>
          <div className="mt-3 rounded-2xl border border-gray-200 bg-white overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 text-left text-gray-600">
                <tr>
                  <th className="p-2 sm:p-3 font-semibold">Advt.</th>
                  <th className="p-2 sm:p-3 font-semibold">Printed</th>
                  <th className="p-2 sm:p-3 font-semibold">Final</th>
                  <th className="p-2 sm:p-3 font-semibold">Change</th>
                </tr>
              </thead>
              <tbody>
                {SBI_SCO_DEADLINES.map((x) => {
                  const added = daysBetween(x.printed, x.final);
                  return (
                    <tr key={x.advt} className="border-t border-gray-100 align-top">
                      <td className="p-2 sm:p-3">
                        <span className="font-semibold text-gray-900">/{x.advt.replace('CRPD/SCO/2026-27/', '')}</span>
                        <span className="hidden sm:block text-xs text-gray-500">{x.post}</span>
                      </td>
                      <td className="p-2 sm:p-3 text-gray-700 whitespace-nowrap">{formatDate(x.printed).replace(/ 2026$/, '')}</td>
                      <td className="p-2 sm:p-3 font-semibold text-gray-900 whitespace-nowrap">{formatDate(x.final).replace(/ 2026$/, '')}</td>
                      <td className="p-2 sm:p-3 text-gray-700">
                        {added > 0 ? <span className="font-semibold text-orange-700">+{added} days</span> : 'none'}
                      </td>
                    </tr>
                  );
                })}
                <tr className="border-t border-gray-100 align-top bg-orange-50">
                  <td className="p-2 sm:p-3 font-semibold text-gray-900">/32</td>
                  <td className="p-2 sm:p-3 text-gray-700 whitespace-nowrap">{LAST.replace(/ 2026$/, '')}</td>
                  <td className="p-2 sm:p-3 text-gray-700" colSpan={2}>
                    still open (this page)
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-gray-500 mt-2">
            Numbers are CRPD/SCO/2026-27/… Printed dates from each PDF; final dates from extension notices and one corrigendum on
            the{' '}
            <a href={SBI_CAREERS} target="_blank" rel="noopener noreferrer" className="underline">
              SBI careers page
            </a>
            , read {formatDate(SBI_SCO_CHECKED_ON)}.
          </p>

          <h3 className="text-lg font-black text-gray-900 mt-6">Official extension or unverified claim?</h3>
          <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
            <div className="rounded-xl border border-green-200 bg-green-50 p-4">
              <p className="font-bold text-green-900">Official, if it is</p>
              <ul className="mt-2 space-y-1 list-disc pl-5 text-green-900">
                <li>on the SBI careers card for {R.advtNo}, worded as SBI did all year: “Online Registration Extended till …”</li>
                <li>or a corrigendum PDF linked from that card</li>
                <li>and matched by new dates in the IBPS “Important Events” table</li>
              </ul>
            </div>
            <div className="rounded-xl border border-red-200 bg-red-50 p-4">
              <p className="font-bold text-red-900">Unverified, if it is</p>
              <ul className="mt-2 space-y-1 list-disc pl-5 text-red-900">
                <li>a forwarded message, image or video with no SBI link</li>
                <li>an email or SMS: SBI says it sends no separate notice of changes</li>
                <li>an “expected extension” post, or a date that belongs to another card</li>
              </ul>
            </div>
          </div>
          <p className="text-xs text-gray-500 mt-2">SBI hosts all changes and corrigenda only on its own website (Points to be Noted 6).</p>

          <h3 className="text-lg font-black text-gray-900 mt-6">If SBI does extend it, check three things</h3>
          <ol className="mt-2 space-y-2 text-gray-700 list-decimal pl-5">
            <li>
              <strong>Which step moved.</strong> Every SBI extension notice we recorded this year named only “online
              registration”. Confirm on the IBPS table that fee payment and editing moved too.
            </li>
            <li>
              <strong>Whether the print date moved.</strong> It is a separate row on the IBPS table.
            </li>
            <li>
              <strong>Whether any eligibility date changed.</strong> The 31 Oct 2026 cut-off is not the closing date, and none of
              this year’s extension notices mentioned it. Do not assume it moves.
            </li>
          </ol>
          <p className="text-sm text-gray-700 mt-2">This page would update the countdown and add the source and time to the log below.</p>

          <h3 className="text-lg font-black text-gray-900 mt-6">Verification log</h3>
          <ul className="mt-2 space-y-2 text-sm">
            {[...R.changes].reverse().map((c) => (
              <li key={c.text} className="rounded-lg border border-gray-200 bg-white p-3">
                <span className="font-semibold text-gray-900">{formatDate(c.date)}:</span>{' '}
                <span className="text-gray-700">{c.text}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* 6 */}
        <section id="verify" className="mt-10 scroll-mt-6" aria-labelledby="verify-title">
          <h2 id="verify-title" className={H2}>
            How to Verify the Latest Official Application Deadline
          </h2>
          <p className="text-gray-700 mt-2">Two pages settle it. Screenshots taken {CHECKED}; if the live pages differ, they win.</p>

          <h3 className="text-lg font-black text-gray-900 mt-5">1. sbi.bank.in careers page: look for {R.advtNo}</h3>
          <p className="text-sm text-gray-700 mt-1">
            The card title reads “Recruitment of Specialist Cadre Officer on Regular Basis” and never says Rajbhasha Adhikari.
            The card below it has the same title and closes on 10-12-2026; that one is for Data Scientist posts.
          </p>
          <figure className="mt-3">
            <div className="overflow-x-auto rounded-xl border border-gray-200">
              <a href="/images/how-to-check/sbi-careers-rajbhasha-last-date.jpg" target="_blank" rel="noopener noreferrer" className="block">
                <Image
                  src="/images/how-to-check/sbi-careers-rajbhasha-last-date.jpg"
                  width={1190}
                  height={375}
                  loading="lazy"
                  alt="SBI careers page card for advertisement CRPD/SCO/2026-27/32 with the apply window 30.11.2026 to 20.12.2026, the advertisement number, the 'Last date to apply: 20-12-2026' box and the Apply Online link highlighted"
                  className="w-full h-auto min-w-[760px] sm:min-w-0"
                />
              </a>
            </div>
            <figcaption className="mt-1 text-xs text-gray-500">
              <span data-shared="hint" className="sm:hidden">
                Swipe sideways or tap to open full size.{' '}
              </span>
              1: window · 2: advertisement number · 3: last date box · 4: Apply Online, which leads to the IBPS form.
            </figcaption>
          </figure>

          <h3 className="text-lg font-black text-gray-900 mt-6">2. ibpsreg.ibps.in: the only page with the edit and print dates</h3>
          <figure className="mt-3">
            <div className="overflow-x-auto rounded-xl border border-gray-200 max-w-2xl">
              <a href="/images/how-to-check/sbi-rajbhasha-application-dates.jpg" target="_blank" rel="noopener noreferrer" className="block">
                <Image
                  src="/images/how-to-check/sbi-rajbhasha-application-dates.jpg"
                  width={732}
                  height={437}
                  loading="lazy"
                  alt="Official SBI Rajbhasha Adhikari application page with the title naming advertisement CRPD/SCO/2026-27/32 and the rows for closure of registration 20/12/2026, closure for editing 20/12/2026, last date for printing 04/01/2027 and online fee payment 30/11/2026 to 20/12/2026 highlighted"
                  className="w-full h-auto min-w-[560px] sm:min-w-0"
                />
              </a>
            </div>
            <figcaption className="mt-1 text-xs text-gray-500">
              <span data-shared="hint" className="sm:hidden">
                Swipe sideways or tap to open full size.{' '}
              </span>
              1: page names Rajbhasha Adhikari (JMGS-I) · 2: registration 20/12/2026 · 3: editing 20/12/2026 · 4: printing
              04/01/2027 · 5: fee window.
            </figcaption>
          </figure>

          <h3 className="text-lg font-black text-gray-900 mt-6">3. Rule out stale information</h3>
          <ul className="mt-2 space-y-2 text-gray-700 list-disc pl-5">
            {STALE_SIGNS.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </section>

        {/* 7 */}
        <section id="after-close" className="mt-10 scroll-mt-6" aria-labelledby="after-title">
          <h2 id="after-title" className={H2}>
            What Happens When the SBI Rajbhasha Adhikari Application Window Closes?
          </h2>
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-2 text-sm">
            <div className="rounded-xl border border-red-200 bg-red-50 p-4">
              <p className="font-bold text-red-900">Closed for good</p>
              <p className="text-red-900 mt-1">New registrations, fee payment, edits, and correction requests in any form.</p>
            </div>
            <div className="rounded-xl border border-blue-200 bg-blue-50 p-4">
              <p className="font-bold text-blue-900">Open until {PRINT}</p>
              <p className="text-blue-900 mt-1">Re-printing your application and e-receipt from the IBPS login.</p>
            </div>
            <div className="rounded-xl border border-gray-200 bg-white p-4">
              <p className="font-bold text-gray-900">Next</p>
              <p className="text-gray-700 mt-1">
                Online test, tentatively January 2027. The call letter goes up on SBI’s website and is sent by SMS and email.
              </p>
            </div>
          </div>
          <p className="text-gray-700 mt-4">
            Keep, until the final result: your registration number and password (without them you cannot download the call
            letter), the e-receipt, the application print, your bank’s payment reference, and copies of every uploaded file,
            since originals are checked against them at interview. <Src>FAQ 2; PDF p. 5; Points to be Noted 8</Src>
          </p>
        </section>

        {/* 8 */}
        <section id="dates" className="mt-10 scroll-mt-6" aria-labelledby="dates-title">
          <h2 id="dates-title" className={H2}>
            Important Dates Before and After the Application Deadline
          </h2>
          <h3 className="text-base font-black text-gray-900 mt-4">Before the window</h3>
          <ul className="mt-2 space-y-1 text-gray-700 text-sm">
            <li>
              <strong>31 Oct 2026</strong> · cut-off for age, qualification and experience <Src>PDF pp. 1, 3, 4</Src>
            </li>
            <li>
              <strong>30 Nov 2026</strong> · date on the advertisement <Src>PDF p. 12</Src>
            </li>
            <li>
              <strong>1 Dec 2026</strong> · date in the Hindi PDF’s file name <Src>careers page</Src>
            </li>
          </ul>
          <h3 className="text-base font-black text-gray-900 mt-5 mb-3">The window and after, with days left</h3>
          <KeyDatesTimeline recruitmentId={ID} />
          <p className="text-sm text-gray-600 mt-3">
            Interview dates have not been announced. The notice lists tentative test centres including Guwahati, Silchar, Patna,
            Mohali and Raipur. <Src>PDF p. 5</Src>
          </p>
        </section>

        {/* 9 */}
        <section id="checklist" className="mt-10 scroll-mt-6" aria-labelledby="checklist-title">
          <h2 id="checklist-title" className={H2}>
            SBI Rajbhasha Adhikari Last Date 2026 – Final Deadline Checklist
          </h2>
          <p className="text-gray-700 mt-2 mb-4">
            Tick as you go. Each group has its own do-by date, set so that the last problem you could hit still has a day to be
            fixed.
          </p>
          <PriorityTracker groups={CHECKLIST} storageKey="sbi-rajbhasha-2026-checklist" />
        </section>

        <RelatedLastDates excludeId={ID} />

        <PageTrail
          organisation="the State Bank of India"
          formHost="IBPS"
          sources={[
            { label: `SBI advertisement ${R.advtNo}, English (PDF)`, href: R.noticeUrl },
            { label: `SBI advertisement ${R.advtNo}, Hindi (PDF)`, href: HINDI_NOTICE },
            { label: 'SBI careers: current openings', href: R.sourcePage },
            {
              label: 'Official application page (IBPS-hosted), with its How to Apply, FAQ and Points to be Noted documents',
              href: R.applyUrl!,
            },
          ]}
          updates={[
            { date: '2026-12-02', text: 'Page published.' },
            { date: '2026-12-02', text: 'Correction: added the 4 Jan 2027 print deadline, which was missing.' },
            {
              date: '2026-12-03',
              text: 'Rebuilt around what the 20 December closing date means. Eligibility summary, age check and exam-pattern notes removed to keep the page on the deadline.',
            },
          ]}
        />
      </div>
    </article>
  );
}
