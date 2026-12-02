import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import LastDateCountdown from '@/components/tools/LastDateCountdown';
import { siteConfig, MAINTAINER, MAINTAINER_URL, CONTACT_EMAIL, REPORT_URL } from '@/lib/config';
import { RECRUITMENTS, formatDate } from '@/lib/recruitments';

const ID = 'sbi-rajbhasha-adhikari-2026';
const R = RECRUITMENTS.find((x) => x.id === ID)!;
const PATH = R.pageUrl!;
const NAME = 'SBI Rajbhasha Adhikari';
const TITLE = 'SBI Rajbhasha Adhikari Last Date 2026: Days Left to Apply';
const LAST = formatDate(R.end);
const START = formatDate(R.start);
const CHECKED = formatDate(R.checkedOn);
const DESCRIPTION = `SBI Rajbhasha Adhikari 2026 last date is ${LAST}. Live days-left countdown, fee payment deadline, extension status, reminders and what to do if you miss it.`;

export const metadata: Metadata = {
  title: { absolute: `${TITLE} | ${siteConfig.name}` },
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

const QUICK = [
  { q: 'SBI Rajbhasha Adhikari apply last date', a: LAST },
  { q: 'SBI Rajbhasha Adhikari fee payment last date', a: `${formatDate(R.feeEnd!)} (same day)` },
  { q: 'SBI Rajbhasha Adhikari form start date', a: START },
  { q: 'SBI Rajbhasha Adhikari closing time', a: 'Not given in the notice' },
  { q: 'SBI Rajbhasha Adhikari last date extended or not', a: `Not extended as of ${CHECKED}` },
  { q: 'SBI Rajbhasha Adhikari print application last date', a: 'No separate deadline in the notice' },
  { q: 'SBI Rajbhasha Adhikari exam date', a: 'January 2027 (tentative)' },
  { q: 'Application window', a: '21 days' },
];

const FAQS = [
  {
    q: 'What is the SBI Rajbhasha Adhikari last date to apply in 2026?',
    a: `${LAST}. The SBI Rajbhasha Adhikari form start date was ${START}, and online registration and fee payment both run until ${LAST} under advertisement ${R.advtNo}.`,
  },
  {
    q: 'What is the SBI Rajbhasha Adhikari fee payment last date?',
    a: `${formatDate(R.feeEnd!)}, the same day as the application. The notice gives one window for registration and fee payment, and says registration is complete only once the fee is paid. Paying is part of applying, not a later step.`,
  },
  {
    q: 'What is the SBI Rajbhasha Adhikari closing time on 20 December?',
    a: 'The notice does not give a closing time. This page counts to 11:59 PM IST on 20 December, but do not plan on the last evening. Apply a few days early so a failed payment or a slow site does not cost you the post.',
  },
  {
    q: 'Will the SBI Rajbhasha Adhikari last date be extended?',
    a: `No extension has been announced as of ${CHECKED}; the SBI careers page lists no corrigendum for this advertisement. Nobody can know in advance whether one will come, so plan for ${LAST}. If SBI publishes an extension, this page and its countdown switch to the new date.`,
  },
  {
    q: 'Can I edit the SBI Rajbhasha Adhikari form after the last date?',
    a: 'No. A saved but unsubmitted form can be reopened with your registration number and password, and the notice allows this only three times. Check every field before you submit and pay.',
  },
  {
    q: 'What is the SBI Rajbhasha Adhikari print application last date?',
    a: 'The notice gives no separate print deadline. Some websites show 4 January 2027, but that date is not in the official notice. Print your application form and e-receipt as soon as the payment goes through.',
  },
  {
    q: 'Do I need an SBI branch to pay the Rajbhasha Adhikari fee?',
    a: 'No. The application and fee payment are both online, through the link on the SBI careers page. You do not need to visit a branch.',
  },
  {
    q: 'What is the SBI Rajbhasha Adhikari exam date after the last date?',
    a: 'The notice says the online written test is tentatively in January 2027, with no exact date yet. SBI uploads the call letters on its careers page.',
  },
  {
    q: 'Where is the SBI Rajbhasha Adhikari apply link and notification PDF?',
    a: `Both are on the SBI careers page under “Recruitment of Specialist Cadre Officer on Regular Basis” (${R.advtNo}). That entry does not use the words Rajbhasha Adhikari in its title, so look for the advertisement number. The apply-online link opens the official IBPS-hosted registration form.`,
  },
];

const DATES = [
  { label: 'Advertisement published', when: formatDate(R.noticeDate!) },
  { label: 'Online registration and fee payment', when: `${START} to ${LAST}` },
  { label: 'Print application form and e-receipt', when: 'No separate deadline in the notice. Print right after paying.' },
  { label: 'Call letter for the online test', when: 'Will be uploaded on the SBI careers page. No date given.' },
  { label: 'Online written test', when: 'Tentatively January 2027, as per the notice.' },
];

export default function SbiRajbhashaAdhikariLastDatePage() {
  const others = RECRUITMENTS.filter((x) => x.id !== ID).sort((a, b) => a.end.localeCompare(b.end));
  const updates = [...R.changes, { date: R.checkedOn, text: 'Page published on this site.' }];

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
    <div className="max-w-5xl mx-auto px-4 py-5">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(toolSchema).replace(/</g, '\\u003c') }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema).replace(/</g, '\\u003c') }} />
      <Breadcrumb
        items={[
          { name: 'Last dates', url: '/' },
          { name: `${NAME} last date 2026`, url: PATH },
        ]}
      />

      {/* 1. Header */}
      <header className="mb-4">
        <p className="text-xs font-bold uppercase tracking-wide text-orange-700">Free tool · last checked {CHECKED}</p>
        <h1 className="text-[22px] sm:text-3xl font-black text-gray-900 leading-tight mt-1">{TITLE}</h1>
        <p className="text-gray-700 mt-1" lang="hi">
          SBI {R.hindiName} अंतिम तिथि 2026
        </p>
        <p className="text-sm text-gray-600 mt-2">
          Advt. {R.advtNo} · {R.vacancies} posts, JMGS-I ·{' '}
          <a href={R.noticeUrl} target="_blank" rel="noopener noreferrer" className="text-blue-700 underline">
            official notice
          </a>{' '}
          ·{' '}
          <a href={R.sourcePage} target="_blank" rel="noopener noreferrer" className="text-blue-700 underline">
            SBI careers page
          </a>
        </p>
        <p className="text-sm text-gray-600 mt-1">
          Checked by{' '}
          <Link href={MAINTAINER_URL} className="font-semibold text-blue-700 underline">
            {MAINTAINER}
          </Link>
        </p>
      </header>

      {/* 2. Answer line */}
      <div className="rounded-2xl bg-gray-900 text-white p-4 sm:p-5 mb-5">
        <p className="text-base sm:text-lg leading-relaxed">
          SBI Rajbhasha Adhikari last date 2026: <strong className="text-orange-300">{LAST}</strong>. Online registration
          and fee payment close together, and the notice gives no closing time, so apply a few days early.
        </p>
      </div>

      {/* 3 + 4. Tool and result */}
      <LastDateCountdown recruitmentId={ID} label={NAME} />

      <div className="max-w-3xl">
        {/* 5. How it works */}
        <section className="mt-10">
          <h2 className="text-2xl font-black text-gray-900 mb-3">How the countdown works</h2>
          <ul className="list-disc pl-5 space-y-2 text-gray-700">
            <li>It counts to the end of {LAST} in Indian Standard Time (11:59 PM IST), because the notice gives the date but no time.</li>
            <li>Fee payment is part of the deadline: the notice says registration is complete only once the fee is paid.</li>
            <li>It runs in your browser and updates every 30 seconds, so the days left stay right between our checks.</li>
            <li>If SBI publishes an extension, the date here is changed with a link to the corrigendum, and the countdown and reminders follow it.</li>
          </ul>
        </section>

        {/* 6. Quick answers */}
        <section className="mt-10">
          <h2 className="text-2xl font-black text-gray-900 mb-3">SBI Rajbhasha Adhikari last date: quick answers</h2>
          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {QUICK.map((x) => (
              <div key={x.q} className="rounded-xl border border-gray-200 bg-white p-4">
                <dt className="text-sm text-gray-500">{x.q}</dt>
                <dd className="text-base font-bold text-gray-900 mt-0.5">{x.a}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* 7. Missed it or stuck */}
        <section className="mt-10">
          <h2 className="text-2xl font-black text-gray-900 mb-3">What if I miss the SBI Rajbhasha Adhikari last date?</h2>
          <ul className="space-y-3 text-gray-700">
            <li className="rounded-xl border border-gray-200 bg-white p-4">
              <span className="font-bold text-gray-900">Registered but didn’t pay:</span> your registration is not complete.
              Log back in with your registration number and password and pay before {LAST}.
            </li>
            <li className="rounded-xl border border-gray-200 bg-white p-4">
              <span className="font-bold text-gray-900">Saved but didn’t submit:</span> you can reopen the saved form with the
              same login, up to three times, until {LAST}.
            </li>
            <li className="rounded-xl border border-gray-200 bg-white p-4">
              <span className="font-bold text-gray-900">Missed {LAST} completely:</span> there is no late or offline route.
              The only way back in is an extension notice on the{' '}
              <a href={R.sourcePage} target="_blank" rel="noopener noreferrer" className="text-blue-700 underline">
                SBI careers page
              </a>
              . If one appears, this page switches to the new date.
            </li>
            <li className="rounded-xl border border-gray-200 bg-white p-4">
              <span className="font-bold text-gray-900">Made a mistake:</span> check every field before you submit and pay,
              because edits are limited.
            </li>
          </ul>
        </section>

        {/* 8. Dates table */}
        <section className="mt-10">
          <h2 className="text-2xl font-black text-gray-900 mb-3">SBI Rajbhasha Adhikari important dates 2026</h2>
          <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 text-left">
                <tr>
                  <th className="px-4 py-3 font-semibold text-gray-900">Event</th>
                  <th className="px-4 py-3 font-semibold text-gray-900">Date</th>
                </tr>
              </thead>
              <tbody className="text-gray-700">
                {DATES.map((d) => (
                  <tr key={d.label} className="border-t border-gray-100 align-top">
                    <td className="px-4 py-3 font-semibold">{d.label}</td>
                    <td className="px-4 py-3">{d.when}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-gray-500 mt-2">
            Some websites list a print deadline of 4 January 2027. The official notice does not give one, so we don’t show it
            as a deadline.
          </p>
        </section>

        {/* 9. FAQ */}
        <section className="mt-10">
          <h2 className="text-2xl font-black text-gray-900 mb-3">Frequently asked questions</h2>
          <div className="space-y-2">
            {FAQS.map((f) => (
              <details key={f.q} className="rounded-xl border border-gray-200 bg-white px-4">
                <summary className="cursor-pointer py-3 font-semibold text-gray-900 min-h-[44px]">{f.q}</summary>
                <p className="pb-4 text-gray-600">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* 10. Related */}
        <section className="mt-10">
          <h2 className="text-2xl font-black text-gray-900 mb-3">Other last dates closing soon</h2>
          <ul className="space-y-2">
            {others.map((o) => (
              <li key={o.id} className="text-gray-700">
                <a href={o.pageUrl ?? o.noticeUrl} className="text-blue-700 underline font-semibold" {...(o.pageUrl ? {} : { target: '_blank', rel: 'noopener noreferrer' })}>
                  {o.orgShort} {o.post}
                </a>{' '}
                · last date {formatDate(o.end)}
              </li>
            ))}
            <li>
              <Link href="/" className="text-blue-700 underline font-semibold">
                All government job last dates
              </Link>
            </li>
          </ul>
        </section>

        {/* 11. Trust footer */}
        <footer className="mt-10 rounded-2xl border border-gray-200 bg-gray-50 p-5 text-sm text-gray-700">
          <p>
            Compiled and checked by{' '}
            <Link href={MAINTAINER_URL} className="text-blue-700 underline">
              {MAINTAINER}
            </Link>
            . Dates come from the official SBI advertisement {R.advtNo}, dated {formatDate(R.noticeDate!)}, and the SBI careers
            page, last checked on {CHECKED}.
          </p>
          <p className="font-bold text-gray-900 mt-4 mb-1">Sources</p>
          <ul className="list-disc pl-5 space-y-1">
            <li>
              <a href={R.noticeUrl} target="_blank" rel="noopener noreferrer" className="text-blue-700 underline">
                SBI detailed advertisement {R.advtNo} (PDF)
              </a>
            </li>
            <li>
              <a href={R.sourcePage} target="_blank" rel="noopener noreferrer" className="text-blue-700 underline">
                SBI careers: current openings
              </a>
            </li>
          </ul>
          <p className="font-bold text-gray-900 mt-4 mb-1">Update log</p>
          <ul className="space-y-1">
            {updates.map((u) => (
              <li key={u.text}>
                <span className="font-semibold">{formatDate(u.date)}:</span> {u.text}
              </li>
            ))}
          </ul>
          <p className="mt-4">
            Spotted a wrong date? Email{' '}
            <a href={`mailto:${CONTACT_EMAIL}`} className="text-blue-700 underline">
              {CONTACT_EMAIL}
            </a>{' '}
            or{' '}
            <a href={REPORT_URL} target="_blank" rel="noopener noreferrer" className="text-blue-700 underline">
              report it on GitHub
            </a>{' '}
            with a link to the official notice.
          </p>
          <p className="text-xs text-gray-500 mt-3">
            Independent tool, not run by or connected with the State Bank of India or IBPS. The official notice and any
            corrigendum on the SBI careers page are the final word.
          </p>
        </footer>
      </div>
    </div>
  );
}
