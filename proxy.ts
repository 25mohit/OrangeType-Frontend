import { NextRequest, NextResponse } from 'next/server'

const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000'
const apiOrigin = new URL(apiUrl).origin
const socketOrigin = apiOrigin.replace(/^http/, 'ws')

export function proxy(request: NextRequest) {
  const nonce = Buffer.from(crypto.randomUUID()).toString('base64')
  const isDevelopment = process.env.NODE_ENV === 'development'
  const recovery = /^\/(?:set-password|verify-email)(?:\/|$)/.test(request.nextUrl.pathname)
  const scriptExtras = recovery ? '' : " 'strict-dynamic' https://www.googletagmanager.com https://analytics.ahrefs.com"
  const analyticsConnections = recovery ? '' : ' https://www.google-analytics.com https://analytics.google.com https://region1.google-analytics.com https://analytics.ahrefs.com'
  const directives = [
    "default-src 'self'",
    "base-uri 'self'",
    "object-src 'none'",
    "frame-ancestors 'none'",
    "form-action 'self'",
    `script-src 'self' 'nonce-${nonce}'${scriptExtras}${isDevelopment ? " 'unsafe-eval'" : ''}`,
    // The current UI uses React style attributes and Ant Design runtime styles.
    // Keep inline CSS allowed while scripts use a strict per-request nonce.
    "style-src 'self' 'unsafe-inline'",
    recovery ? "img-src 'self' data: blob:" : "img-src 'self' data: blob: https://images.unsplash.com https://plus.unsplash.com https://picsum.photos https://orangetype-avatar.s3.ap-south-1.amazonaws.com https://www.google-analytics.com",
    "font-src 'self' data:",
    `connect-src 'self' ${apiOrigin} ${socketOrigin}${analyticsConnections}`,
    "worker-src 'self' blob:",
    "manifest-src 'self'",
    ...(isDevelopment ? [] : ['upgrade-insecure-requests']),
  ]
  const contentSecurityPolicy = directives.join('; ')

  const requestHeaders = new Headers(request.headers)
  requestHeaders.set('x-analytics-enabled', recovery ? '0' : '1')
  requestHeaders.set('x-nonce', nonce)
  requestHeaders.set('Content-Security-Policy', contentSecurityPolicy)

  const response = NextResponse.next({ request: { headers: requestHeaders } })
  response.headers.set('Content-Security-Policy', contentSecurityPolicy)
  if (recovery) {
    response.headers.set('Referrer-Policy', 'no-referrer')
    response.headers.set('Cache-Control', 'private, no-store')
  }
  return response
}

export const config = {
  matcher: [
    '/set-password/:path*',
    '/verify-email/:path*',
    {
      source: '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico)$).*)',
      missing: [
        { type: 'header', key: 'next-router-prefetch' },
        { type: 'header', key: 'purpose', value: 'prefetch' },
      ],
    },
  ],
}
