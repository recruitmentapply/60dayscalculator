// One question drives this page: by when must a nurse or paramedic finish the NLC India 2026 application
// (Advt. 09/2026), and what else is decided by dates other than the last one? Facts come from the detailed
// advertisement, the corrigendum, the application portal and NLC's archive files for the 2021 and 2023 drives.
// Shared tools are components; shared explanations live on /how-we-check-dates/.
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import LastDateCountdown from '@/components/recruitment/LastDateCountdown';
import KeyDatesTimeline from '@/components/recruitment/KeyDatesTimeline';
import AgeOnCutoff from '@/components/recruitment/AgeOnCutoff';
import AddToCalendar from '@/components/recruitment/AddToCalendar';
import PriorityTracker from '@/components/recruitment/PriorityTracker';
import RelatedLastDates from '@/components/recruitment/RelatedLastDates';
import PageTrail from '@/components/recruitment/PageTrail';
import { siteConfig, MAINTAINER, MAINTAINER_URL } from '@/lib/config';
import { RECRUITMENTS, addDays, daysBetween, formatDate } from '@/lib/recruitments';
import { CALL_2023, CHECKLIST, EDITIONS, FAQ, POSTS, RECENT_DRIVES, RESULT_2023, SUBMIT_2023, UPLOADS } from './content';

const ID = 'nlc-nurse-paramedics-2026';
const R = RECRUITMENTS.find((x) => x.id === ID)!;
const PATH = R.pageUrl!;
const LAST = formatDate(R.end);
const START = formatDate(R.start);
const CHECKED = formatDate(R.checkedOn);
const CHECK_TIME = '3:04 PM IST';
const CRUCIAL = '2026-12-01';
const SUBMIT_END = '2027-01-06';
const H1 = 'NLC Nurse and Paramedics Recruitment 2026 (Advt 09/2026): Last Date to Apply Is 4 January 2027, 5 PM';
const TITLE = `NLC Nurse & Paramedics 2026 Last Date: ${formatDate(R.end)}, 5 PM – Age on 1 Dec, 56 Posts`;
const CORR_URL = 'https://www.nlcindia.in/nlcilapi/cmp/static/downloadfile/99363';
const A = 'https://www.nlcindia.in/nlcilapi/cmp/static/downloadfile/';

const WEEKDAY = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const weekday = (iso: string) => WEEKDAY[new Date(`${iso}T00:00:00Z`).getUTCDay()];
const short = (iso: string) => formatDate(iso).replace(/ \d{4}$/, '');
const rupees = (n: number) => `₹${n.toLocaleString('en-IN')}`;

// Computed so the text stays right if NLC moves a date.
const WINDOW = daysBetween(R.start, R.end) + 1;
const OPEN_BEFORE_OPENING = daysBetween(CRUCIAL, R.start);
const SEATS = POSTS.reduce((a, p) => a + p.seats, 0);
const SEATS_23 = POSTS.reduce((a, p) => a + p.s23, 0);
const SEL_23 = POSTS.reduce((a, p) => a + p.sel23, 0);
const TO_CALL_23 = daysBetween(SUBMIT_2023, CALL_2023);
const TO_RESULT_23 = daysBetween(SUBMIT_2023, RESULT_2023);
const MNA = POSTS[1];
const FNA = POSTS[2];

const AGE_POSTS = [
  {
    name: 'All nine posts',
    min: 0,
    max: { UR: 30, EWS: 30, OBC: 33, SC: 35, ST: 30, 'PwBD-UR': 40, 'PwBD-OBC': 43, 'PwBD-SC/ST': 45 },
  },
];

const DESCRIPTION = `NLC India Advt. 09/2026: register by ${weekday(R.end)} ${LAST}, 5 PM; pay by 11:45 PM; submit by 6 Jan 2027, 5 PM. ${SEATS} Nurse and paramedic posts at Neyveli for 3 years; age and qualification counted on 1 Dec 2026; how the 2021 and 2023 drives went.`;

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

