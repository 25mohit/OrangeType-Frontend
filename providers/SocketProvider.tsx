'use client'

import { useEffect } from 'react'
import { AUTH_CHANGED_EVENT, getStoredUser } from '@/lib/authStorage'
import { refreshSession } from '@/lib/axios'
import { disconnectSocket, getSocket } from '@/lib/socket'

export default function SocketProvider({ children }: { children: React.ReactNode }) {
    useEffect(() => {
        let refreshing = false

        const connect = () => {
            if (!getStoredUser()) {
                // Keep the singleton and its listeners; a later login can safely
                // reconnect it with fresh credentials from the auth callback.
                getSocket().disconnect()
                return
            }
            const socket = getSocket()
            if (!socket.connected) socket.connect()
        }

        const socket = getSocket()
        const onConnectError = async (error: Error) => {
            if (error.message !== 'Unauthorized' || refreshing || !getStoredUser()) return
            refreshing = true
            try {
                await refreshSession()
                if (getStoredUser()) socket.connect()
            } catch {
                disconnectSocket()
            } finally {
                refreshing = false
            }
        }

        socket.on('connect_error', onConnectError)
        window.addEventListener(AUTH_CHANGED_EVENT, connect)
        connect()

        return () => {
            socket.off('connect_error', onConnectError)
            window.removeEventListener(AUTH_CHANGED_EVENT, connect)
            disconnectSocket()
        }
    }, [])

    return <>{children}</>
}
