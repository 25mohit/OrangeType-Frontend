'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { checkLoginStatus } from '@/lib/function'

export default function AuthGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter()
  const [authorized, setAuthorized] = useState(false)

  useEffect(() => {
    let active = true
    checkLoginStatus().then((session) => {
      if (!active) return
      if (!session?.isLoggedIn) {
        router.replace('/login')
        return
      }
      setAuthorized(true)
    })
    return () => { active = false }
  }, [router])

  return authorized ? <>{children}</> : null
}
