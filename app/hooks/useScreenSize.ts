'use client'

import { useEffect, useState } from 'react'

type Breakpoint = 'sm' | 'md' | 'lg' | 'xl' | '2xl'

const BREAKPOINTS: Record<Breakpoint, number> = {
    sm: 640,
    md: 768,
    lg: 1024,
    xl: 1280,
    '2xl': 1536,
}

export function useMinBreakpoint(bp: Breakpoint): boolean {
    const [matches, setMatches] = useState(false)

    useEffect(() => {
        if (typeof window === 'undefined') return

        const check = () => {
            setMatches(window.innerWidth >= BREAKPOINTS[bp])
        }

        check()
        window.addEventListener('resize', check)

        return () => window.removeEventListener('resize', check)
    }, [bp])

    return matches
}
