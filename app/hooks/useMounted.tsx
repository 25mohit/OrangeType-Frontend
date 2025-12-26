'use client'

import { useEffect, useState } from 'react'

export function useMounted(delay = 2000) {
    const [mounted, setMounted] = useState(false)

    useEffect(() => {
        const timer = setTimeout(() => {
            setMounted(true)
        }, delay)

        return () => clearTimeout(timer)
    }, [delay])

    return mounted
}
