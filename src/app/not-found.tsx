import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-20 text-center">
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
