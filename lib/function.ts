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

export const checkLoginStatus = async (): Promise<LoginStatus> => {
    const a = sessionStorage.getItem('a')
    const js = JSON.parse(a || '')
    
    console.log('js', js);
    return await decryptData(js)
    // console.log('a', a, js, d);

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
