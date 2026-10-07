export type SessionUser = {
  _id: string
  publicId?: string
  username: string
  email?: string
  mobile?: string | null
  role?: string
  type?: string
}

const SESSION_KEY = 'orangetype_session'
const ACCESS_TOKEN_KEY = 'auth_token'
const REFRESH_TOKEN_KEY = 'refresh_token'
export const AUTH_CHANGED_EVENT = 'orangetype:auth-changed'

const inBrowser = () => typeof window !== 'undefined'

export const getAccessToken = () => inBrowser() ? localStorage.getItem(ACCESS_TOKEN_KEY) : null
export const getRefreshToken = () => inBrowser() ? localStorage.getItem(REFRESH_TOKEN_KEY) : null

export const getStoredUser = (): SessionUser | null => {
  if (!inBrowser()) return null
  try {
    const value = localStorage.getItem(SESSION_KEY)
    return value ? JSON.parse(value) as SessionUser : null
  } catch {
    localStorage.removeItem(SESSION_KEY)
    return null
  }
}

export const saveAuthSession = (payload: {
  user?: SessionUser
  token?: string
  refreshToken?: string
}) => {
  if (!inBrowser()) return
  if (payload.user) localStorage.setItem(SESSION_KEY, JSON.stringify(payload.user))
  if (payload.token) localStorage.setItem(ACCESS_TOKEN_KEY, payload.token)
  if (payload.refreshToken) localStorage.setItem(REFRESH_TOKEN_KEY, payload.refreshToken)
  window.dispatchEvent(new Event(AUTH_CHANGED_EVENT))
}

export const clearAuthSession = () => {
  if (!inBrowser()) return
  localStorage.removeItem(SESSION_KEY)
  localStorage.removeItem(ACCESS_TOKEN_KEY)
  localStorage.removeItem(REFRESH_TOKEN_KEY)
  localStorage.removeItem('a')
  window.dispatchEvent(new Event(AUTH_CHANGED_EVENT))
}
