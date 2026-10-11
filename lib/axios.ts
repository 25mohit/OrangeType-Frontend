import { showNotification } from '@/slices/notificationSlice'
import type { AppStore } from '@/store/store'
import axios, { AxiosError, type AxiosRequestConfig } from 'axios'
import { decryptData } from './encryption.server'
import { clearAuthSession } from './authStorage'

let appStore: AppStore | null = null
let refreshPromise: Promise<void> | null = null
let isHandlingUnauthorized = false

type RetryableConfig = AxiosRequestConfig & { _retry?: boolean }
type RefreshPayload = { success: boolean }

export const setAxiosStore = (storeInstance: AppStore) => { appStore = storeInstance }

const apiBaseUrl = process.env.NEXT_PUBLIC_API_URL
if (!apiBaseUrl) throw new Error('NEXT_PUBLIC_API_URL is required')

const refreshClient = axios.create({
  baseURL: apiBaseUrl,
  headers: { 'Content-Type': 'application/json' },
  withCredentials: true,
  timeout: 15_000,
})

const axiosInstance = axios.create({
  baseURL: apiBaseUrl,
  headers: { 'Content-Type': 'application/json' },
  withCredentials: true,
  timeout: 30_000,
})

const isMutation = (method?: string) => method
  ? !['get', 'head', 'options'].includes(method.toLowerCase())
  : false

export const refreshSession = async (): Promise<void> => {
  if (refreshPromise) return refreshPromise

  refreshPromise = (async () => {
    const requestRefresh = () => refreshClient.post(
        '/api/auth/refresh',
        {},
        { headers: { 'X-Requested-With': 'XMLHttpRequest' } }
      )

    let response
    try {
      response = await requestRefresh()
    } catch (error) {
      const data = axios.isAxiosError(error) ? error.response?.data as { code?: string } : null
      if (data?.code !== 'REFRESH_ALREADY_ROTATED') throw error
      await new Promise((resolve) => window.setTimeout(resolve, 150))
      response = await requestRefresh()
    }
    const payload = await decryptData<RefreshPayload>(response.data)
    if (!payload?.success) throw new Error('Session refresh failed')
  })()

  try {
    return await refreshPromise
  } finally {
    refreshPromise = null
  }
}

axiosInstance.interceptors.request.use((config) => {
  if (isMutation(config.method)) config.headers['X-Requested-With'] = 'XMLHttpRequest'
  return config
})

axiosInstance.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const original = error.config as RetryableConfig | undefined
    const requestUrl = original?.url || ''
    const errorCode = (error.response?.data as { code?: string } | undefined)?.code
    const isCredentialConfirmationFailure = errorCode === 'INVALID_CURRENT_PASSWORD'
    const isAuthEndpoint = [
      '/api/auth/login', '/api/auth/register', '/api/auth/forgot-password',
      '/api/auth/reset-password', '/api/auth/refresh', '/api/auth/me',
    ].some((path) => requestUrl.startsWith(path))

    if (error.response?.status === 401 && original && !original._retry && !isAuthEndpoint && !isCredentialConfirmationFailure) {
      original._retry = true
      try {
        await refreshSession()
        return axiosInstance.request(original)
      } catch {
        clearAuthSession()
      }
    }

    if (error.response?.status === 401 && !isAuthEndpoint && !isCredentialConfirmationFailure && !isHandlingUnauthorized) {
      isHandlingUnauthorized = true
      appStore?.dispatch(showNotification({
        message: 'Session expired. Please log in again.',
        type: 'error',
        placement: 'bottomRight',
      }))
      if (typeof window !== 'undefined') window.location.assign('/login')
    }
    return Promise.reject(error)
  }
)

export default axiosInstance
