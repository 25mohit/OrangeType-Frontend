'use client'

import { useEffect } from 'react'
import { getSocket } from '@/lib/socket'

export default function SocketProvider({
    children,
}: {
    children: React.ReactNode
}) {
    useEffect(() => {
        const token = localStorage.getItem('auth_token')
        console.log('socket connecting...', process.env.NEXT_PUBLIC_API_URL, token)
        if (!token) {
            console.warn('⏳ No token yet, skipping socket connect')
            return
        }
        const socket = getSocket()

        socket.auth = { token }

        socket.connect()

        socket.on('connect', () => {
            console.log('✅ socket connected', socket.id)
        })

        
        socket.on('connect_error', (err: any) => {
            console.error('❌ socket error', err.message)
        })

        // socket.on('match:incoming', ({ from }) => {
        //     console.log('📩 Incoming match request from', from)
        //     // open modal / toast / global store
        // })

        return () => {
            socket.off('connect')
            // socket.off('match:incoming')
            // socket.disconnect()
        }
    }, [])

    return <>{children}</>
}
