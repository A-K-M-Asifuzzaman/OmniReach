import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

const AUTH_COOKIE = 'omnireach_auth'
const AUTH_PAGES = ['/login', '/signup', '/forgot-password']
const PUBLIC_PATHS = ['/login', '/signup', '/forgot-password', '/onboarding']

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl
  const isAuthed = !!request.cookies.get(AUTH_COOKIE)?.value

  const isAuthPage = AUTH_PAGES.some(p => pathname === p || pathname.startsWith(p + '/'))
  const isPublic = PUBLIC_PATHS.some(p => pathname === p || pathname.startsWith(p + '/'))

  // Authenticated users bounced away from auth pages
  if (isAuthed && isAuthPage) {
    return NextResponse.redirect(new URL('/dashboard', request.url))
  }

  // Protected routes require auth
  if (!isAuthed && !isPublic) {
    const url = new URL('/login', request.url)
    url.searchParams.set('from', pathname)
    return NextResponse.redirect(url)
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|api).*)'],
}
