import { type NextRequest } from 'next/server'
import { createClient } from '@/lib/supabase/middleware'
import { NextResponse } from 'next/server'

export async function middleware(request: NextRequest) {
  const path = request.nextUrl.pathname
  
  // Bypass static files and auth routes
  if (
    path === '/auth/callback' || 
    path === '/auth/signout' ||
    path.startsWith('/_next') ||
    path.includes('.')
  ) {
    return NextResponse.next()
  }

  const { supabase } = createClient(request)
  const { data: { user } } = await supabase.auth.getUser()

  // Dashboard routes - require authentication
  if (path.startsWith('/dashboard')) {
    if (!user) {
      return NextResponse.redirect(new URL('/', request.url))
    }
    // ✅ Allow the request to proceed to the page
    return NextResponse.next()
  }

  // Home page - redirect if authenticated
  if (path === '/') {
    if (user) {
      return NextResponse.redirect(new URL('/dashboard', request.url))
    }
    return NextResponse.next()
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/', '/dashboard/:path*'],
}