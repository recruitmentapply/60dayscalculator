import Link from 'next/link';

// Pages that moved. GitHub Pages serves this 404 page for any unknown path, so a tiny script
// sends visitors from an old address to the new one. Add an entry whenever a page URL changes.
const MOVED: Record<string, string> = {
  '/tools/sbi-rajbhasha-adhikari-last-date-2026/': '/sbi-rajbhasha-adhikari-last-date-2026/',
  '/search/': '/',
};
const REDIRECT_SCRIPT = `(function(){var m=${JSON.stringify(MOVED)};var p=location.pathname;if(p.slice(-1)!=='/')p+='/';if(m[p])location.replace(m[p]+location.search+location.hash);})();`;

export default function NotFound() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-20 text-center">
      <script dangerouslySetInnerHTML={{ __html: REDIRECT_SCRIPT }} />
      <div className="w-24 h-24 bg-gradient-to-br from-blue-100 to-purple-100 rounded-3xl flex items-center justify-center mx-auto mb-6">
        <span className="text-5xl font-black text-blue-300">404</span>
      </div>
      <h1 className="text-3xl font-black text-gray-900 mb-4">Page Not Found</h1>
      <p className="text-gray-500 mb-8 leading-relaxed">
        This page doesn’t exist or has been moved. The current last dates are on the homepage.
      </p>
      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <Link
          href="/"
          className="px-6 py-3 bg-blue-600 text-white rounded-xl font-semibold text-sm hover:bg-blue-700 transition-colors"
        >
          See the last dates
        </Link>
      </div>
    </div>
  );
}
