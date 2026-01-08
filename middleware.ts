import { NextRequest, NextResponse } from "next/server"

// export function middleware(req: NextRequest) {

//     console.log('cookies', req.cookies.getAll())
//     const token = req.cookies.get('auth_token')?.value
//     console.log('token', token)
//     console.log('pathname', req.nextUrl.pathname)
//     const pathname = req.nextUrl.pathname

//     if (pathname.startsWith('/user') && !token) {
//         return NextResponse.redirect(new URL('/login', req.url))
//     }

//     return NextResponse.next()
// }
export function middleware(req: NextRequest) {
    const pathname = req.nextUrl.pathname

    const isRealProd =
        process.env.NODE_ENV === 'production' &&
        process.env.NEXT_PUBLIC_APP_ENV === 'production'

        console.log('isRealProd', isRealProd, process.env.NODE_ENV, process.env.NEXT_PUBLIC_APP_ENV);
        
    // 🍪 Cookie auth ONLY in real production
    if (isRealProd && pathname.startsWith('/user')) {
        const token = req.cookies.get('auth_token')?.value

        if (!token) {
            return NextResponse.redirect(new URL('/login', req.url))
        }
    }

    return NextResponse.next()
}
export const config = {
    matcher: ['/user/:path*'],
}
