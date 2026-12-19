import { NextRequest, NextResponse } from 'next/server';

export const config = {
  matcher: ['/', '/prep', '/prep.html', '/ventures/review', '/ventures/review/:path*', '/api/ventures/review/:path*'],
};

function basicAuthPassword(req: NextRequest): string | null {
  const auth = req.headers.get('authorization') || '';
  if (!auth.startsWith('Basic ')) return null;
  try {
    return atob(auth.slice(6)).split(':').slice(1).join(':');
  } catch {
    return null;
  }
}

function safeEqual(a: string, b: string): boolean {
  let diff = a.length ^ b.length;
  for (let i = 0; i < Math.max(a.length, b.length); i++) {
    diff |= (a.charCodeAt(i) || 0) ^ (b.charCodeAt(i) || 0);
  }
  return diff === 0;
}

function challenge(realm: string) {
  return new NextResponse('Authentication required', {
    status: 401,
    headers: { 'WWW-Authenticate': `Basic realm="${realm}"`, 'Cache-Control': 'no-store' },
  });
}

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // ventures.deandev10.info serves the Dev10 Ventures page at its root.
  if (pathname === '/') {
    const host = (req.headers.get('host') || '').toLowerCase();
    if (host.startsWith('ventures.')) {
      const url = req.nextUrl.clone();
      url.pathname = '/ventures';
      return NextResponse.rewrite(url);
    }
    return NextResponse.next();
  }

  // Private review area for venture applications. Any username works; the
  // password comes from VENTURES_REVIEW_PASS, and there is deliberately no
  // default, so the area stays closed until it's set.
  if (pathname.startsWith('/ventures/review') || pathname.startsWith('/api/ventures/review')) {
    const expected = process.env.VENTURES_REVIEW_PASS;
    if (!expected) {
      return new NextResponse('Review area not configured: set VENTURES_REVIEW_PASS.', {
        status: 503,
        headers: { 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex, nofollow' },
      });
    }
    const pass = basicAuthPassword(req);
    if (pass === null || !safeEqual(pass, expected)) return challenge('ventures-review');
    const res = NextResponse.next();
    res.headers.set('X-Robots-Tag', 'noindex, nofollow');
    res.headers.set('Cache-Control', 'no-store');
    return res;
  }

  // Password-gates the interview prep page. Any username works; the password
  // comes from the PREP_PASS env var, falling back to the default below.
  const expected = process.env.PREP_PASS || '1234';
  if (basicAuthPassword(req) === expected) {
    let res: NextResponse;
    if (pathname === '/prep') {
      const url = req.nextUrl.clone();
      url.pathname = '/prep.html';
      res = NextResponse.rewrite(url);
    } else {
      res = NextResponse.next();
    }
    res.headers.set('X-Robots-Tag', 'noindex, nofollow');
    return res;
  }

  return challenge('prep');
}
