'use client'

import { useEffect } from 'react'
import { socket } from '@/lib/socket'

export default function SocketProvider({
    children,
}: {
    children: React.ReactNode
}) {
    useEffect(() => {
        console.log('socket connecting...', process.env.NEXT_PUBLIC_SOCKET_URL)
        const token = localStorage.getItem('auth_token')
        if (!token) {
            console.warn('⏳ No token yet, skipping socket connect')
            return
        }
        socket.auth = { token }

        socket.connect()

        socket.on('connect', () => {
            console.log('✅ socket connected', socket.id)
        })

        socket.on('connect_error', (err) => {
            console.error('❌ socket error', err.message)
        })

        return () => {
            socket.off('connect')
            socket.disconnect()
        }
    }, [])

    return <>{children}</>
}
