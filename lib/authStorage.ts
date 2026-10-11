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
export const AUTH_CHANGED_EVENT = 'orangetype:auth-changed'

const inBrowser = () => typeof window !== 'undefined'

export const getStoredUser = (): SessionUser | null => {
  if (!inBrowser()) return null
  // Clean up credentials persisted by frontend versions that predate
  // cookie-only authentication.
  localStorage.removeItem('auth_token')
  localStorage.removeItem('refresh_token')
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
}) => {
  if (!inBrowser()) return
  if (payload.user) localStorage.setItem(SESSION_KEY, JSON.stringify(payload.user))
  window.dispatchEvent(new Event(AUTH_CHANGED_EVENT))
}

export const clearAuthSession = () => {
  if (!inBrowser()) return
  localStorage.removeItem(SESSION_KEY)
  // Remove tokens written by older frontend versions during migration to
  // HttpOnly cookie-only authentication.
  localStorage.removeItem('auth_token')
  localStorage.removeItem('refresh_token')
  localStorage.removeItem('a')
  window.dispatchEvent(new Event(AUTH_CHANGED_EVENT))
}
