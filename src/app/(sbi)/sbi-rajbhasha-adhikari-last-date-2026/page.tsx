// Page-specific by design: every section below exists because of something in advertisement
// CRPD/SCO/2026-27/32 or on the SBI careers page. Shared tools are components; shared explanations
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
import { RECRUITMENTS, daysBetween, formatDate } from '@/lib/recruitments';
import { SBI_SCO_DEADLINES, SBI_SCO_CHECKED_ON, SBI_CAREERS } from '@/lib/sbi-extensions';
import { CompletionFlow, ReadyCheck, RiskMap, Mismatch, ProofKit, STALE_SIGNS } from './decision';

const ID = 'sbi-rajbhasha-adhikari-2026';
const R = RECRUITMENTS.find((x) => x.id === ID)!;
const PATH = R.pageUrl!;
const TITLE = 'SBI Rajbhasha Adhikari Last Date 2026: Days Left to Apply';
const LAST = formatDate(R.end);
const START = formatDate(R.start);
const CHECKED = formatDate(R.checkedOn);
const PRINT = formatDate(R.printEnd!);
const DESCRIPTION = `SBI Rajbhasha Adhikari 2026 last date is ${LAST}. What SBI counts as a completed application, a 72-hour risk map, what to do when payment and confirmation disagree, proof to keep, and SBI's extension record.`;
const HINDI_NOTICE =
  'https://sbi.bank.in/documents/77530/57941334/01122026_SBI+-+CRPD-SCO-2026-27_32+-+Hindi.pdf/e230c462-5474-b42d-c889-24925a105b9c?t=1796104744849';

// From the English advertisement; page numbers as printed at the foot of each page.
const GLANCE = [
  { label: 'Posts', value: '21 (UR 10, OBC 5, SC 3, EWS 2, ST 1), one of them for a visually impaired candidate', ref: 'p. 3' },
  { label: 'Grade', value: 'JMGS-I, regular. Basic pay ₹48,480 rising to ₹85,920, plus allowances', ref: 'p. 5' },
  { label: 'Age', value: '23 to 32 on 31 Oct 2026 for General and EWS', ref: 'pp. 1, 3' },
  {
    label: 'Degree',
    value: 'A master’s that pairs Hindi and English: one as the subject and the other as a subject or medium, or another subject with both covered that way',
    ref: 'pp. 1, 4',
  },
  { label: 'Fee', value: '₹750 for General, EWS and OBC; nothing for SC, ST and PwBD. Not refundable', ref: 'p. 8' },
  { label: 'Selection', value: 'Online test (tentatively January 2027) and interview, merit weighted 70:30', ref: 'pp. 5–7' },
];

const AGE_POSTS = [
  {
    name: 'Rajbhasha Adhikari',
    min: 23,
    max: { UR: 32, EWS: 32, OBC: 35, SC: 37, ST: 37, 'PwBD-UR': 42, 'PwBD-OBC': 45, 'PwBD-SC/ST': 47 },
  },
];

// What sets this notice apart from a typical SBI officer advertisement. Each item cites its source.
const DIFFERENT = [
  {
    t: 'The careers page never names the post',
    d: (
      <>
        The card reads “Recruitment of Specialist Cadre Officer on Regular Basis”. The card directly below it has the same
        title and closes on 10-12-2026 (Data Scientist posts, 2026-27/31). Match the number {R.advtNo}.
      </>
    ),
    ref: 'SBI careers page, 3 Dec 2026',
  },
  {
    t: 'Your Hindi answers are typed, not written',
    d: 'The descriptive paper is 26 questions for 75 marks in 100 minutes, answered on a keyboard. For Hindi the notice names two layouts: Inscript and Remington (GAIL). Practise one before January.',
    ref: 'p. 6',
  },
  {
    t: 'Only Professional Knowledge and the descriptive paper decide your rank',
    d: 'Reasoning, General Awareness and English (25 marks each) only need a pass. Your written-test merit comes from the 25-mark Professional Knowledge paper plus the 75-mark descriptive paper. No negative marking.',
    ref: 'p. 6',
  },
  {
    t: 'The experience must be translation, and the certificate must say so',
    d: 'One year of full-time English–Hindi translation after your degree, in government, a PSU or banking, financial services and insurance. A certificate that only says “officer” or “clerk” will not do; it must name the translation work.',
    ref: 'pp. 1, 4',
  },
  {
    t: 'A third Indian language helps',
    d: 'Preferred, not required: having studied an Eighth Schedule language other than Hindi at 10th level.',
    ref: 'p. 4',
  },
];

