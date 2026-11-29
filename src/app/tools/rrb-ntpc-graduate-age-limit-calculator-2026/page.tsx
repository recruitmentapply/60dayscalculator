import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import AgeLimitCalculator from '@/components/tools/AgeLimitCalculator';
import { siteConfig } from '@/lib/config';
import {
  RRB_NTPC_GRADUATE_2026_AGE as RULE,
  checkAge,
  earliestFor,
  latestFor,
  limitFor,
  longDate,
  relaxationRows,
  ymdText,
} from '@/lib/age-eligibility';

const PATH = '/tools/rrb-ntpc-graduate-age-limit-calculator-2026';
const S = RULE.defaults;
const TITLE = 'RRB NTPC Graduate Age Limit Calculator 2026: Check by Date of Birth';
const DESCRIPTION =
  'RRB NTPC Graduate 2026 (CEN 06/2026) age limit calculator: exact age on 1 Jan 2027, OBC, SC/ST, PwBD, ex-servicemen and railway staff relaxation, and your permitted date-of-birth window.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'rrb ntpc graduate age limit calculator 2026',
    'rrb ntpc age limit 2026',
    'rrb ntpc age calculator',
    'rrb ntpc age relaxation',
    'rrb ntpc date of birth range',
  ],
  alternates: { canonical: `${siteConfig.url}${PATH}` },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    type: 'website',
    url: `${siteConfig.url}${PATH}`,
    images: [{ url: '/images/articles/rrb-ntpc-graduate-age-limit-calculator-2026.jpg', width: 1200, height: 630, alt: 'RRB NTPC Graduate 2026 age limit calculator' }],
  },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
};

const FAQS = [
  {
    q: 'What is the RRB NTPC Graduate 2026 age limit?',
    a: '18 to 33 years as on 1 January 2027 for UR and EWS, which means born between 2 January 1994 and 1 January 2009. OBC-NCL can be up to 36 and SC/ST up to 38.',
  },
  {
    q: 'On which date is my age counted?',
    a: 'On 1 January 2027, the cut-off date in CEN 06/2026. Not on the day you applied, and not on the exam day.',
  },
  {
    q: 'I turn 33 exactly on 1 January 2027. Am I within the limit?',
    a: 'Not as UR or EWS. The window starts on 2 January 1994, so someone born on 1 January 1994 misses it by one day. A community or special relaxation would bring you inside it.',
  },
  {
    q: 'Can I add two relaxations together?',
    a: 'No. The PwBD and ex-servicemen figures already include the community relaxation (for example PwBD OBC-NCL is 13 years), and you cannot stack two special categories. Pick the one that applies; if several do, the largest single relaxation counts.',
  },
  {
    q: 'I am OBC but applying for an unreserved (UR) vacancy. Do I get 3 years?',
    a: 'No. Reports of the CEN say SC, ST and OBC candidates applying against UR vacancies get no age relaxation. Set the category to UR in the calculator to see your limit.',
  },
  {
    q: 'Is there a one-time 3-year relaxation like last year?',
    a: 'Not in this notice. Last cycle raised the graduate limit to 36 once. CEN 06/2026’s UR window starts on 2 January 1994, which is a 33-year limit.',
  },
  {
    q: 'Does the calculator store my date of birth?',
    a: 'Only if you print, download or copy a result: that check is saved in this browser so you can reopen it, and Clear history removes it. Nothing is sent to us.',
  },
];

