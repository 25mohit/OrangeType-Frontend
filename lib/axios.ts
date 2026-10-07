import { showNotification } from '@/slices/notificationSlice'
import type { AppStore } from '@/store/store'
import axios, { AxiosError, type AxiosRequestConfig } from 'axios'
import { decryptData } from './encryption.server'
import { clearAuthSession, getAccessToken, getRefreshToken, saveAuthSession } from './authStorage'

let appStore: AppStore | null = null
let refreshPromise: Promise<string | null> | null = null
let isHandlingUnauthorized = false

type RetryableConfig = AxiosRequestConfig & { _retry?: boolean }
type RefreshPayload = { success: boolean; token?: string; refreshToken?: string }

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

export const refreshSession = async (): Promise<string | null> => {
  if (refreshPromise) return refreshPromise

  refreshPromise = (async () => {
    const refreshToken = getRefreshToken()
    const response = await refreshClient.post(
      '/api/auth/refresh',
      refreshToken ? { refreshToken } : {},
      { headers: { 'X-Requested-With': 'XMLHttpRequest' } }
    )
    const payload = await decryptData<RefreshPayload>(response.data)
    if (!payload?.success) throw new Error('Session refresh failed')
    saveAuthSession({ token: payload.token, refreshToken: payload.refreshToken })
    return payload.token || null
  })()

  try {
    return await refreshPromise
  } finally {
    refreshPromise = null
  }
}

axiosInstance.interceptors.request.use((config) => {
  const token = getAccessToken()
  if (token) config.headers.Authorization = `Bearer ${token}`
  if (isMutation(config.method)) config.headers['X-Requested-With'] = 'XMLHttpRequest'
  return config
})

axiosInstance.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const original = error.config as RetryableConfig | undefined
    const requestUrl = original?.url || ''
    const isAuthEndpoint = [
      '/api/auth/login', '/api/auth/register', '/api/auth/forgot-password',
      '/api/auth/reset-password', '/api/auth/refresh',
    ].some((path) => requestUrl.startsWith(path))

    if (error.response?.status === 401 && original && !original._retry && !isAuthEndpoint) {
      original._retry = true
      try {
        const token = await refreshSession()
        if (token) original.headers = { ...original.headers, Authorization: `Bearer ${token}` }
        return axiosInstance.request(original)
      } catch {
        clearAuthSession()
      }
    }

    if (error.response?.status === 401 && !isAuthEndpoint && !isHandlingUnauthorized) {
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
