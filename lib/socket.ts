import { io, Socket } from 'socket.io-client'
import { getAccessToken } from './authStorage'

let socket: Socket | null = null

export const getSocket = () => {
    if (!socket) {
        socket = io(process.env.NEXT_PUBLIC_API_URL!, {
            autoConnect: false,
            withCredentials: true,
            transports: ['websocket', 'polling'],
            auth: (callback) => {
                const token = getAccessToken()
                callback(token ? { token } : {})
            },
        })
    }
    return socket
}

export const disconnectSocket = () => {
    if (!socket) return
    socket.disconnect()
    socket = null
}