export default function RrbNtpcGraduateAgePage() {
  const rows = relaxationRows(RULE, S);
  const urEarliest = earliestFor(S.cutoff, S.upper);
  const latest = latestFor(S.cutoff, S.min);
  const dayBefore = '1994-01-01';
  const step1 = checkAge(RULE, S, '1994-08-15', 'ur', 'none');
  const caseUr = checkAge(RULE, S, '1991-06-10', 'ur', 'none');
  const caseObc = checkAge(RULE, S, '1991-06-10', 'obc', 'none');
  const caseEsm = checkAge(RULE, S, '1978-03-20', 'ur', 'esm', 15);
  const esmLimit = limitFor(RULE, S, 'ur', 'esm', 15);
  const caseRail = checkAge(RULE, S, '1987-05-12', 'ur', 'rail');
  const bars = [
    { label: 'UR / EWS', base: S.upper, relax: 0 },
    { label: 'OBC-NCL', base: S.upper, relax: 3 },
    { label: 'SC / ST', base: S.upper, relax: 5 },
    { label: 'Widowed / divorced (UR)', base: S.upper, relax: RULE.widowMax.ur - S.upper },
    { label: 'Railway staff (UR)', base: S.upper, relax: RULE.railMax.ur - S.upper },
    { label: 'PwBD (UR)', base: S.upper, relax: 10 },
    { label: 'PwBD (OBC-NCL)', base: S.upper, relax: 13 },
    { label: 'PwBD (SC / ST)', base: S.upper, relax: 15 },
  ];
  const maxBar = 50;
  const quick = rows.filter((_, i) => [0, 1, 2, 3, 4, 5, 6, 9].includes(i));

  const schema = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: 'RRB NTPC Graduate Age Limit Calculator 2026',
      url: `${siteConfig.url}${PATH}`,
      description: DESCRIPTION,
      applicationCategory: 'EducationalApplication',
      operatingSystem: 'Any',
      browserRequirements: 'Requires JavaScript',
      isAccessibleForFree: true,
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
      publisher: { '@type': 'Organization', name: siteConfig.publisher.name, url: siteConfig.url },
      dateModified: RULE.checkedOn,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: FAQS.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    },
  ];

  const card = 'rounded-2xl border border-gray-200 bg-white p-5 md:p-8';
  const h2 = 'text-2xl font-black text-gray-900 mb-4 scroll-mt-24';
  const h3 = 'text-xl font-black text-gray-900 mt-10 mb-3 scroll-mt-24';
  const p = 'text-gray-700 leading-relaxed mb-4';
  const tip = 'rounded-xl border-l-4 border-orange-400 bg-orange-50 p-4 my-6';

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      {schema.map((s, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s).replace(/</g, '\\u003c') }} />
      ))}
      <div className="no-print">
        <Breadcrumb
          items={[
            { name: 'Home', url: '/' },
            { name: 'Education', url: '/category/education' },
            { name: 'RRB NTPC Graduate Age Limit Calculator 2026', url: PATH },
          ]}
        />
      </div>

      {/* Hero */}
      <section className="no-print mb-6 max-w-4xl">
        <p className="text-xs font-bold uppercase tracking-wide text-orange-600 mb-2">Free tool · Updated {longDate(RULE.checkedOn)}</p>
        <h1 className="text-3xl md:text-4xl font-black text-gray-900 leading-tight">RRB NTPC Graduate Age Limit Calculator 2026: Check Your Eligibility by Date of Birth</h1>
        <p className="text-lg text-gray-700 mt-3">
          Age limit under {RULE.notice}: <strong>18 to 33 years as on {longDate(S.cutoff)}</strong>, so UR and EWS candidates must be born between {longDate(urEarliest)} and {longDate(latest)}. Enter your date of birth and category to see your exact age, the relaxation that applies and your permitted window.
        </p>
        <ul className="flex flex-wrap gap-2 mt-4 text-sm">
          {['Free, no sign-up', `Set to ${RULE.notice} (cut-off ${longDate(S.cutoff)})`, 'Category and special relaxations', 'Nothing leaves your browser'].map((t) => (
            <li key={t} className="rounded-full bg-green-50 border border-green-200 text-green-800 px-3 py-1">
              ✓ {t}
            </li>
          ))}
        </ul>
        <a href="#calculator" className="inline-flex items-center mt-5 min-h-[44px] px-5 rounded-xl bg-orange-600 text-white font-semibold">
          Check my age ↓
        </a>
      </section>

      {/* Calculator */}
      <AgeLimitCalculator notice={RULE.notice} />

      <div className="no-print mt-10 space-y-10">
        {/* How to use */}
        <section id="how-to-use" className={card}>
          <h2 className={h2}>How to Use the RRB NTPC Graduate Age Limit Calculator</h2>

          <div className="grid sm:grid-cols-2 gap-3 mb-5">
            <div className="rounded-xl border border-gray-200 p-4 flex gap-3">
              <div className="w-10 h-10 rounded-full bg-orange-100 text-orange-700 font-black flex items-center justify-center shrink-0">S</div>
              <div>
                <p className="font-bold text-gray-900">Compiled by Supraja</p>
                <p className="text-sm text-gray-600">Built the calculator and checked its dates against reports of {RULE.notice}, with AI assistance for drafting and testing.</p>
              </div>
            </div>
            <div className="rounded-xl border border-gray-200 p-4 flex gap-3">
              <div className="w-10 h-10 rounded-full bg-gray-100 text-gray-500 font-black flex items-center justify-center shrink-0">?</div>
              <div>
                <p className="font-bold text-gray-900">
                  Expert review <span className="text-xs font-semibold text-amber-800 bg-amber-100 rounded px-2 py-0.5 ml-1">Pending</span>
                </p>
                <p className="text-sm text-gray-600">No named reviewer has compared these limits with the {RULE.notice} PDF yet. Treat the CEN as the final word.</p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-1 text-sm text-gray-600 mb-5">
            <span>
              <strong className="text-gray-900">Last updated:</strong> {longDate(RULE.checkedOn)}
            </span>
            <span>
              <strong className="text-gray-900">Notice:</strong> {RULE.notice} (NTPC graduate posts)
            </span>
            <span>
              <strong className="text-gray-900">Reading time:</strong> 7 min
            </span>
          </div>

          <p className={p}>
            Age is the one condition you can’t fix after applying. A wrong photo can be corrected in the modification window; a date of birth one day outside the range can’t. Three things trip people up: age is counted on a fixed cut-off date, not today; the upper limit is an age you must not have reached; and each category adds its relaxation differently.
          </p>

          <figure id="dob-window" className="my-6 scroll-mt-24">
            <div className="grid grid-cols-1 sm:grid-cols-[1fr_1.4fr_1fr] rounded-xl overflow-hidden border border-gray-200 text-sm" role="img" aria-label={`UR and EWS date-of-birth window: born on or before ${longDate(dayBefore)} is over the limit; born ${longDate(urEarliest)} to ${longDate(latest)} is within it; born after ${longDate(latest)} is under 18.`}>
              <div className="bg-red-50 p-4">
                <p className="font-bold text-red-900">Over the limit</p>
                <p className="text-red-800">Born on or before {longDate(dayBefore)}</p>
              </div>
              <div className="bg-green-50 p-4 border-y sm:border-y-0 sm:border-x border-gray-200">
                <p className="font-bold text-green-900">Within the limit</p>
                <p className="text-green-800">
                  Born {longDate(urEarliest)} to {longDate(latest)}
                </p>
              </div>
              <div className="bg-red-50 p-4">
                <p className="font-bold text-red-900">Under 18</p>
                <p className="text-red-800">Born on or after 2 January 2009</p>
              </div>
            </div>
            <figcaption className="text-sm text-gray-500 mt-2">The UR and EWS date-of-birth window in {RULE.notice} (18 to 33 years as on {longDate(S.cutoff)}).</figcaption>
          </figure>

          <h3 className={h3}>Step 1: Enter your date of birth</h3>
          <p className={p}>
            Type the day, pick the month and type the four-digit year exactly as printed on your Class 10 certificate. The calculator rejects dates that don’t exist, such as 31 February, and dates after the cut-off. Your age on {longDate(S.cutoff)} appears beside the field straight away.
          </p>
          <div className="rounded-xl bg-gray-50 border border-gray-200 p-4 my-4 text-gray-700">
            <strong className="text-gray-900">Example:</strong> a UR candidate born on 15 August 1994 is {ymdText(step1.age)} old on {longDate(S.cutoff)}. The earliest permitted date is {longDate(urEarliest)}, so this candidate is inside the window by {ymdText(step1.margin)}.
          </div>
          <div className={tip}>
            <p className="font-bold text-gray-900">Tip: count to the cut-off date, not to today</p>
            <p className="text-gray-700 text-sm mt-1">You can be 34 on the exam day and still be eligible, as long as you were under 33 on {longDate(S.cutoff)}.</p>
          </div>

          <h3 className={h3}>Step 2: Choose your category and any special relaxation</h3>
          <p className={p}>
            Pick the community you claim: UR, EWS, OBC-NCL, SC or ST. OBC-NCL adds 3 years and SC/ST add 5. EWS gets reserved seats but no extra years. Then choose a special category if one applies: PwBD, ex-serviceman, serving railway staff, railway quasi-administrative staff, or a widowed, divorced or judicially separated woman who has not remarried. Ex-servicemen and quasi-administrative staff also enter their years of service.
          </p>

          <figure className="my-6">
            <ul className="space-y-2" aria-label="Upper age limit by category">
              {bars.map((b) => (
                <li key={b.label} className="grid grid-cols-[9rem_1fr_2.5rem] sm:grid-cols-[13rem_1fr_3rem] items-center gap-3 text-sm">
                  <span className="text-gray-700">{b.label}</span>
                  <span className="flex h-3 rounded-full bg-gray-100 overflow-hidden">
                    <span className="bg-gray-700" style={{ width: `${(b.base / maxBar) * 100}%` }} />
                    <span className="bg-orange-500" style={{ width: `${(b.relax / maxBar) * 100}%` }} />
                  </span>
                  <span className="font-bold text-gray-900 text-right">{b.base + b.relax}</span>
                </li>
              ))}
            </ul>
            <figcaption className="text-sm text-gray-500 mt-2">Upper age limit in years. Dark: the 33-year base. Orange: the relaxation on top.</figcaption>
          </figure>

          <div className="rounded-xl border border-red-200 bg-red-50 p-4 my-6">
            <p className="font-bold text-red-900">One day decides it</p>
            <p className="text-sm text-red-900 mt-1">
              A UR candidate born on <strong>{longDate(dayBefore)}</strong> is exactly 33 on {longDate(S.cutoff)} and is <strong>over the limit by one day</strong>. Born on <strong>{longDate(urEarliest)}</strong>, they are 32 years, 11 months and 30 days old and within it. At the other end, born on {longDate(latest)} is exactly 18 and within; born a day later is too young.
            </p>
          </div>

          <h3 className={h3}>Step 3: Leave the notification settings at {RULE.notice}</h3>
          <p className={p}>
            The settings start at the {RULE.notice} values: cut-off {longDate(S.cutoff)}, minimum 18, upper limit 33. Change them only to check a different notice. The earliest and latest dates the result shows should match the date-of-birth table printed in the CEN for your category.
          </p>
          <div className={tip}>
            <p className="font-bold text-gray-900">Common mistake: reading “up to 33” as “33 is fine”</p>
            <p className="text-gray-700 text-sm mt-1">You must not have reached 33 on the cut-off date. That’s why the earliest permitted date of birth is {longDate(urEarliest)}, the day after the 33rd-birthday date.</p>
          </div>

          <h3 className={h3}>Step 4: Read the result and keep a copy</h3>
          <p className={p}>
            The result turns green inside the window and red outside it, and says by how much. Print gives a one-page summary; Download PDF opens the same sheet in the print dialog (choose Save as PDF); Copy summary copies plain text for a message; Share sends only the page link, never your details.
          </p>

          <h3 className={h3}>Who should use this calculator</h3>
          <figure className="my-4 rounded-xl border border-gray-200 p-4">
            <ul className="space-y-2 text-sm text-gray-700">
              {[
                'Class 10 certificate showing your date of birth',
                'Community certificate for OBC-NCL, SC or ST, in the CEN’s format',
                'Disability certificate for PwBD relaxation',
                'Discharge certificate for ex-servicemen relaxation',
                'Service certificate for railway staff relaxation',
              ].map((x) => (
                <li key={x}>☐ {x}</li>
              ))}
            </ul>
            <figcaption className="text-sm text-gray-500 mt-3">Every relaxation must be backed by a certificate at document verification.</figcaption>
          </figure>
          <p className={p}>
            <strong>Fresh graduates</strong> mostly need the lower end: 18 completed by {longDate(S.cutoff)}. The graduate posts in {RULE.notice} are Goods Train Manager, Chief Commercial cum Ticket Supervisor, Junior Accounts Assistant cum Typist and Senior Clerk cum Typist.
          </p>
          <p className={p}>
            <strong>Candidates near the upper limit</strong> should read the margin rather than estimate. <strong>OBC-NCL, SC and ST candidates</strong> can switch to UR to see what happens if a certificate isn’t accepted or they apply against an unreserved seat. <strong>PwBD candidates, ex-servicemen and railway staff</strong> get the addition done for them.
          </p>

          <div id="worked-examples" className="scroll-mt-24 space-y-4 mt-8">
            <div className="rounded-xl border border-gray-200 p-5">
              <p className="font-black text-gray-900">Worked example: one date of birth, two categories</p>
              <p className="text-sm text-gray-500 mb-2">Illustration, not a real candidate.</p>
              <p className="text-gray-700 text-sm">
                Born 10 June 1991, age on {longDate(S.cutoff)}: {ymdText(caseUr.age)}. As <strong>UR</strong>, the window starts {longDate(caseUr.earliest)}, so this date is over the limit by {ymdText(caseUr.margin)}. As <strong>OBC-NCL</strong>, the limit becomes {caseObc.limit.upperAge} and the window starts {longDate(caseObc.earliest)}: now within it, with {ymdText(caseObc.margin)} to spare.
              </p>
            </div>
            <div className="rounded-xl border border-gray-200 p-5">
              <p className="font-black text-gray-900">Worked example: ex-serviceman with 15 years of service</p>
              <p className="text-sm text-gray-500 mb-2">Illustration, not a real candidate.</p>
              <p className="text-gray-700 text-sm">
                A UR ex-serviceman born 20 March 1978 is {ymdText(caseEsm.age)} old on the cut-off date. The calculator allows 33 + 15 years of service + 3 = {esmLimit.upperAge}, so the window starts {longDate(caseEsm.earliest)}. Result: {caseEsm.status === 'within' ? 'within the age limit' : 'over the limit'}, by {ymdText(caseEsm.margin)}.
              </p>
            </div>
            <div className="rounded-xl border border-gray-200 p-5">
              <p className="font-black text-gray-900">Worked example: serving railway staff</p>
              <p className="text-sm text-gray-500 mb-2">Illustration, not a real candidate.</p>
              <p className="text-gray-700 text-sm">
                A UR railway employee with more than 3 years of service, born 12 May 1987, is {ymdText(caseRail.age)} old. The fixed limit is {RULE.railMax.ur}, so the window starts {longDate(caseRail.earliest)}: {caseRail.status === 'within' ? 'within' : 'over'} by {ymdText(caseRail.margin)}.
              </p>
            </div>
          </div>

          <h3 id="common-mistakes" className={h3}>Why age calculations go wrong</h3>
          <div className="overflow-x-auto rounded-xl border border-gray-200">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 text-left">
                <tr>
                  <th className="px-4 py-3 font-semibold text-gray-900">Mistake</th>
                  <th className="px-4 py-3 font-semibold text-gray-900">Why it happens</th>
                  <th className="px-4 py-3 font-semibold text-gray-900">How the calculator avoids it</th>
                </tr>
              </thead>
              <tbody className="text-gray-700">
                {[
                  ['Counting age to today', 'General age calculators use the current date', `Age is always counted to ${longDate(S.cutoff)}`],
                  ['Treating 33 as allowed', '“Up to 33” is read as “33 is fine”', 'Shows the exact earliest date of birth'],
                  ['Subtracting years only', '2027 minus birth year ignores month and day', 'Counts completed years, months and days'],
                  ['Stacking relaxations', 'PwBD or ex-servicemen years added on top of community years', 'Uses the combined figure for your exact choice'],
                  ['OBC relaxation on a UR seat', 'Assuming community years apply to any vacancy', 'Switch to UR to see the unreserved limit'],
                  ['Using last year’s limits', 'Last cycle had a one-time limit of 36', `Set to ${RULE.notice}: 33 for UR`],
                ].map(([a, b, c]) => (
                  <tr key={a} className="border-t border-gray-100 align-top">
                    <td className="px-4 py-3 font-semibold text-gray-900">{a}</td>
                    <td className="px-4 py-3">{b}</td>
                    <td className="px-4 py-3">{c}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h3 id="age-limits" className={h3}>RRB NTPC Graduate 2026 age limit and relaxation table</h3>
          <p className={p}>
            Every category the calculator handles, at the {RULE.notice} settings. For all rows, the latest permitted date of birth is {longDate(latest)}.
          </p>
          <div className="overflow-x-auto rounded-xl border border-gray-200">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 text-left">
                <tr>
                  <th className="px-4 py-3 font-semibold text-gray-900">Category</th>
                  <th className="px-4 py-3 font-semibold text-gray-900">Relaxation</th>
                  <th className="px-4 py-3 font-semibold text-gray-900">Upper limit</th>
                  <th className="px-4 py-3 font-semibold text-gray-900">Born not earlier than</th>
                </tr>
              </thead>
              <tbody className="text-gray-700">
                {rows.map((r) => (
                  <tr key={r.who} className="border-t border-gray-100">
                    <td className="px-4 py-3 font-semibold text-gray-900">{r.who}</td>
                    <td className="px-4 py-3">{r.relax}</td>
                    <td className="px-4 py-3">{r.upper} years</td>
                    <td className="px-4 py-3 whitespace-nowrap">{longDate(r.earliest)}</td>
                  </tr>
                ))}
                <tr className="border-t border-gray-100">
                  <td className="px-4 py-3 font-semibold text-gray-900">Ex-serviceman</td>
                  <td className="px-4 py-3">Service + 3 (UR/EWS), + 6 (OBC-NCL), + 8 (SC/ST)</td>
                  <td className="px-4 py-3">Depends on service</td>
                  <td className="px-4 py-3">Use the calculator</td>
                </tr>
                <tr className="border-t border-gray-100">
                  <td className="px-4 py-3 font-semibold text-gray-900">Railway quasi-administrative staff</td>
                  <td className="px-4 py-3">Years of service, up to {RULE.quasiMaxYears}</td>
                  <td className="px-4 py-3">Up to {S.upper + RULE.quasiMaxYears} (UR)</td>
                  <td className="px-4 py-3">Use the calculator</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-gray-500 mt-2">
            UR/EWS, OBC-NCL and SC/ST windows match the date-of-birth table reported from {RULE.notice}; the rest are worked out by the same rule. Ex-servicemen and quasi-administrative rules are as reported and come with conditions in the CEN.
          </p>

          <div id="sources" className="mt-8 rounded-xl bg-gray-50 border border-gray-200 p-5 scroll-mt-24">
            <p className="font-black text-gray-900 mb-2">Sources and references</p>
            <ol className="list-decimal pl-5 space-y-1 text-sm text-gray-700">
              <li>
                {RULE.notice} (NTPC graduate posts), age limit and age relaxation paragraphs, on{' '}
                <a href="https://www.rrbapply.gov.in/" target="_blank" rel="noopener noreferrer" className="text-blue-600">
                  rrbapply.gov.in
                </a>{' '}
                and the regional RRB websites.
              </li>
              <li>The date-of-birth table in the same CEN, which lists the permitted range for each community.</li>
              <li>
                Indian Railways,{' '}
                <a href="https://indianrailways.gov.in/" target="_blank" rel="noopener noreferrer" className="text-blue-600">
                  indianrailways.gov.in
                </a>
                , which links to every RRB.
              </li>
            </ol>
          </div>

          <h3 id="faq" className={h3}>Frequently asked questions</h3>
          <div className="space-y-3">
            {FAQS.map((f) => (
              <details key={f.q} className="rounded-xl border border-gray-200 bg-white px-4">
                <summary className="cursor-pointer py-3 font-semibold text-gray-900 min-h-[44px]">{f.q}</summary>
                <p className="pb-4 text-gray-600">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* Quick reference */}
        <section id="quick-reference" className={card}>
          <h2 className={h2}>RRB NTPC Graduate Age Limit Quick Reference</h2>
          <p className={p}>Upper limits and earliest dates of birth under {RULE.notice}, at a glance.</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {quick.map((r) => (
              <div key={r.who} className="rounded-xl border border-gray-200 border-t-4 border-t-orange-400 p-4">
                <p className="text-2xl font-black text-gray-900">{r.upper} years</p>
                <p className="text-sm font-semibold text-gray-800 mt-1">{r.who}</p>
                <p className="text-xs text-gray-500 mt-1">Born on or after {longDate(r.earliest)}</p>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap gap-3 mt-5">
            <a href="#age-limits" className="min-h-[44px] inline-flex items-center px-4 rounded-xl border border-gray-300 font-semibold text-gray-800">
              Full relaxation table →
            </a>
            <a href="#calculator" className="min-h-[44px] inline-flex items-center px-4 rounded-xl bg-orange-600 text-white font-semibold">
              Check your own date of birth →
            </a>
          </div>
        </section>

        {/* More on this page */}
        <section className={card}>
          <h2 className={h2}>More on this page</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {[
              ['#age-limits', 'Age limit and relaxation table', 'Every category with its upper limit and earliest date of birth.'],
              ['#dob-window', 'The date-of-birth window', 'Where the window starts and ends, and why one day matters.'],
              ['#how-to-use', 'How to use the calculator', 'Date of birth, category, settings, then read and save the result.'],
              ['#worked-examples', 'Worked examples', 'UR vs OBC-NCL, an ex-serviceman and a railway employee.'],
              ['#common-mistakes', 'Why age calculations go wrong', 'Six mistakes, from counting to today to last year’s limit.'],
              ['#faq', 'FAQ', 'Cut-off date, turning 33, combining relaxations, UR seats.'],
            ].map(([href, t, d]) => (
              <a key={href} href={href} className="rounded-xl border border-gray-200 p-4 hover:border-orange-300">
                <p className="font-bold text-gray-900">{t}</p>
                <p className="text-sm text-gray-600 mt-1">{d}</p>
              </a>
            ))}
          </div>
          <p className="text-sm text-gray-700 mt-5">
            Also see the{' '}
            <Link href="/tools/rrb-ntpc-graduate-last-date-2026" className="text-blue-600 font-semibold">
              RRB NTPC Graduate 2026 last date countdown
            </Link>{' '}
            for the status of every deadline and CBT 1.
          </p>
        </section>

        {/* About / trust */}
        <section id="trust" className={card}>
          <h2 className={h2}>About this calculator</h2>
          <p className={p}>
            It does one job: counts your age on the cut-off date and compares it with the window for your category. It is independent and not run by, endorsed by or connected to Indian Railways or any Railway Recruitment Board. It can’t tell you whether a certificate will be accepted.
          </p>
          <ul className="grid sm:grid-cols-2 gap-2 text-sm text-gray-700">
            {[
              `Age counted in completed years, months and days to ${longDate(S.cutoff)}`,
              'Settings visible and editable, with Reset to the notice values',
              'Date logic tested at the window edges and on leap days',
              'No account, no upload: everything runs in your browser',
              'Drafted with AI assistance; expert review pending',
              'Indicative result only: the CEN is the final word',
            ].map((t) => (
              <li key={t} className="rounded-lg bg-gray-50 p-3">
                {t}
              </li>
            ))}
          </ul>
          <p className="text-sm text-gray-600 mt-4">
            <strong className="text-gray-900">What is stored:</strong> a check you print, download or copy is saved in this browser so you can reopen it. Clear history in the calculator removes it.
          </p>
        </section>
      </div>
    </div>
  );
}
