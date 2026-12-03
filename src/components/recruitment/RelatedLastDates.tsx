import Link from 'next/link';
import { RECRUITMENTS, SITE_CHECKED_AT, formatDate, formatTime } from '@/lib/recruitments';

/** Site navigation: other listings still open on the day of our last check. Same on every page by design. */
export default function RelatedLastDates({ excludeId }: { excludeId: string }) {
  const checkedDay = SITE_CHECKED_AT.slice(0, 10);
  const others = RECRUITMENTS.filter((x) => x.id !== excludeId && x.end >= checkedDay).sort((a, b) => a.end.localeCompare(b.end));
  return (
    <nav data-shared="nav" aria-labelledby="related-title" className="mt-10">
      <h2 id="related-title" className="text-xl font-black text-gray-900 mb-3">
        Other last dates closing soon
      </h2>
      <ul className="space-y-2">
        {others.map((o) => (
          <li key={o.id} className="rounded-xl border border-gray-200 bg-white p-3 text-gray-700">
            <a
              href={o.pageUrl ?? o.noticeUrl}
              className="text-blue-700 underline font-semibold"
              {...(o.pageUrl ? {} : { target: '_blank', rel: 'noopener noreferrer' })}
            >
              {o.orgShort} {o.post}
              {o.pageUrl ? '' : ' (notice ↗)'}
            </a>
            <span className="block text-sm">
              Last date {formatDate(o.end)}
              {o.endTime ? `, ${formatTime(o.endTime)} IST` : ''}
            </span>
          </li>
        ))}
        <li className="p-3">
          <Link href="/" className="text-blue-700 underline font-semibold">
            All government job last dates, nearest first
          </Link>
        </li>
      </ul>
    </nav>
  );
}
