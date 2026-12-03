import Link from 'next/link';
import { MAINTAINER, MAINTAINER_URL, CONTACT_EMAIL, REPORT_URL } from '@/lib/config';
import { formatDate } from '@/lib/recruitments';

/**
 * Sources, update log and corrections line at the foot of a recruitment page.
 * Site chrome: the frame is the same everywhere, the sources and log entries are the page's own.
 */
export default function PageTrail({
  sources,
  updates,
  organisation,
  formHost,
}: {
  sources: { label: string; href: string }[];
  updates: { date: string; text: string }[];
  organisation: string;
  /** Who hosts the official application form, when it is not the organisation itself (e.g. IBPS). */
  formHost?: string;
}) {
  return (
    <footer data-shared="trail" className="mt-10 rounded-2xl border border-gray-200 bg-gray-50 p-5 text-sm text-gray-700">
      <p>
        Checked by{' '}
        <Link href={MAINTAINER_URL} className="text-blue-700 underline">
          {MAINTAINER}
        </Link>
        . <Link href="/how-we-check-dates/" className="text-blue-700 underline">How we check dates</Link>.
      </p>
      <p className="font-bold text-gray-900 mt-4 mb-1">Sources</p>
      <ul className="list-disc pl-5 space-y-1">
        {sources.map((s) => (
          <li key={s.href}>
            <a href={s.href} target="_blank" rel="noopener noreferrer" className="text-blue-700 underline">
              {s.label}
            </a>
          </li>
        ))}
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
        Wrong date? Email{' '}
        <a href={`mailto:${CONTACT_EMAIL}`} className="text-blue-700 underline">
          {CONTACT_EMAIL}
        </a>{' '}
        or{' '}
        <a href={REPORT_URL} target="_blank" rel="noopener noreferrer" className="text-blue-700 underline">
          report it on GitHub
        </a>{' '}
        with the official link.
      </p>
      <p className="text-xs text-gray-500 mt-3">
        Independent site, not connected with {organisation}
        {formHost ? ` or ${formHost}` : ''}. The official notice is the final word.
      </p>
    </footer>
  );
}
