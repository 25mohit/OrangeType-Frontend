import axios from 'axios'

const messageFromPayload = (payload: unknown): string | null => {
  if (!payload || typeof payload !== 'object') return null
  const message = (payload as Record<string, unknown>).message
  if (typeof message === 'string' && message.trim()) return message
  if (message && typeof message === 'object') {
    const nested = (message as Record<string, unknown>).message
    if (typeof nested === 'string' && nested.trim()) return nested
  }
  return null
}

export const getApiErrorMessage = (error: unknown, fallback: string): string => {
  if (!axios.isAxiosError(error)) return fallback
  const responseMessage = messageFromPayload(error.response?.data)
  if (responseMessage) return responseMessage
  if (!error.response) return 'Unable to reach OrangeType. Check your connection and try again.'
  if (error.response.status === 429) return 'Too many requests. Please wait and try again.'
  return fallback
}
