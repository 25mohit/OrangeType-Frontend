import { NextRequest, NextResponse } from "next/server"

export function middleware(req: NextRequest) {
    //   console.log('🔥 MIDDLEWARE HIT:', req.nextUrl.pathname)

    console.log('🍪 ALL COOKIES:', req.cookies.getAll())
    const token = req.cookies.get('auth_token')?.value
    const pathname = req.nextUrl.pathname

    console.log('🍪 ALL COOKIES:', token, pathname)

    if (pathname.startsWith('/user') && !token) {
        return NextResponse.redirect(new URL('/login', req.url))
    }

    return NextResponse.next()
}

export const config = {
    matcher: ['/user/:path*'],
}
