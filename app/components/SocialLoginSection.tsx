'use client'

import { useEffect, useState, type ReactNode } from 'react'
import { FaGithub, FaGitlab, FaGoogle } from 'react-icons/fa'
import axiosInstance from '@/lib/axios'
import { getApiErrorMessage } from '@/lib/apiError'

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
  termsAccepted = false,
  rememberMe = false,
}: {
  intent: 'login' | 'signup'
  disabled?: boolean
  termsAccepted?: boolean
  rememberMe?: boolean
}) => {
  const [enabledProviders, setEnabledProviders] = useState<Set<string>>(new Set())
  const [loading, setLoading] = useState(true)
  const [loadingProvider, setLoadingProvider] = useState<Provider | null>(null)
  const [availabilityError, setAvailabilityError] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')

  const loadProviders = () => {
    setLoading(true)
    setAvailabilityError(false)
    setErrorMessage('')
    let active = true
    axiosInstance.get('/api/auth/oauth/providers')
      .then((response) => {
        if (active && Array.isArray(response.data?.providers)) {
          setEnabledProviders(new Set(response.data.providers))
        }
      })
      .catch(() => {
        if (active) {
          setEnabledProviders(new Set())
          setAvailabilityError(true)
        }
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => { active = false }
  }

  useEffect(() => {
    return loadProviders()
  }, [])

  const beginSignIn = async (provider: Provider) => {
    if (!enabledProviders.has(provider)) return
    setLoadingProvider(provider)
    try {
      const response = await axiosInstance.post(`/api/auth/oauth/${provider}/start`, {
        intent,
        termsAccepted: intent === 'signup' ? termsAccepted : undefined,
        rememberMe,
      })
      if (!response.data?.authorizationUrl) throw new Error('Authorization URL is missing')
      window.location.assign(response.data.authorizationUrl)
    } catch (error) {
      setAvailabilityError(true)
      setLoadingProvider(null)
      const message = getApiErrorMessage(error, 'Unable to start social sign-in')
      setErrorMessage(message)
    }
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
          const unavailable = loading || loadingProvider !== null || !enabled || disabled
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
      {availabilityError && (
        <div className="mt-3 flex items-center justify-between gap-3 text-xs text-error" role="alert">
          <span>{errorMessage || 'Social sign-in is temporarily unavailable.'}</span>
          <button type="button" onClick={loadProviders} className="text-primary underline">Retry</button>
        </div>
      )}
    </section>
  )
}

export default SocialLoginSection