const FAQS = [
  {
    q: 'What is the SBI Rajbhasha Adhikari last date to apply in 2026?',
    a: `${LAST}, for registration and fee payment together (opened ${START}). Neither the PDF nor the form gives a closing hour.`,
  },
  {
    q: 'Does paying the fee before 20 December guarantee my registration?',
    a: 'Only a successful payment that shows on your e-receipt counts. A debit from your account without an e-receipt is not proof; check Re-Print before doing anything else.',
  },
  {
    q: 'Will the SBI Rajbhasha Adhikari last date be extended?',
    a: `Not as of ${CHECKED}. Seven of SBI's nine closed specialist officer ads this year did move, but only two of the four regular posts. The table on this page has each one.`,
  },
  {
    q: 'Which keyboard do I need for the Hindi descriptive answers?',
    a: 'The notice lists Inscript and Remington (GAIL). It does not mention phonetic typing, so do not count on it.',
  },
  {
    q: 'Where is the Hindi version of the notice?',
    a: 'On the same SBI careers card, beside the English PDF. Its file is dated 1 December, a day after the English one, so check both if a figure looks different.',
  },
];

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: `${siteConfig.url}${PATH}` },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    type: 'website',
    url: `${siteConfig.url}${PATH}`,
    images: [{ url: '/images/sbi-rajbhasha-adhikari-last-date-2026.jpg', width: 1200, height: 630, alt: `${TITLE}: ${LAST}` }],
  },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
};

