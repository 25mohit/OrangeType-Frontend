'use client'

import { useCallback, useEffect, useState } from 'react'
import { FaGithub, FaGitlab, FaGoogle } from 'react-icons/fa'
import axiosInstance from '@/lib/axios'
import InputField from '@/app/components/Utils/InputField'
import { getApiErrorMessage } from '@/lib/apiError'
import { useDispatch } from 'react-redux'
import { AppDispatch } from '@/store/store'
import { showNotification } from '@/slices/notificationSlice'

type Provider = 'google' | 'github' | 'gitlab'
type Connection = { provider: Provider; connected: boolean }

const isProvider = (value: unknown): value is Provider =>
  value === 'google' || value === 'github' || value === 'gitlab'

const details = {
  google: { label: 'Google', icon: <FaGoogle /> },
  github: { label: 'GitHub', icon: <FaGithub /> },
  gitlab: { label: 'GitLab', icon: <FaGitlab /> },
}

const OAuthConnections = () => {
  const dispatch = useDispatch<AppDispatch>()
  const [connections, setConnections] = useState<Connection[]>([])
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(true)
  const [linking, setLinking] = useState<Provider | null>(null)
  const [error, setError] = useState('')

  const load = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      const response = await axiosInstance.get('/api/auth/oauth/connections')
      const providers = Array.isArray(response.data?.providers)
        ? response.data.providers.filter(
          (connection: unknown): connection is Connection => {
            if (!connection || typeof connection !== 'object') return false
            const candidate = connection as Partial<Connection>
            return isProvider(candidate.provider) && typeof candidate.connected === 'boolean'
          }
        )
        : []
      setConnections(providers)
    } catch (loadError) {
      setError(getApiErrorMessage(loadError, 'Unable to load connected accounts'))
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => { void load() }, [load])

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const success = params.get('oauth_link') === 'success'
    const failure = params.get('oauth_link_error')
    if (!success && !failure) return
    window.history.replaceState({}, '', window.location.pathname)
    dispatch(showNotification({
      message: success ? 'Provider connected successfully' : 'Provider connection failed. Please try again.',
      type: success ? 'success' : 'error',
      placement: 'bottomRight',
    }))
    if (success) void load()
  }, [dispatch, load])

  const connect = async (provider: Provider) => {
    setLinking(provider)
    setError('')
    try {
      const response = await axiosInstance.post(`/api/auth/oauth/${provider}/link/start`, { password })
      if (!response.data?.authorizationUrl) throw new Error('Authorization URL is missing')
      window.location.assign(response.data.authorizationUrl)
    } catch (connectError) {
      setError(getApiErrorMessage(connectError, `Unable to connect ${details[provider].label}`))
      setLinking(null)
    }
  }

  if (loading) return <p className='text-sm text-gray-400'>Loading connected accounts…</p>

  return (
    <div className='flex flex-col gap-4'>
      <p className='text-sm text-gray-400'>Enter your current password when connecting a password-based account.</p>
      <InputField
        label='Current password (if applicable)'
        type='password'
        autoComplete='current-password'
        value={password}
        onChange={(event) => setPassword(event.target.value)}
      />
      {connections.map(({ provider, connected }) => (
        <div key={provider} className='flex items-center justify-between gap-3 rounded-lg border border-gray-700 p-3'>
          <span className='flex items-center gap-2'>{details[provider].icon}{details[provider].label}</span>
          {connected ? (
            <span className='text-sm text-green-400'>Connected</span>
          ) : (
            <button
              type='button'
              disabled={linking !== null}
              onClick={() => connect(provider)}
              className='rounded-md border border-primary px-3 py-1 text-sm text-primary disabled:opacity-50'
            >
              {linking === provider ? 'Connecting…' : 'Connect'}
            </button>
          )}
        </div>
      ))}
      {!connections.length && <p className='text-sm text-gray-400'>No OAuth providers are configured.</p>}
      {error && <p role='alert' className='text-sm text-error'>{error} <button type='button' onClick={load} className='underline'>Retry</button></p>}
    </div>
  )
}

export default OAuthConnections
