import { decryptData } from "./encryption.server";
export type LoggedInUser = {
    id: string
    username: string
    email: string
    mobile?: string | null
}

export interface LoginStatus {
    token: string | null
    user: LoggedInUser | null
    isLoggedIn: boolean,
}

export const checkLoginStatus = async (): Promise<LoginStatus | null> => {
    if (typeof window === 'undefined') return null
    const a = sessionStorage.getItem('a')

    console.log('a', a);
    
    if (!a) {
        return {
            token: null,
            user: null,
            isLoggedIn: false,
        }
    } else {
        const js = JSON.parse(a || '')
        
        return await decryptData(js)
    }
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
