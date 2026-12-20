import { NextRequest, NextResponse } from 'next/server';

export const config = {
  matcher: ['/', '/apply', '/prep', '/prep.html'],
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

function challenge(realm: string) {
  return new NextResponse('Authentication required', {
    status: 401,
    headers: { 'WWW-Authenticate': `Basic realm="${realm}"`, 'Cache-Control': 'no-store' },
  });
}

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // ventures.deandev10.info serves the Dev10 Ventures overview at its root
  // and the application at /apply. On other hosts, /apply is not a page.
  if (pathname === '/' || pathname === '/apply') {
    const host = (req.headers.get('host') || '').toLowerCase();
    if (host.startsWith('ventures.')) {
      const url = req.nextUrl.clone();
      url.pathname = pathname === '/' ? '/ventures' : '/ventures/apply';
      return NextResponse.rewrite(url);
    }
    return NextResponse.next();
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
