import Link from 'next/link';
import { MAINTAINER, MAINTAINER_URL, CONTACT_EMAIL, REPORT_URL } from '@/lib/config';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-12">
      <div className="max-w-5xl mx-auto px-4 py-8 grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm">
        <div>
          <p className="font-black text-white">Recruitment Last Date To Apply</p>
          <p className="mt-2 leading-relaxed">
            An independent site, run by{' '}
            <Link href={MAINTAINER_URL} className="text-white underline underline-offset-2">
              {MAINTAINER}
            </Link>
            . It is not run by, or connected with, any government body, bank or
            recruitment board. Always apply on the official website linked from each listing.
          </p>
        </div>
        <ul className="space-y-2 sm:justify-self-end">
          <li>
            <Link href="/about/" className="hover:text-white underline-offset-2 hover:underline">
              About and how we check dates
            </Link>
          </li>
          <li>
            <a href={REPORT_URL} target="_blank" rel="noopener noreferrer" className="hover:text-white underline-offset-2 hover:underline">
              Report a wrong date or a missing recruitment
            </a>
          </li>
          <li>
            <a href={`mailto:${CONTACT_EMAIL}`} className="hover:text-white underline-offset-2 hover:underline">
              {CONTACT_EMAIL}
            </a>
          </li>
          <li>
            <Link href="/privacy-policy/" className="hover:text-white underline-offset-2 hover:underline">
              Privacy policy
            </Link>
          </li>
          <li>
            <Link href="/terms/" className="hover:text-white underline-offset-2 hover:underline">
              Terms of use
            </Link>
          </li>
        </ul>
      </div>
      <div className="border-t border-gray-800">
        <p className="max-w-5xl mx-auto px-4 py-4 text-xs text-gray-500">
          © {new Date().getFullYear()} Recruitment Last Date To Apply. Dates are for guidance; the official notice is always
          the final word.
        </p>
      </div>
    </footer>
  );
}
