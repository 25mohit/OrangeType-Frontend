import moment from "moment";
import { clearAuthSession, getStoredUser } from './authStorage';
import { refreshSession } from './axios';
export type LoggedInUser = {
    id?: string
    _id?:string
    username: string
    email?: string
    mobile?: string | null
}

export interface LoginStatus {
    user: LoggedInUser | null
    isLoggedIn: boolean,
}

export const checkLoginStatus = async (): Promise<LoginStatus | null> => {
    if (typeof window === 'undefined') return null
    const user = getStoredUser()
    if (!user) {
        return {
            user: null,
            isLoggedIn: false,
        }
    }

    try {
        await refreshSession()
    } catch {
        clearAuthSession()
        return { user: null, isLoggedIn: false }
    }

    return { user, isLoggedIn: true }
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
