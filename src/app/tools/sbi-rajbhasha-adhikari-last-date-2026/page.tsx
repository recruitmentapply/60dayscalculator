import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import LastDateCountdown from '@/components/tools/LastDateCountdown';
import KeyDatesTimeline from '@/components/tools/KeyDatesTimeline';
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
  { q: 'SBI Rajbhasha Adhikari print application last date', a: formatDate(R.printEnd!) },
  { q: 'Last date to edit application details', a: `${formatDate(R.editEnd!)} (same day)` },
  { q: 'SBI Rajbhasha Adhikari exam date', a: 'January 2027 (tentative)' },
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
    a: `No. The official application page gives ${formatDate(R.editEnd!)} as the last date for editing application details, the same day registration closes. A saved but unsubmitted form can be reopened with your registration number and password, and the notice allows this only three times. Check every field before you submit and pay.`,
  },
  {
    q: 'What is the SBI Rajbhasha Adhikari print application last date?',
    a: `${formatDate(R.printEnd!)}, as listed on the official application page (“Last date for printing your application”). The advertisement PDF itself does not mention it. Print your application form and e-receipt as soon as the payment goes through, rather than waiting for this date.`,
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
    inLanguage: 'en-IN',
    // Only features that exist on this page. Keep in sync with the page when features change.
    featureList: [
      'Live countdown to the last date in days, hours and minutes (IST)',
      'Automatic status: open, last day today, closed',
      'Every deadline with days remaining: apply, fee payment, editing, printing',
      '"Apply before the last date" planner that shows spare days left',
      'Google Calendar reminders: 3 days before, last day, or your chosen day',
      'Share the last date by link',
      'Highlighted screenshots of where the dates appear on the official pages',
      'Direct links to the official notification PDF and application form',
      'Works on mobile, no sign-up',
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
          and fee payment close together, and no closing time is given, so apply a few days early. Print your application by{' '}
          {formatDate(R.printEnd!)}.
        </p>
      </div>

      {/* 3 + 4. Tool and result */}
      <LastDateCountdown recruitmentId={ID} label={NAME} />

      {/* 4b. Every date and the days remaining */}
      <section id="key-dates" className="mt-10 max-w-3xl scroll-mt-6" aria-labelledby="dates-title">
        <h2 id="dates-title" className="text-2xl font-black text-gray-900">
          SBI Rajbhasha Adhikari important dates 2026
        </h2>
        <p className="text-gray-600 mt-1 mb-4">Every deadline in one place, with the days remaining for each, counted in IST.</p>
        <KeyDatesTimeline recruitmentId={ID} />
        <p className="text-xs text-gray-500 mt-3">
          Dates from the SBI advertisement and the official application page, both checked on {CHECKED}.
        </p>
      </section>

      <div className="max-w-3xl">
        {/* 5a. Who should use this countdown */}
        <section className="mt-10" aria-labelledby="who-title">
          <h2 id="who-title" className="text-2xl font-black text-gray-900">
            Who should use this SBI Rajbhasha Adhikari countdown?
          </h2>
          <p className="text-gray-600 mt-1">
            Anyone applying under advertisement {R.advtNo} who needs to finish on time. Find your situation below.
          </p>
          <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              {
                who: 'You registered but have not paid the fee',
                why: `SBI counts your registration only after the fee is paid. Pay before ${formatDate(R.feeEnd!)}.`,
                href: '#ldc-title',
                cta: 'See the days left',
              },
              {
                who: 'You saved the form but have not submitted it',
                why: `A saved form can be reopened only three times, and editing closes on ${formatDate(R.editEnd!)}.`,
                href: '#plan-title',
                cta: 'Pick the day you will finish',
              },
              {
                who: 'You plan to apply in the coming days',
                why: 'Choose your day, check it leaves spare time before the last date, and add a reminder.',
                href: '#plan-title',
                cta: 'Plan your application day',
              },
              {
                who: 'You have already applied and paid',
                why: `Print your application form and e-receipt. The last date for printing is ${formatDate(R.printEnd!)}.`,
                href: '#key-dates',
                cta: 'See every deadline',
              },
              {
                who: 'You are applying to more than one recruitment',
                why: 'Other government job last dates are on one list, nearest deadline first.',
                href: '/',
                cta: 'All last dates',
              },
            ].map((c) => (
              <li key={c.who} className="rounded-2xl border border-gray-200 bg-white p-4 flex flex-col">
                <p className="font-bold text-gray-900">{c.who}</p>
                <p className="text-sm text-gray-600 mt-1 flex-1">{c.why}</p>
                <a href={c.href} className="mt-3 text-sm font-semibold text-blue-700 underline">
                  {c.cta}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-4 rounded-2xl border border-gray-200 bg-gray-50 p-4 text-sm text-gray-700">
            <p className="font-bold text-gray-900">This countdown will not help if</p>
            <ul className="mt-1 list-disc pl-5 space-y-1">
              <li>
                you want to know whether you are eligible. Read the eligibility rules in the{' '}
                <a href={R.noticeUrl} target="_blank" rel="noopener noreferrer" className="text-blue-700 underline">
                  official advertisement
                </a>{' '}
                first.
              </li>
              <li>
                {LAST} has already passed. See{' '}
                <a href="#missed" className="text-blue-700 underline">
                  what to do if you missed the last date
                </a>
                .
              </li>
            </ul>
          </div>
        </section>

        {/* 5. How the countdown is calculated */}
        <section className="mt-10">
          <h2 className="text-2xl font-black text-gray-900 mb-3">How the SBI Rajbhasha Adhikari days-left countdown is calculated</h2>
          <ul className="list-disc pl-5 space-y-2 text-gray-700">
            <li>It counts to the end of {LAST} in Indian Standard Time (11:59 PM IST), because neither the notice nor the application page gives a time.</li>
            <li>Fee payment is part of the deadline: the notice says registration is complete only once the fee is paid.</li>
            <li>It runs in your browser and updates every 30 seconds, so the days left stay right between our checks.</li>
            <li>If SBI publishes an extension, the date here is changed with a link to the corrigendum, and the countdown and reminders follow it.</li>
          </ul>
        </section>

        {/* 5b. How to check the last date yourself */}
        <section className="mt-10" aria-labelledby="howto-title">
          <h2 id="howto-title" className="text-2xl font-black text-gray-900">
            How to check the SBI Rajbhasha Adhikari last date yourself
          </h2>
          <p className="text-gray-600 mt-1">
            Two official pages show the dates. Here is exactly where to look on each, as they appeared on {CHECKED}.
          </p>

          <div className="mt-5">
            <h3 className="text-lg font-black text-gray-900">
              Step 1: Find the advertisement on the SBI careers page
            </h3>
            <p className="text-gray-700 mt-1">
              Open{' '}
              <a href={R.sourcePage} target="_blank" rel="noopener noreferrer" className="text-blue-700 underline">
                sbi.bank.in/web/careers/current-openings
              </a>{' '}
              and find the card with advertisement number <strong>{R.advtNo}</strong>.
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
                <span className="sm:hidden">Swipe sideways to see the whole screenshot, or tap it to open full size. </span>
                Highlighted fields on the SBI careers page, {CHECKED}.
              </figcaption>
            </figure>
            <ol className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
              {[
                ['1', 'Card title', 'Apply online from 30.11.2026 to 20.12.2026'],
                ['2', 'Advertisement number', `${R.advtNo}. Match this, not just the title`],
                ['3', 'Last date to apply', '20-12-2026, shown in the blue box'],
                ['4', 'Apply online link', 'Opens the official application page (Step 2)'],
              ].map(([n, t, d]) => (
                <li key={n} className="flex gap-3 rounded-xl border border-gray-200 bg-white p-3">
                  <span className="w-7 h-7 shrink-0 rounded-full bg-orange-600 text-white font-black flex items-center justify-center">
                    {n}
                  </span>
                  <span>
                    <span className="block font-bold text-gray-900">{t}</span>
                    <span className="text-gray-600">{d}</span>
                  </span>
                </li>
              ))}
            </ol>
            <p className="mt-3 rounded-xl border border-amber-200 bg-amber-50 p-3 text-sm text-amber-900">
              <strong>Watch out:</strong> the careers page lists more than one “Recruitment of Specialist Cadre Officer on
              Regular Basis” card, and they have different last dates. One just below this card closes on 10-12-2026. Always
              match the advertisement number {R.advtNo}; the card title does not say Rajbhasha Adhikari.
            </p>
          </div>

          <div className="mt-8">
            <h3 className="text-lg font-black text-gray-900">Step 2: Read the dates table on the application page</h3>
            <p className="text-gray-700 mt-1">
              The Apply Online link opens{' '}
              <a href={R.applyUrl} target="_blank" rel="noopener noreferrer" className="text-blue-700 underline">
                ibpsreg.ibps.in/sbirajmoct26
              </a>
              , the official form hosted by IBPS for SBI. Its “Important Events” table has every deadline.
            </p>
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
                <span className="sm:hidden">Swipe sideways to see the whole screenshot, or tap it to open full size. </span>
                Highlighted rows on the official application page, {CHECKED}.
              </figcaption>
            </figure>
            <ol className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
              {[
                ['1', 'Page title', 'Names Rajbhasha Adhikari (JMGS-I) and the advertisement number'],
                ['2', 'Closure of registration', `${formatDate(R.end)}, the last date to apply`],
                ['3', 'Closure for editing', `${formatDate(R.editEnd!)}, no changes after this`],
                ['4', 'Last date for printing', `${formatDate(R.printEnd!)}, but print right after paying`],
                ['5', 'Online fee payment', `${START} to ${formatDate(R.feeEnd!)}`],
              ].map(([n, t, d]) => (
                <li key={n} className="flex gap-3 rounded-xl border border-gray-200 bg-white p-3">
                  <span className="w-7 h-7 shrink-0 rounded-full bg-orange-600 text-white font-black flex items-center justify-center">
                    {n}
                  </span>
                  <span>
                    <span className="block font-bold text-gray-900">{t}</span>
                    <span className="text-gray-600">{d}</span>
                  </span>
                </li>
              ))}
            </ol>
            <p className="mt-3 text-sm text-gray-600">
              The site may look slightly different when you visit. If its dates ever differ from this page, the official page is
              correct. Please{' '}
              <a href={`mailto:${CONTACT_EMAIL}`} className="text-blue-700 underline">
                tell us
              </a>
              .
            </p>
          </div>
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
          <h2 id="missed" className="text-2xl font-black text-gray-900 mb-3 scroll-mt-6">
            What if I miss the SBI Rajbhasha Adhikari last date?
          </h2>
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
            . Dates come from the official SBI advertisement {R.advtNo}, dated {formatDate(R.noticeDate!)}, the SBI careers
            page and the official application page it links to, last checked on {CHECKED}. Screenshots on this page were taken
            on {CHECKED}.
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
            <li>
              <a href={R.applyUrl} target="_blank" rel="noopener noreferrer" className="text-blue-700 underline">
                Official application page (IBPS-hosted, linked from SBI careers)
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