export default function NlcNurseParamedicsLastDatePage() {
  const toolSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'NLC Nurse and Paramedics 2026 Deadline Countdown, Age Check and Checklist',
    url: `${siteConfig.url}${PATH}`,
    description: DESCRIPTION,
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Any',
    browserRequirements: 'Requires JavaScript',
    isAccessibleForFree: true,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
    inLanguage: 'en-IN',
    featureList: [
      `Countdown to ${LAST}, 5 PM IST`,
      'Age check on the 1 Dec 2026 crucial date with category limits',
      'Seats per post in 2026 against the 2023 drive and how many NLC selected',
      'Gaps between closing, call letter and result in earlier NLC drives',
      'Checklist grouped by do-by date, saved in your browser',
    ],
    screenshot: `${siteConfig.url}/images/how-to-check/nlc-nurse-paramedics-portal-dates.jpg`,
    author: { '@type': 'Person', name: MAINTAINER, url: `${siteConfig.url}${MAINTAINER_URL}` },
    publisher: { '@type': 'Organization', name: siteConfig.publisher.name, url: siteConfig.url },
    dateModified: R.checkedOn,
  };

  return (
    <article
      data-unique-scope={`recruitment:${ID}`}
      data-names="NLC India Limited|NLC India|NLCIL|NLC|Neyveli|Nurse|Nurses|Paramedics|Paramedic"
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
          Advt. No. {R.advtNo} · portal checked {CHECKED}, {CHECK_TIME}
        </p>
        <h1 className="text-[26px] sm:text-4xl font-black text-gray-900 leading-tight mt-1">{H1}</h1>
        <p className="text-sm text-gray-600 mt-2">
          <a href={R.noticeUrl} target="_blank" rel="noopener noreferrer" className="text-blue-700 underline">
            detailed advertisement (17 pages)
          </a>{' '}
          ·{' '}
          <a href={R.applyUrl} target="_blank" rel="noopener noreferrer" className="text-blue-700 underline">
            apply online
          </a>{' '}
          · by{' '}
          <Link href={MAINTAINER_URL} className="text-blue-700 underline">
            {MAINTAINER}
          </Link>
        </p>
      </header>

      <div className="rounded-2xl bg-gray-900 text-white p-4 sm:p-5 mb-5">
        <p className="text-xs font-bold uppercase tracking-wide text-orange-300">NLC Nurse and Paramedics last date to apply</p>
        <p className="text-2xl sm:text-3xl font-black mt-1">
          {weekday(R.end)}, {LAST}, 5 PM
        </p>
        <p className="text-xs text-gray-400 mt-1">That is when online registration closes. Source: advertisement clause 19 and the portal’s Important Dates</p>
        <ul className="mt-3 space-y-1 text-gray-100 text-base leading-relaxed">
          <li>The fee can be paid until 11:45 PM that night. Registered and paid by then? You have until {weekday(SUBMIT_END)} 6 Jan, 5 PM, to submit.</li>
          <li>Age, qualification and council registration are judged on {short(CRUCIAL)} 2026, {OPEN_BEFORE_OPENING} days before the form opened.</li>
          <li>{SEATS} posts at NLC’s 350-bed General Hospital in Neyveli, for three years. You must have studied Tamil.</li>
          <li>
            The form has been open since {START}, 10 AM. At {CHECK_TIME} on {CHECKED} the portal’s dates matched the advertisement;
            no extension or change.
          </li>
        </ul>
        <div className="mt-3">
          <AddToCalendar recruitmentId={ID} label="NLC Nurse & Paramedics" remindOn={addDays(R.end, -1)} />
        </div>
      </div>

      <LastDateCountdown recruitmentId={ID} label="NLC Nurse & Paramedics" />

      <div className="max-w-3xl">
        {/* 1 */}
        <section id="closing-times" className="mt-10 scroll-mt-6" aria-labelledby="closing-title">
          <h2 id="closing-title" className={H2}>
            One last date, three closing times
          </h2>
          <p className="text-gray-700 mt-2">
            NLC splits the end of the window into steps. Miss an earlier step and the later time does not help you.
          </p>
          <div className="mt-4 rounded-2xl border border-gray-200 bg-white overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 text-left text-gray-600">
                <tr>
                  <th className="p-3 font-semibold">When</th>
                  <th className="p-3 font-semibold">What closes</th>
                </tr>
              </thead>
              <tbody>
                {[
                  [`${short(R.start)}, 10 AM`, 'Registration opened'],
                  [`${short(R.end)}, 5 PM`, 'New registrations stop. This is the last date for anyone not yet registered.'],
                  [`${short(R.end)}, 11:45 PM`, 'Online fee payment stops'],
                  [`${short(SUBMIT_END)}, 5 PM`, 'Final submission, only for those who registered and paid in time'],
                ].map(([w, t], i) => (
                  <tr key={w} className={`border-t border-gray-100 align-top ${i === 1 ? 'bg-orange-50' : ''}`}>
                    <td className="p-3 font-bold text-gray-900 whitespace-nowrap">{w}</td>
                    <td className="p-3 text-gray-700">{t}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <ul className="mt-4 space-y-2 text-gray-700 list-disc pl-5">
            <li>
              Registering is not instant. The portal emails a login ID, password and an activation link, and you cannot log in until
              you click that link. A registration started at 4:50 PM on {short(R.end)} leaves no margin if the email is slow.
            </li>
            <li>Payment is through SBI Collect from inside the portal. Bank charges are extra and nothing is refunded. <Cl>13</Cl></li>
            <li>
              The {short(SUBMIT_END)} time is for finishing uploads and pressing submit, not for starting. The window is {WINDOW} days
              in all.
            </li>
            <li>
              NLC used the same three steps in 2023, when final submission was one day after registration closed. This time it is
              two.
            </li>
          </ul>
          <div className="mt-6">
            <KeyDatesTimeline recruitmentId={ID} />
          </div>
        </section>

        {/* 2 */}
        <section id="crucial-date" className="mt-10 scroll-mt-6" aria-labelledby="crucial-title">
          <h2 id="crucial-title" className={H2}>
            1 December 2026 decides who is eligible
          </h2>
          <p className="text-gray-700 mt-2">
            The advertisement fixes a “crucial date” for age, qualification, experience, registration and category claims: the
            first of the month it was issued in. <Cl>2.0</Cl>
          </p>
          <ul className="mt-3 space-y-2 text-gray-700 list-disc pl-5">
            <li>
              <strong>Age:</strong> 30 for UR and EWS, 33 for OBC (NCL), 35 for SC, counted on 1 Dec 2026. For UR that means born on
              or after 2 Dec 1995. No minimum age is printed. <Cl>3.0</Cl>
            </li>
            <li>
              <strong>ST candidates:</strong> there is no ST seat in any post, so ST applicants compete for UR seats at 30 years and
              at the UR pass mark of 50%, without relaxation. <Cl>3.0, 8.3</Cl>
            </li>
            <li>
              <strong>Relaxations:</strong> PwBD add 10 years on top of any category relaxation; ex-servicemen as per Government of
              India rules. Whatever the combination, 57 is the ceiling. <Cl>3.0, 6.3</Cl>
            </li>
            <li>
              <strong>Qualification and registration:</strong> passed, and registered with the nursing council where the post asks
              for it, by 1 Dec 2026. A course result or registration that arrives later in December misses the cut-off by this wording.
            </li>
            <li>
              <strong>Category proof:</strong> an OBC (NCL) or EWS certificate dated 1 Apr 2026 or later, and a category entered on
              the form stays fixed. <Cl>6.4, 6.5, 6.8</Cl>
            </li>
          </ul>
          <h3 className="text-lg font-black text-gray-900 mt-6 mb-2">Were you within the limit on the crucial date?</h3>
          <AgeOnCutoff
            cutoff={CRUCIAL}
            posts={AGE_POSTS}
            categories={['UR', 'EWS', 'OBC', 'SC', 'ST', 'PwBD-UR', 'PwBD-OBC']}
            pageRef="advertisement, clauses 3.0 and 6.3"
            reading="The advertisement prints these as upper age limits “including relaxations”. PwBD figures add 10 years to the category limit, so 45 for an SC candidate with a disability."
            note="Ex-servicemen: as per Government of India rules. No combination of relaxations goes past 57."
          />
        </section>

        {/* 3 */}
        <section id="posts" className="mt-10 scroll-mt-6" aria-labelledby="posts-title">
          <h2 id="posts-title" className={H2}>
            The {SEATS} posts, their pay and reserved seats
          </h2>
          <p className="text-gray-700 mt-2">
            Pay is a consolidated monthly amount for three years, plus PF, gratuity, NLC medical cover, 12 days’ casual leave and
            quarters at nominal rent or HRA. <Cl>4.0, 5.0</Cl>
          </p>
          <div className="mt-4 rounded-2xl border border-gray-200 bg-white overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 text-left text-gray-600">
                <tr>
                  <th className="p-3 font-semibold">Post and seat split</th>
                  <th className="p-3 font-semibold text-right">Seats</th>
                  <th className="p-3 font-semibold text-right">Pay / month</th>
                </tr>
              </thead>
              <tbody>
                {POSTS.map((p) => (
                  <tr key={p.post} className="border-t border-gray-100 align-top">
                    <td className="p-3 text-gray-900">
                      {p.post}
                      <span className="block text-xs text-gray-500">{p.split}</span>
                    </td>
                    <td className="p-3 text-right font-bold">{p.seats}</td>
                    <td className="p-3 text-right">{rupees(p.pay)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <ul className="mt-4 space-y-2 text-gray-700 list-disc pl-5">
            <li>
              The one Radiographer seat is reserved for OBC (NCL). There is no unreserved Radiographer vacancy this time.
            </li>
            <li>PwBD seats: 2 in Nurse, 1 each in the two Nursing Assistant posts. Maternity Assistant and Emergency Care Technician are not identified as suitable for PwBD. <Cl>7.2</Cl></li>
            <li>
              The corrigendum of 3 Dec restated the post list from the press advertisement, adding up to {SEATS}; the detailed
              advertisement matches it.
            </li>
            <li>NLC may raise or cut vacancies, or fill none. <Cl>10.7</Cl></li>
          </ul>
          <details className="mt-4 rounded-xl border border-gray-200 bg-white px-4">
            <summary className="cursor-pointer py-3 font-semibold text-gray-900 min-h-[44px]">Qualification for each post</summary>
            <dl className="pb-4 space-y-2 text-sm">
              {POSTS.map((p) => (
                <div key={p.post}>
                  <dt className="font-bold text-gray-900">{p.post}</dt>
                  <dd className="text-gray-700">{p.qual}. Approved by the Central or State Government.</dd>
                </div>
              ))}
            </dl>
            <p className="pb-4 text-xs text-gray-500">
              Equivalent qualifications or other branch combinations are not accepted. <Cl>1.0, Note 2</Cl>
            </p>
          </details>
        </section>

        {/* 4 */}
        <section id="earlier-drives" className="mt-10 scroll-mt-6" aria-labelledby="earlier-title">
          <h2 id="earlier-title" className={H2}>
            The same drive in 2021 and 2023, and what changed
          </h2>
          <p className="text-gray-700 mt-2">
            NLC has run this engagement before, as Advt. 02/2021 and 03/2023. Their files are still in the Archives tab of the
            careers page.
          </p>
          <div className="mt-4 space-y-3">
            {EDITIONS.map((e) => (
              <div key={e.advt} className={`rounded-xl border p-4 text-sm ${e.advt === R.advtNo ? 'border-orange-300 bg-orange-50' : 'border-gray-200 bg-white'}`}>
                <p className="font-black text-gray-900">
                  Advt. {e.advt} · {e.seats} seats · {e.term}
                </p>
                <dl className="mt-2 grid grid-cols-[6.5rem_1fr] gap-x-2 gap-y-1 text-gray-700">
                  <dt className="text-gray-500">Age limit</dt>
                  <dd>{e.age}</dd>
                  <dt className="text-gray-500">Closed</dt>
                  <dd>{e.closed}</dd>
                  <dt className="text-gray-500">Test</dt>
                  <dd>{e.test}</dd>
                  <dt className="text-gray-500">Result</dt>
                  <dd>{e.resultNote}</dd>
                </dl>
              </div>
            ))}
          </div>
          <ul className="mt-4 space-y-2 text-gray-700 list-disc pl-5">
            <li>
              <strong>The age rule is the big change.</strong> In 2023 anyone up to 55 could apply, and in 2021 up to 58. Now an
              unreserved candidate must be 30 or under.
            </li>
            <li>
              <strong>Pay has not moved since 2023:</strong> {rupees(POSTS[0].pay)} for a Nurse, {rupees(MNA.pay)} for a Nursing
              Assistant. In 2021 the same posts paid {rupees(POSTS[0].pay21 ?? 0)} and {rupees(MNA.pay21 ?? 0)}. The fee, ₹486 or
              ₹236, is also the 2023 figure.
            </li>
            <li>
              <strong>The test changed shape.</strong> 2023 tested subject knowledge only; 2026 gives 30 of the 100 marks to general
              knowledge, reasoning and numerical ability.
            </li>
            <li>
              <strong>2021 was cut short.</strong> Citing urgent COVID-19 needs at the hospital, a corrigendum brought the closing date forward by
              five days and dropped the practical test. A last date can move earlier as well as later.
            </li>
          </ul>
          <h3 className="text-lg font-black text-gray-900 mt-6 mb-2">2023 seats against 2023 selections</h3>
          <div className="rounded-2xl border border-gray-200 bg-white overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 text-left text-gray-600">
                <tr>
                  <th className="p-3 font-semibold">Post</th>
                  <th className="p-3 font-semibold text-right">2026</th>
                  <th className="p-3 font-semibold text-right">2023</th>
                  <th className="p-3 font-semibold text-right">Selected</th>
                </tr>
              </thead>
              <tbody>
                {POSTS.map((p) => (
                  <tr key={p.post} className={`border-t border-gray-100 align-top ${p.sel23 < p.s23 ? 'bg-amber-50' : ''}`}>
                    <td className="p-3 text-gray-900">{p.post}</td>
                    <td className="p-3 text-right font-bold">{p.seats}</td>
                    <td className="p-3 text-right">{p.s23}</td>
                    <td className="p-3 text-right">{p.sel23}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-gray-700 mt-3">
            Of {SEATS_23} seats in these nine posts in 2023, NLC’s result named {SEL_23}. Every Nurse and technician seat was filled;
            the Nursing Assistant posts were not, with {MNA.sel23} of {MNA.s23} male and {FNA.sel23} of {FNA.s23} female seats
            filled. The 2023 advertisement also had 4 Panchakarma Assistant seats, where nobody was selected; that post now has
            its own drive.
          </p>
        </section>

        {/* 5 */}
        <section id="cbt" className="mt-10 scroll-mt-6" aria-labelledby="cbt-title">
          <h2 id="cbt-title" className={H2}>
            The CBT is the only stage that ranks you
          </h2>
          <p className="text-gray-700 mt-2">
            No interview and no practical. Merit is the CBT score, with seats filled by category. <Cl>8</Cl>
          </p>
          <ul className="mt-3 space-y-2 text-gray-700 list-disc pl-5">
            <li>100 questions, 120 minutes, in English. One mark each, nothing taken off for a wrong answer.</li>
            <li>30 marks for general knowledge, logical reasoning and numerical ability; 70 for the subjects of your post.</li>
            <li>Pass marks: 50% for UR and EWS; 40% for OBC (NCL), SC and PwBD on reserved seats.</li>
            <li>Project Affected Persons of NLC’s Neyveli projects get 20 bonus marks, added before the pass mark is applied.</li>
            <li>Ties at the cut-off go to the older candidate, then by first name in alphabetical order.</li>
            <li>No travel allowance for the test. The 2023 written test was held at NLC’s boys’ and girls’ higher secondary schools in Neyveli.</li>
          </ul>
          <p className="text-gray-700 mt-3">
            After the CBT come document verification, with originals of everything you uploaded, and a medical examination by
            NLC’s Industrial Medical Officer. <Cl>10.8, 10.9</Cl>
          </p>
        </section>

        {/* 6 */}
        <section id="after" className="mt-10 scroll-mt-6" aria-labelledby="after-title">
          <h2 id="after-title" className={H2}>
            After 6 January: how long NLC has taken before
          </h2>
          <p className="text-gray-700 mt-2">
            The advertisement gives no CBT date; it will be announced on the careers page, by email and by SMS. <Cl>8.2, 15.0</Cl>{' '}
            For a sense of scale, here is what NLC’s own records show.
          </p>
          <ul className="mt-3 space-y-2 text-gray-700 list-disc pl-5">
            <li>
              2023 edition: {TO_CALL_23} days from the final submission date to the call letter, and {TO_RESULT_23} days to the
              result, which came out on the second test day.
            </li>
            <li>2021 edition: closed, tested and declared inside a week, during the pandemic.</li>
          </ul>
          <div className="mt-4 rounded-2xl border border-gray-200 bg-white overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 text-left text-gray-600">
                <tr>
                  <th className="p-3 font-semibold">2026 NLC hospital drive</th>
                  <th className="p-3 font-semibold text-right">Apply link to call letter</th>
                </tr>
              </thead>
              <tbody>
                {RECENT_DRIVES.map((d) => (
                  <tr key={d.advt} className="border-t border-gray-100 align-top">
                    <td className="p-3 text-gray-900">
                      {d.what}
                      <span className="block text-xs text-gray-500">
                        Advt. {d.advt}: link {formatDate(d.apply)}, call letter {formatDate(d.call)}
                        {d.result ? `, result ${formatDate(d.result)}` : ''}
                      </span>
                    </td>
                    <td className="p-3 text-right font-bold">{daysBetween(d.apply, d.call)} days</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-gray-700 mt-3">
            These are past gaps, not a schedule for this drive. The portal asks you to keep your email and mobile number working for
            at least a year, since every call letter and update goes there.
          </p>
        </section>

        {/* 7 */}
        <section id="portal" className="mt-10 scroll-mt-6" aria-labelledby="portal-title">
          <h2 id="portal-title" className={H2}>
            On the portal: register, activate, upload, pay, submit
          </h2>
          <ol className="mt-3 space-y-2 text-gray-700 list-decimal pl-5">
            <li>
              Open{' '}
              <a href={R.applyUrl} target="_blank" rel="noopener noreferrer" className="text-blue-700 underline">
                web.nlcindia.in/rec092026
              </a>{' '}
              and use “New User? – Register here!”: name as on your SSLC mark sheet, email, 10-digit mobile, the post, and a small sum
              to answer.
            </li>
            <li>Click the activation link in the email that follows. Until then the login will not work, even with the right password.</li>
            <li>Log in, fill in the application and upload the documents below. A “View Document” button lets you check each one.</li>
            <li>Pay through SBI Collect, then submit, and print the registration-cum-application form. Paper copies are not accepted.</li>
          </ol>
          <div className="mt-4 rounded-2xl border border-gray-200 bg-white overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 text-left text-gray-600">
                <tr>
                  <th className="p-3 font-semibold">Upload</th>
                  <th className="p-3 font-semibold text-right">Limit</th>
                </tr>
              </thead>
              <tbody>
                {UPLOADS.map((u) => (
                  <tr key={u.doc} className="border-t border-gray-100 align-top">
                    <td className="p-3 text-gray-900">
                      {u.doc}
                      <span className="block text-xs text-gray-500">{u.type}</span>
                    </td>
                    <td className="p-3 text-right whitespace-nowrap">{u.max}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <ul className="mt-4 space-y-2 text-gray-700 list-disc pl-5">
            <li>
              Where an item has several pages, put them in date order in one PDF. Uploading a second file overwrites the first, so only
              the last one is kept. <Cl>14.2</Cl>
            </li>
            <li>Government and PSU employees need a No Objection Certificate by document verification, or they cannot join. <Cl>10.4</Cl></li>
            <li>The portal notes it was tested on Google Chrome and suggests a 1024 × 768 screen, so a computer is safer than a phone.</li>
            <li>
              NLC’s careers page carries a standing warning about fake interview and appointment letters. Call letters for this drive
              are posted only on nlcindia.in.
            </li>
          </ul>
        </section>

        {/* 8 */}
        <section id="date-check" className="mt-10 scroll-mt-6" aria-labelledby="check-title">
          <h2 id="check-title" className={H2}>
            Has the NLC Nurse and Paramedics last date changed?
          </h2>
          <p className="mt-2 rounded-xl border border-green-200 bg-green-50 p-3 text-green-900">
            <strong>No change.</strong> At {CHECK_TIME} on {CHECKED} the portal’s Important Dates read registration till 04-JAN-27,
            17.00 hours, fees till 23.45 hours, and submission till 06-JAN-27, 17.00 hours.
          </p>
          <p className="text-gray-700 mt-3">
            Any corrigendum would be added under Advt.No: 09/2026 on the current-openings page, the way the 3 Dec corrigendum was. The
            portal’s own date table is the second place to look.
          </p>
          <figure className="mt-4">
            <div className="overflow-x-auto rounded-xl border border-gray-200 max-w-xl">
              <a href="/images/how-to-check/nlc-nurse-paramedics-current-openings.jpg" target="_blank" rel="noopener noreferrer" className="block">
                <Image
                  src="/images/how-to-check/nlc-nurse-paramedics-current-openings.jpg"
                  width={540}
                  height={257}
                  loading="lazy"
                  alt="NLC India current openings page with Advt.No: 09/2026, Engagement of Nurse and Paramedics on Fixed Term Employment basis, and its three links highlighted: Apply Online dated 05-12-2026, Detailed Advertisement dated 04-12-2026 and Corrigendum to Press Advertisement dated 03-12-2026"
                  className="w-full h-auto"
                />
              </a>
            </div>
            <figcaption className="mt-1 text-xs text-gray-500">
              {CHECKED}. 1: the advertisement row · 2: Apply Online · 3: Detailed Advertisement · 4: Corrigendum.
            </figcaption>
          </figure>
          <figure className="mt-4">
            <div className="overflow-x-auto rounded-xl border border-gray-200 max-w-2xl">
              <a href="/images/how-to-check/nlc-nurse-paramedics-portal-dates.jpg" target="_blank" rel="noopener noreferrer" className="block">
                <Image
                  src="/images/how-to-check/nlc-nurse-paramedics-portal-dates.jpg"
                  width={766}
                  height={368}
                  loading="lazy"
                  alt="Important Dates table on the NLC online recruitment portal for Advt 09/2026: registration opens 05-DEC-26 at 10.00 hours, registration closes 04-JAN-27 at 17.00 hours, fee payment ends 04-JAN-27 at 23.45 hours, submission for registered and paid candidates ends 06-JAN-27 at 17.00 hours"
                  className="w-full h-auto min-w-[560px] sm:min-w-0"
                />
              </a>
            </div>
            <figcaption className="mt-1 text-xs text-gray-500">
              <span data-shared="hint" className="sm:hidden">
                Swipe sideways or tap to open full size.{' '}
              </span>
              {CHECKED}, {CHECK_TIME}. 1: opening · 2: registration closes · 3: fee payment ends · 4: final submission.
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

        {/* 9 */}
        <section id="checklist" className="mt-10 scroll-mt-6" aria-labelledby="checklist-title">
          <h2 id="checklist-title" className={H2}>
            NLC Nurse and Paramedics checklist by do-by date
          </h2>
          <p className="text-gray-700 mt-2 mb-4">Kept in this browser. The plan is to be registered and activated a week before {short(R.end)}.</p>
          <PriorityTracker groups={CHECKLIST} storageKey="nlc-nurse-paramedics-2026-checklist" />
        </section>

        {/* FAQ */}
        <section id="faq" className="mt-10 scroll-mt-6" aria-labelledby="faq-title">
          <h2 id="faq-title" className={H2}>
            Questions nurses and paramedics ask about Advt. 09/2026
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
          organisation="NLC India Limited"
          sources={[
            { label: `Detailed advertisement ${R.advtNo}, 17 pages (PDF)`, href: R.noticeUrl },
            { label: 'Corrigendum to press advertisement, 03-12-2026 (PDF)', href: CORR_URL },
            { label: 'Online application portal, Advt 09/2026', href: R.applyUrl! },
            { label: 'NLC current openings and archives', href: R.sourcePage },
            { label: 'Advt. 03/2023 advertisement and 08 Oct 2023 result (PDFs)', href: `${A}35504` },
            { label: 'Advt. 02/2021 advertisement, corrigendum and result (PDFs)', href: `${A}35751` },
          ]}
          updates={[{ date: R.checkedOn, text: 'Page published on the day the application window opened.' }]}
        />
      </div>
    </article>
  );
}
