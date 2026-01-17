'use client'

import { createContext, useContext, useEffect, useState } from 'react'
import { getSocket } from '@/lib/socket'

type MatchContextType = {
    incomingMatch: string | null
    setIncomingMatch: React.Dispatch<React.SetStateAction<string | null>>
}

const MatchContext = createContext<MatchContextType | null>(null)

export const MatchProvider = ({ children }: { children: React.ReactNode }) => {
    const [incomingMatch, setIncomingMatch] = useState<string | null>(null)
    console.log('incomingMatch', incomingMatch)

    useEffect(() => {
        const socket = getSocket()
        if (!socket.connected) {
            socket.once('connect', () => {
                attachListeners(socket)
            })
        } else {
            attachListeners(socket)
        }
        function attachListeners(socket: any) {
            console.log('🟢 Attaching match listeners')

            socket.on('match:incoming', ({ from }: { from: string }) => {
                console.log('📩 Incoming match request from', from)
                setIncomingMatch(from)
            })
        }

        return () => {
            socket.off('match:incoming')
        }
    }, [])

    return (
        <MatchContext.Provider value={{ incomingMatch, setIncomingMatch }}>
            {children}
        </MatchContext.Provider>
    )
}

export const useMatch = () => {
    const context = useContext(MatchContext)

    if (!context) {
        throw new Error('useMatch must be used within a MatchProvider')
    }

    return context
}
