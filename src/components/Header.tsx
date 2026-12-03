import Link from 'next/link';
import { REPORT_URL } from '@/lib/config';

const NAV = [
  { href: '/#closing-soon', label: 'Last dates' },
  { href: '/how-we-check-dates/', label: 'How we check' },
  { href: '/about/', label: 'About' },
];

export default function Header() {
  return (
    <header className="bg-white border-b border-gray-200">
      <div className="max-w-5xl mx-auto px-4 py-2.5 sm:py-3 flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
        <Link href="/" className="flex items-center gap-2.5 min-w-0">
          <span className="w-9 h-9 shrink-0 rounded-lg bg-gray-900 text-white flex items-center justify-center font-black text-sm" aria-hidden="true">
            RL
          </span>
          <span className="min-w-0">
            <span className="block font-black text-gray-900 leading-tight">Recruitment Last Date To Apply</span>
            <span className="block text-xs text-gray-500 leading-tight">
              Last dates for government jobs, checked against official notices
            </span>
          </span>
        </Link>
        <nav aria-label="Main" className="flex items-center -mx-2 sm:mx-0 text-[13px] sm:text-sm font-semibold">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} className="px-2 sm:px-2.5 py-2 rounded-md text-gray-700 hover:bg-gray-100 whitespace-nowrap">
              {n.label}
            </Link>
          ))}
          <a
            href={REPORT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="px-2 sm:px-2.5 py-2 rounded-md text-blue-700 hover:bg-blue-50 whitespace-nowrap"
          >
            <span className="sm:hidden">Report error</span>
            <span className="hidden sm:inline">Report a wrong date</span>
          </a>
        </nav>
      </div>
    </header>
  );
}