export default function SbiRajbhashaAdhikariLastDatePage() {
  const extendedAds = SBI_SCO_DEADLINES.filter((x) => x.final !== x.printed);
  const addedDays = extendedAds.map((x) => daysBetween(x.printed, x.final));

  const toolSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'SBI Rajbhasha Adhikari 2026 Last Date Countdown',
    url: `${siteConfig.url}${PATH}`,
    description: DESCRIPTION,
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Any',
    browserRequirements: 'Requires JavaScript',
    isAccessibleForFree: true,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
    inLanguage: 'en-IN',
    featureList: [
      'Countdown to 20 Dec 2026 in IST, with the 4 Jan 2027 print deadline',
      'Age check on the 31 Oct 2026 cut-off with SBI category relaxations',
      'SBI 2026-27 specialist officer extension record, printed vs final last date',
      'Annotated screenshots of the SBI careers card and the IBPS dates table',
      'Google Calendar reminders',
      'Stages SBI recognises, from saved form to paid registration, with the rule for each',
      'Risk map for the last 72 hours and seven payment or confirmation mismatch cases',
    ],
    screenshot: `${siteConfig.url}/images/how-to-check/sbi-rajbhasha-application-dates.jpg`,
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
    <article data-unique-scope={`recruitment:${ID}`} data-names="SBI|State Bank of India|Rajbhasha Adhikari|राजभाषा अधिकारी|IBPS" className="max-w-5xl mx-auto px-4 py-5">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(toolSchema).replace(/</g, '\\u003c') }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema).replace(/</g, '\\u003c') }} />
      <Breadcrumb
        items={[
          { name: 'Last dates', url: '/' },
          { name: 'SBI Rajbhasha Adhikari last date 2026', url: PATH },
        ]}
      />

      <header className="mb-4">
        <p className="text-xs font-bold uppercase tracking-wide text-orange-700">SBI Hindi officer post · re-checked {CHECKED}</p>
        <h1 className="text-[22px] sm:text-3xl font-black text-gray-900 leading-tight mt-1">{TITLE}</h1>
        <p className="text-gray-700 mt-1" lang="hi">
          SBI {R.hindiName} अंतिम तिथि 2026
        </p>
        <p className="text-sm text-gray-600 mt-2">
          Advt. {R.advtNo} ·{' '}
          <a href={R.noticeUrl} target="_blank" rel="noopener noreferrer" className="text-blue-700 underline">
            English PDF
          </a>{' '}
          ·{' '}
          <a href={HINDI_NOTICE} target="_blank" rel="noopener noreferrer" className="text-blue-700 underline">
            हिंदी PDF
          </a>{' '}
          ·{' '}
          <a href={R.sourcePage} target="_blank" rel="noopener noreferrer" className="text-blue-700 underline">
            SBI careers page
          </a>{' '}
          · by{' '}
          <Link href={MAINTAINER_URL} className="text-blue-700 underline">
            {MAINTAINER}
          </Link>
        </p>
      </header>

      <div className="rounded-2xl bg-gray-900 text-white p-4 sm:p-5 mb-5">
        <p className="text-base sm:text-lg leading-relaxed">
          Apply and pay by <strong className="text-orange-300">{LAST}</strong>; no closing hour is printed. Then print the
          form by {PRINT}, a date you will find only on the IBPS page, not in SBI’s PDF.
        </p>
      </div>

      <LastDateCountdown recruitmentId={ID} label="SBI Rajbhasha Adhikari" />

      <div className="max-w-3xl">
        <nav aria-label="On this page" className="mt-8 rounded-2xl border border-gray-200 bg-white p-4 text-sm">
          <p className="font-bold text-gray-900 mb-2">Before you apply, decide with the rules</p>
          <ol className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1 list-decimal pl-5">
            {[
              ['completed', 'When SBI counts you as applied'],
              ['ready', 'What must be ready before you open the form'],
              ['risk-map', 'Risk map for 17–20 December'],
              ['mismatch', 'If payment and confirmation disagree'],
              ['proof', 'Records to keep'],
              ['extension-record', 'Will the date move?'],
            ].map(([id, t]) => (
              <li key={id}>
                <a href={`#${id}`} className="text-blue-700 underline">
                  {t}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <CompletionFlow />
        <ReadyCheck />
        <RiskMap />
        <Mismatch />
        <ProofKit />
        <section id="different" className="mt-10 scroll-mt-6" aria-labelledby="different-title">
          <h2 id="different-title" className="text-2xl font-black text-gray-900">
            Five things this notice does differently
          </h2>
          <p className="text-gray-600 mt-1">
            Read from the 13-page English advertisement and the SBI careers page. Page numbers are printed at the foot of each
            PDF page.
          </p>
          <ol className="mt-4 space-y-2">
            {DIFFERENT.map((m, i) => (
              <li key={m.t} className="flex gap-3 rounded-xl border border-gray-200 bg-white p-4">
                <span className="w-7 h-7 shrink-0 rounded-full bg-gray-900 text-white font-black flex items-center justify-center text-sm">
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
            21 posts, ₹750 fee, a master’s with Hindi and English
          </h2>
          <div className="mt-4">
            <AtAGlance
              rows={GLANCE}
              source={
                <>
                  From the{' '}
                  <a href={R.noticeUrl} target="_blank" rel="noopener noreferrer" className="underline">
                    English advertisement
                  </a>
                  , read {CHECKED}.
                </>
              }
            />
          </div>
          <h3 id="age-check" className="text-lg font-black text-gray-900 mt-6 mb-2 scroll-mt-6">
            Born between 1 Nov 1993 and 31 Oct 2003? Check your age on 31 October 2026
          </h3>
          <AgeOnCutoff
            cutoff="2026-10-31"
            posts={AGE_POSTS}
            categories={['UR', 'EWS', 'OBC', 'SC', 'ST', 'PwBD-UR', 'PwBD-OBC', 'PwBD-SC/ST']}
            pageRef="advertisement, page 3"
            note="SBI does not let you add two relaxations together."
          />
        </section>

        <section id="key-dates" className="mt-10 scroll-mt-6" aria-labelledby="dates-title">
          <h2 id="dates-title" className="text-2xl font-black text-gray-900">
            30 November to 4 January: the five SBI form dates
          </h2>
          <p className="text-gray-600 mt-1 mb-4">
            Registration, fee and editing all stop on {LAST}; only printing runs on into January.
          </p>
          <KeyDatesTimeline recruitmentId={ID} />
        </section>

        <section id="extension-record" className="mt-10 scroll-mt-6" aria-labelledby="ext-title">
          <h2 id="ext-title" className="text-2xl font-black text-gray-900">
            Will 20 December move? SBI’s record this year
          </h2>
          <p className="text-gray-700 mt-2">
            We compared the last date printed in each SBI specialist officer advertisement of 2026-27 with the final last
            date on the SBI careers page. Of the {SBI_SCO_DEADLINES.length} that have closed,{' '}
            <strong>
              {extendedAds.length} were extended, by {Math.min(...addedDays)} to {Math.max(...addedDays)} days
            </strong>
            , and {SBI_SCO_DEADLINES.length - extendedAds.length} closed on the printed date.
          </p>
          <div className="mt-4 overflow-x-auto rounded-2xl border border-gray-200 bg-white">
            <table className="w-full text-sm min-w-[560px]">
              <thead className="bg-gray-50 text-left text-gray-600">
                <tr>
                  <th className="p-3 font-semibold">Advertisement</th>
                  <th className="p-3 font-semibold">Printed last date</th>
                  <th className="p-3 font-semibold">Final last date</th>
                  <th className="p-3 font-semibold">Change</th>
                </tr>
              </thead>
              <tbody>
                {SBI_SCO_DEADLINES.map((x) => {
                  const added = daysBetween(x.printed, x.final);
                  return (
                    <tr key={x.advt} className="border-t border-gray-100 align-top">
                      <td className="p-3">
                        <span className="font-semibold text-gray-900">{x.advt.replace('CRPD/SCO/', '')}</span>
                        <span className="block text-xs text-gray-500">{x.post}</span>
                      </td>
                      <td className="p-3 text-gray-700 whitespace-nowrap">{formatDate(x.printed)}</td>
                      <td className="p-3 font-semibold text-gray-900 whitespace-nowrap">{formatDate(x.final)}</td>
                      <td className="p-3 text-gray-700">
                        {added > 0 ? (
                          <>
                            <span className="font-semibold text-orange-700">+{added} days</span>
                            <span className="block text-xs text-gray-500">{x.how}</span>
                          </>
                        ) : (
                          'Not extended'
                        )}
                      </td>
                    </tr>
                  );
                })}
                <tr className="border-t border-gray-100 align-top bg-orange-50">
                  <td className="p-3">
                    <span className="font-semibold text-gray-900">2026-27/32</span>
                    <span className="block text-xs text-gray-500">Rajbhasha Adhikari (this page)</span>
                  </td>
                  <td className="p-3 text-gray-700 whitespace-nowrap">{LAST}</td>
                  <td className="p-3 text-gray-700" colSpan={2}>
                    Still open. No extension as of {CHECKED}.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-gray-700 mt-3">
            <strong>Reading the table:</strong> five of the seven extensions were contract or fixed-term posts. Among regular
            posts like this one it is two extended, two not. Plan for {LAST}.
          </p>
          <p className="text-xs text-gray-500 mt-2">
            Printed dates from each advertisement PDF; final dates from the extension notices and the one corrigendum on the{' '}
            <a href={SBI_CAREERS} target="_blank" rel="noopener noreferrer" className="underline">
              SBI careers page
            </a>
            , read {formatDate(SBI_SCO_CHECKED_ON)}. Ads still open that day are left out.
          </p>
        </section>

        <section className="mt-10" aria-labelledby="howto-title">
          <h2 id="howto-title" className="text-2xl font-black text-gray-900">
            The SBI card and the IBPS table, with every date marked
          </h2>
          <p className="text-gray-600 mt-1">Screenshots taken {CHECKED}. If the live pages ever disagree with this page, they win.</p>

          <h3 className="text-lg font-black text-gray-900 mt-5">
            On sbi.bank.in: find {R.advtNo}, not the title
          </h3>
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
              <span data-shared="hint" className="sm:hidden">Swipe sideways or tap to open full size. </span>
              1: apply window · 2: advertisement number · 3: “Last date to apply 20-12-2026” · 4: Apply Online, which opens
              the IBPS form.
            </figcaption>
          </figure>

          <h3 className="text-lg font-black text-gray-900 mt-6">On ibpsreg.ibps.in: the only place the print date appears</h3>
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
              <span data-shared="hint" className="sm:hidden">Swipe sideways or tap to open full size. </span>
              1: the page names Rajbhasha Adhikari (JMGS-I) · 2: registration closes 20/12/2026 · 3: editing closes the
              same day · 4: printing until 04/01/2027 · 5: fee payment window.
            </figcaption>
          </figure>
        
          <h3 className="text-lg font-black text-gray-900 mt-6">Five signs a deadline you read elsewhere is out of date</h3>
          <ul className="mt-2 space-y-2 text-gray-700 list-disc pl-5">
            {STALE_SIGNS.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </section>

        <section className="mt-10" aria-labelledby="faq-title">
          <h2 id="faq-title" className="text-2xl font-black text-gray-900 mb-3">
            Rajbhasha Adhikari applicants also ask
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
          organisation="the State Bank of India"
          formHost="IBPS"
          sources={[
            { label: `SBI advertisement ${R.advtNo}, English (PDF)`, href: R.noticeUrl },
            { label: `SBI advertisement ${R.advtNo}, Hindi (PDF)`, href: HINDI_NOTICE },
            { label: 'SBI careers: current openings', href: R.sourcePage },
            { label: 'Official application page (IBPS-hosted), with its How to Apply, FAQ and Points to be Noted documents', href: R.applyUrl! },
          ]}
          updates={[
            ...R.changes,
            { date: '2026-12-03', text: 'Rewritten around what is particular to this notice: typing rule, scoring, certificate wording, print date.' },
            {
              date: '2026-12-03',
              text: 'Added decision guidance from the application page’s How to Apply, FAQ and Points to be Noted documents: completion stages, uploads, risk map, mismatch cases, records to keep.',
            },
          ]}
        />
      </div>
    </article>
  );
}
