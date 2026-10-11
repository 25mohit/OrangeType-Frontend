'use client'

import { useEffect } from 'react'

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error('OrangeType application error', error)
  }, [error])

  return (
    <html lang="en">
      <body>
        <main style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', padding: 24, textAlign: 'center' }}>
          <div>
            <h1>OrangeType could not load</h1>
            <p>Please retry. If the problem continues, refresh the browser.</p>
            <button onClick={reset}>Try again</button>
          </div>
        </main>
      </body>
    </html>
  )
}
