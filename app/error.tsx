'use client'

import { useEffect } from 'react'

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error('OrangeType page error', error)
  }, [error])

  return (
    <main className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-6 text-center">
      <h1 className="text-2xl font-semibold">Something went wrong</h1>
      <p className="max-w-lg text-gray-400">Your session is safe. Please retry this page.</p>
      <button className="rounded bg-orange-500 px-5 py-2 text-black" onClick={reset}>
        Try again
      </button>
    </main>
  )
}
