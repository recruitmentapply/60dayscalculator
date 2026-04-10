import Link from 'next/link';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  basePath: string;
}

export default function Pagination({ currentPage, totalPages, basePath }: PaginationProps) {
  if (totalPages <= 1) return null;

  const pages: (number | string)[] = [];
  
  if (totalPages <= 7) {
    for (let i = 1; i <= totalPages; i++) pages.push(i);
  } else {
    pages.push(1);
    if (currentPage > 3) pages.push('...');
    for (let i = Math.max(2, currentPage - 1); i <= Math.min(totalPages - 1, currentPage + 1); i++) {
      pages.push(i);
    }
    if (currentPage < totalPages - 2) pages.push('...');
    pages.push(totalPages);
  }

  const getHref = (page: number) => page === 1 ? basePath : `${basePath}?page=${page}`;

  return (
    <nav aria-label="Pagination" className="flex justify-center items-center gap-1 mt-10">
      {currentPage > 1 && (
        <Link
          href={getHref(currentPage - 1)}
          className="px-3 py-2 text-sm font-medium text-gray-600 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 hover:border-gray-300 transition-all"
        >
          Previous
        </Link>
      )}
      {pages.map((page, i) =>
        typeof page === 'string' ? (
          <span key={`ellipsis-${i}`} className="px-2 py-2 text-gray-400">...</span>
        ) : (
          <Link
            key={page}
            href={getHref(page)}
            className={`px-3.5 py-2 text-sm font-medium rounded-lg transition-all ${
              page === currentPage
                ? 'bg-blue-600 text-white shadow-sm'
                : 'text-gray-600 bg-white border border-gray-200 hover:bg-gray-50 hover:border-gray-300'
            }`}
          >
            {page}
          </Link>
        )
      )}
      {currentPage < totalPages && (
        <Link
          href={getHref(currentPage + 1)}
          className="px-3 py-2 text-sm font-medium text-gray-600 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 hover:border-gray-300 transition-all"
        >
          Next
        </Link>
      )}
    </nav>
  );
}
