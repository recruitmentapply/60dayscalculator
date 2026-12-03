import Link from 'next/link';
import { BreadcrumbItem } from '@/lib/types';
import { generateBreadcrumbSchema } from '@/lib/seo';

interface BreadcrumbProps {
  items: BreadcrumbItem[];
}

export default function Breadcrumb({ items }: BreadcrumbProps) {
  const schema = generateBreadcrumbSchema(items);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <nav data-shared="nav" aria-label="Breadcrumb" className="py-3">
        <ol className="flex items-center gap-1.5 text-xs text-gray-500 flex-wrap">
          {items.map((item, index) => (
            <li key={item.url} className="flex items-center gap-1.5">
              {index > 0 && (
                <svg className="w-3 h-3 text-gray-300" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                </svg>
              )}
              {index === items.length - 1 ? (
                <span className="text-gray-700 font-medium truncate max-w-[200px]">{item.name}</span>
              ) : (
                <Link href={item.url} className="hover:text-blue-600 transition-colors">
                  {item.name}
                </Link>
              )}
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}
