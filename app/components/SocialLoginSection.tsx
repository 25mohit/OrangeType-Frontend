'use client'

import { useEffect, useState, type ReactNode } from 'react'
import { FaGithub, FaGitlab, FaGoogle } from 'react-icons/fa'
import axiosInstance from '@/lib/axios'

type Provider = 'google' | 'github' | 'gitlab'

const providers: Array<{
  id: Provider
  label: string
  icon: ReactNode
}> = [
  { id: 'google', label: 'Google', icon: <FaGoogle /> },
  { id: 'github', label: 'GitHub', icon: <FaGithub /> },
  { id: 'gitlab', label: 'GitLab', icon: <FaGitlab /> },
]

const SocialLoginSection = ({
  intent,
  disabled = false,
}: {
  intent: 'login' | 'signup'
  disabled?: boolean
}) => {
  const [enabledProviders, setEnabledProviders] = useState<Set<string>>(new Set())
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let active = true
    axiosInstance.get('/api/auth/oauth/providers')
      .then((response) => {
        if (active && Array.isArray(response.data?.providers)) {
          setEnabledProviders(new Set(response.data.providers))
        }
      })
      .catch(() => {
        if (active) setEnabledProviders(new Set())
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => { active = false }
  }, [])

  const beginSignIn = (provider: Provider) => {
    if (!enabledProviders.has(provider)) return
    const apiUrl = process.env.NEXT_PUBLIC_API_URL
    if (!apiUrl) return
    const startUrl = new URL(`/api/auth/oauth/${provider}/start`, apiUrl)
    startUrl.searchParams.set('intent', intent)
    window.location.assign(startUrl.toString())
  }

  return (
    <section aria-label={`Social ${intent === 'login' ? 'login' : 'sign up'}`}>
      <div className="flex my-4 whitespace-nowrap items-center gap-2 text-gray-500 text-sm">
        <span className="w-full h-px bg-gray-700" />
        Or {intent === 'login' ? 'login' : 'sign up'} with
        <span className="w-full h-px bg-gray-700" />
      </div>
      <div className="flex w-full items-center gap-3">
        {providers.map((provider) => {
          const enabled = enabledProviders.has(provider.id)
          const unavailable = loading || !enabled || disabled
          const unavailableReason = disabled
            ? 'Agree to the Terms and Privacy Policy first'
            : `${provider.label} sign-in is not configured`
          return (
            <button
              key={provider.id}
              type="button"
              aria-label={`${intent === 'login' ? 'Login' : 'Sign up'} with ${provider.label}`}
              title={unavailable ? unavailableReason : `${intent === 'login' ? 'Login' : 'Sign up'} with ${provider.label}`}
              disabled={unavailable}
              onClick={() => beginSignIn(provider.id)}
              className="flex h-11 flex-1 items-center justify-center rounded-lg border border-gray-500 transition-colors enabled:cursor-pointer enabled:hover:border-primary enabled:hover:text-primary disabled:cursor-not-allowed disabled:opacity-40"
            >
              {provider.icon}
            </button>
          )
        })}
      </div>
    </section>
  )
}

export default SocialLoginSection
