import { NextRequest, NextResponse } from 'next/server'

const PROTECTED_ROUTES = ['/user']

export function proxy(req: NextRequest) {
    // const token = req.cookies.get('auth_token')?.value
    
    
    // const { pathname } = req.nextUrl
    // debugger

    // const isProtectedRoute = PROTECTED_ROUTES.some(route =>
    //     pathname.startsWith(route)
    // )

    // if (isProtectedRoute && !token) {
    //     const loginUrl = new URL('/login', req.url)
    //     return NextResponse.redirect(loginUrl)
    // }

    // return NextResponse.next()
}