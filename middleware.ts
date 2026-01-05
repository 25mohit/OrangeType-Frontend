import { NextRequest, NextResponse } from "next/server"

export function middleware(req: NextRequest) {

    console.log('cookies', req.cookies.getAll())
    const token = req.cookies.get('auth_token')?.value
    console.log('token', token)
    console.log('pathname', req.nextUrl.pathname)
    const pathname = req.nextUrl.pathname

    if (pathname.startsWith('/user') && !token) {
        return NextResponse.redirect(new URL('/login', req.url))
    }

    return NextResponse.next()
}

export const config = {
    matcher: ['/user/:path*'],
}
