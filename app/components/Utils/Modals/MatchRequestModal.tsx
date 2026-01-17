'use client'

import { useMatch } from '@/context/MatchContext'
import { getSocket } from '@/lib/socket'

export default function MatchRequestModal() {
    const { incomingMatch, setIncomingMatch } = useMatch()

    console.log('incomingMatch', incomingMatch)
    if (!incomingMatch) return null

    const socket = getSocket()
    return (
        <div className="modal">
            <p>Friend wants to challenge you!</p>

            <button
                onClick={() => {
                    socket.emit('match:accept', { fromUserId: incomingMatch })
                    setIncomingMatch(null)
                }}
            >
                Accept
            </button>

            <button
                onClick={() => setIncomingMatch(null)}
            >
                Reject
            </button>
        </div>
    )
}
