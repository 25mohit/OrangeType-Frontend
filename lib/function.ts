import moment from "moment";
import { clearAuthSession, getAccessToken, getStoredUser } from './authStorage';
import { refreshSession } from './axios';
export type LoggedInUser = {
    id?: string
    _id?:string
    username: string
    email?: string
    mobile?: string | null
}

export interface LoginStatus {
    token: string | null
    user: LoggedInUser | null
    isLoggedIn: boolean,
}

export const checkLoginStatus = async (): Promise<LoginStatus | null> => {
    if (typeof window === 'undefined') return null
    const user = getStoredUser()
    let token = getAccessToken()

    if (!user) {
        return {
            token: null,
            user: null,
            isLoggedIn: false,
        }
    }

    if (!token || isJwtExpired(token)) {
        try {
            token = await refreshSession()
        } catch {
            clearAuthSession()
            return { token: null, user: null, isLoggedIn: false }
        }
    }

    return { token, user, isLoggedIn: true }
}

export const isJwtExpired = (token: string): boolean => {
    try {
        const payloadBase64 = token.split('.')[1]
        if (!payloadBase64) return true

        const base64 = payloadBase64.replace(/-/g, '+').replace(/_/g, '/')
        const payload = JSON.parse(atob(base64))

        if (!payload.exp) return true

        const currentTime = Math.floor(Date.now() / 1000)

        return payload.exp < currentTime
    } catch (error) {
        return true
    }
}

export const formatDuration = (seconds: number) => {
    if (!seconds || seconds <= 0) return '0s'

    const d = moment.duration(seconds, 'seconds')

    const years = Math.floor(d.asYears())
    d.subtract(moment.duration(years, 'years'))

    const months = Math.floor(d.asMonths())
    d.subtract(moment.duration(months, 'months'))

    const days = Math.floor(d.asDays())
    const hours = d.hours()
    const minutes = d.minutes()
    const secs = d.seconds()

    if (years > 0) return `${years}y ${months}mo`
    if (months > 0) return `${months}mo ${days}d`
    if (days > 0) return `${days}d ${hours}h`
    if (hours > 0) return `${hours}h ${minutes}m`
    if (minutes > 0) return `${minutes}m ${secs}s`

    return `${secs}s`
  }
