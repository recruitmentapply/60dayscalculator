import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// Basic Authentication for Admin API routes.
// In Next.js 16 the `middleware` file convention is deprecated and renamed to
// `proxy` — see node_modules/next/dist/docs/01-app/03-api-reference/03-file-conventions/proxy.md
//
// Set credentials in .env.local:
//   ADMIN_USERNAME=admin
//   ADMIN_PASSWORD=your_secure_password

const ADMIN_USER = process.env.ADMIN_USERNAME || 'admin';
const ADMIN_PASS = process.env.ADMIN_PASSWORD || 'admin123';

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Only protect /api/articles routes (the write operations)
  if (!pathname.startsWith('/api/articles')) {
    return NextResponse.next();
  }

  const authHeader = request.headers.get('authorization');

  if (authHeader) {
    const [scheme, encoded] = authHeader.split(' ');
    if (scheme === 'Basic' && encoded) {
      try {
        const decoded = atob(encoded);
        const [user, pass] = decoded.split(':');
        if (user === ADMIN_USER && pass === ADMIN_PASS) {
          return NextResponse.next();
        }
      } catch {
        // Invalid encoding
      }
    }
  }

  return new NextResponse('Authentication required', {
    status: 401,
    headers: {
      'WWW-Authenticate': 'Basic realm="60daysCalculator Admin API"',
    },
  });
}

export const config = {
  matcher: ['/api/articles/:path*'],
};
