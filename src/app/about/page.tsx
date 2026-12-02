import type { Metadata } from 'next';
import Link from 'next/link';
import { siteConfig, MAINTAINER, MAINTAINER_URL, CONTACT_EMAIL, REPORT_URL } from '@/lib/config';
import { RECRUITMENTS, SITE_CHECKED_AT, formatDate } from '@/lib/recruitments';

export const metadata: Metadata = {
  title: 'About: who runs this site and how dates are checked',
  description:
    'Recruitment Last Date To Apply is an independent site that lists last dates for Indian government recruitments, checked against official notices.',
  alternates: { canonical: `${siteConfig.url}/about/` },
};

export default function AboutPage() {
  const orgs = [...new Set(RECRUITMENTS.map((r) => r.organisation))];

  return (
    <div className="max-w-3xl mx-auto px-4 py-8 text-gray-700 leading-relaxed">
      <h1 className="text-3xl font-black text-gray-900">About this site</h1>
      <p className="mt-4">
        Recruitment Last Date To Apply shows, on one page, which government recruitments are closing soon in India, the
        last date to apply, how many days are left, and the official notice for each. It is for job aspirants who need to
        check a deadline quickly and trust the answer.
      </p>

      <h2 className="text-xl font-black text-gray-900 mt-8">Who runs it</h2>
      <p className="mt-2">
        The site is run and its dates are checked by{' '}
        <Link href={MAINTAINER_URL} className="text-blue-700 underline">
          {MAINTAINER}
        </Link>{' '}
        (B.Tech). It is an independent site. It is not run by, or
        connected with, any government body, bank or recruitment board, and it does not charge or collect anything from
        visitors.
      </p>

      <h2 className="text-xl font-black text-gray-900 mt-8">What we cover</h2>
      <p className="mt-2">
        We list a recruitment only after checking its official notice ourselves, so the list is deliberately small and
        grows as we verify more. Organisations listed right now: {orgs.join(', ')}.
      </p>

      <h2 id="how-we-check" className="text-xl font-black text-gray-900 mt-8">
        How we check dates
      </h2>
      <ul className="mt-2 list-disc pl-5 space-y-2">
        <li>
          Dates come only from the recruiting organisation’s own notice, corrigendum, careers page, or the official
          application form linked from it. Other websites only tell us where to look.
        </li>
        <li>
          Each listing records the advertisement number, the notice link, the page where it was checked and the date of
          that check.
        </li>
        <li>When a notice does not state something, such as a closing time or print deadline, we say so instead of guessing.</li>
        <li>Statuses such as “Closes today” are calculated from the dates in Indian Standard Time, in your browser.</li>
        <li>A changed date is shown only with the official corrigendum, and each change is recorded in the listing.</li>
      </ul>
      <p className="mt-3 text-sm text-gray-500">Sources last checked: {formatDate(SITE_CHECKED_AT)}.</p>

      <h2 className="text-xl font-black text-gray-900 mt-8">Corrections and contact</h2>
      <p className="mt-2">
        If a date here does not match the official notice, or a recruitment is missing, email{' '}
        <a href={`mailto:${CONTACT_EMAIL}`} className="text-blue-700 underline">
          {CONTACT_EMAIL}
        </a>{' '}
        or{' '}
        <a href={REPORT_URL} target="_blank" rel="noopener noreferrer" className="text-blue-700 underline">
          report it on GitHub
        </a>{' '}
        with a link to the notice. Reports are public. We check each one against the notice and record the fix in the
        listing’s history.
      </p>

      <h2 className="text-xl font-black text-gray-900 mt-8">What this site is not</h2>
      <p className="mt-2">
        It is not an application portal and does not give exam coaching, eligibility rulings or job guarantees. The
        official notice is always the final word. Read it fully before you apply.
      </p>

      <p className="mt-8">
        <Link href="/" className="text-blue-700 underline font-semibold">
          See the last dates
        </Link>
      </p>
    </div>
  );
}
