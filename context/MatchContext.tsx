'use client'

import { useEffect, useRef, useState } from 'react'
import { getSocket } from '@/lib/socket'
import { useDispatch, useSelector } from 'react-redux'
import { AppDispatch, RootState } from '@/store/store'
import { clearIncomingMatch, matchAccepted, playerJoined, rejectMatchByReceiver, setChallengeRequestActive, setIncomingMatch, startMatch, updateCountdown } from '@/slices/challengeSlice'
import { useRouter } from 'next/navigation'
import AnimatedCountdown from '@/app/components/Utils/AnimatedCountdown'
import { updateAvailability, updateOpponentProgress } from '@/slices/opponentSlice'
import { addTimelinePoint, setMatchResult, type PlayerStats, type TimelinePoint } from '@/slices/challengeResultSlice'
import { setMenuSelection } from '@/slices/featuresSelectorSlice'
import { setDuration } from '@/slices/testSlice'
import { parseTimeToSeconds } from '@/app/components/Utils/FeaturesSelector/sections/TimeSection'
import { message } from 'antd'
import ChallengeInviteCountdown from '@/app/components/Utils/ChallengeInviteCountdown'
// import { encryptData } from '@/lib/encryption.server'

// type MatchContextType = {
//     incomingMatch: string | null
//     matchId: string | null
//     countdown: number | null
//     matchStarted: boolean
//     setIncomingMatch: React.Dispatch<React.SetStateAction<string | null>>
// }

// const MatchContext = createContext<MatchContextType | null>(null)

export const MatchProvider = ({ children }: { children: React.ReactNode }) => {
    // const [incomingMatch, setIncomingMatch] = useState<string | null>(null)

    // const [matchId, setMatchId] = useState<string | null>(null)
    // const [countdown, setCountdown] = useState<number | null>(null)
    // const [matchStarted, setMatchStarted] = useState(false)

    const [requestTimer, setRequestTimer] = useState<{
        active: boolean
        counter: number
        toUserId: string | null
    }>({ active: false, counter: 120, toUserId: null })

    const dispatch = useDispatch<AppDispatch>()
    const router = useRouter()

    const { countdown, matchStarted, challengeActive, incomingMatch } = useSelector(
        (state: RootState) => state.challenge
    )

    const { challengeSelectionData } = useSelector((state: RootState) => state.challenge)
    const { selected } = useSelector((state: RootState) => state.features)

    const challengeSelectionRef = useRef(challengeSelectionData)
    const featuresSelectionRef = useRef(selected)

    useEffect(() => {
        challengeSelectionRef.current = challengeSelectionData
        featuresSelectionRef.current = selected
    }, [challengeSelectionData, selected])

    const socket = getSocket()
    useEffect(() => {
        const onRejected = ({ to }: { to: string }) => {
            dispatch(clearIncomingMatch())
            dispatch(rejectMatchByReceiver(to))
            message.error('Request rejected')
            setRequestTimer({ active: false, counter: 120, toUserId: null })
            dispatch(setChallengeRequestActive(false))
        }
        const onIncoming = ({ from, selectOptions }: { from: string, selectOptions: { time: number, difficulty: string, category: string } }) => {
            dispatch(setIncomingMatch(from))
            dispatch(setDuration(parseTimeToSeconds(selectOptions.time.toString())))
            dispatch(setMenuSelection({ menu: 'time', value: selectOptions.time.toString() }))
            dispatch(setMenuSelection({ menu: 'difficulty', value: selectOptions.difficulty }))
            dispatch(setMenuSelection({ menu: 'category', value: selectOptions.category }))
        }
        const onRequestTimer = ({ toUserId, counter }: { toUserId: string, counter: number }) => {
            dispatch(setChallengeRequestActive(true))
            setRequestTimer({ active: true, counter, toUserId })
        }
        const onRequestTimeout = () => {
            setRequestTimer({ active: false, counter: 120, toUserId: null })
            message.error('Challenge request timed out')
            dispatch(setChallengeRequestActive(false))
        }
        const onRequestCancelledSender = ({ reason }: { reason: string }) => {
            setRequestTimer({ active: false, counter: 120, toUserId: null })
            dispatch(setChallengeRequestActive(false))
            if (reason === 'accepted') message.success('Challenge accepted ✅')
            else message.info('Challenge request cancelled')
        }
        const onRequestCancelled = ({ reason }: { reason: string }) => {
            dispatch(clearIncomingMatch())
            message.info(reason === 'timeout' ? 'Challenge request expired' : 'Challenge request cancelled')
        }
        const onAccepted = ({ matchId, countdown }: { matchId: string, countdown: number }) => {
            const selection = challengeSelectionRef.current
            dispatch(matchAccepted({ matchId, countdown }))
            if (selection) {
                dispatch(setDuration(parseTimeToSeconds(selection.time.toString())))
                dispatch(setMenuSelection({ menu: 'time', value: selection.time.toString() }))
                dispatch(setMenuSelection({ menu: 'difficulty', value: selection.difficulty }))
                dispatch(setMenuSelection({ menu: 'category', value: selection.category }))
            }
            router.push('/')
        }
        const onOpponentProgress = ({ userId, progress }: { userId: string, progress: { words: number, accuracy: number, netWPM: number } }) => {
            dispatch(updateOpponentProgress({ userId, progress }))
            dispatch(addTimelinePoint({ time: Date.now(), userId, netWPM: progress.netWPM, accuracy: progress.accuracy }))
        }
        const onPresenceSnapshot = (users: { userId: string, available: boolean }[]) => {
            users.forEach(({ userId, available }) => dispatch(updateAvailability({ userId, available })))
        }
        const onAvailability = ({ userId, available }: { userId: string; available: boolean }) => {
            dispatch(updateAvailability({ userId, available }))
        }
        const onCountdown = ({ counter }: { counter: number }) => dispatch(updateCountdown(counter))
        const onPlayerJoined = (data: { fronPlayerId: string; toPlayerId: string }) => dispatch(playerJoined(data))
        const onStart = ({ matchId }: { matchId: string }) => {
            router.push('/')
            dispatch(startMatch(matchId))
        }
        const onResult = ({ matchId, players, winnerId, timeline }: { matchId: string, players: PlayerStats[], winnerId: string, timeline: TimelinePoint[] }) => {
            const selection = featuresSelectionRef.current
            dispatch(setMatchResult({
                matchId,
                players,
                winnerId,
                timeline,
                selection: { time: selection?.time || '', difficulty: selection?.difficulty || '', category: selection?.category || '' },
            }))
        }

        const listeners: [string, (...args: any[]) => void][] = [
            ['match:rejected', onRejected], ['match:incoming', onIncoming],
            ['match:request_timer', onRequestTimer], ['match:request_timeout', onRequestTimeout],
            ['match:request_cancelled_sender', onRequestCancelledSender], ['match:request_cancelled', onRequestCancelled],
            ['match:accepted', onAccepted], ['match:opponent-progress', onOpponentProgress],
            ['presence:snapshot', onPresenceSnapshot], ['user:availability', onAvailability],
            ['match:countdown', onCountdown], ['match:player_joined', onPlayerJoined],
            ['match:start', onStart], ['match:result', onResult],
        ]
        listeners.forEach(([event, handler]) => socket.on(event, handler))

        return () => {
            listeners.forEach(([event, handler]) => socket.off(event, handler))
        }
    }, [dispatch, router, socket])

    useEffect(() => {
        const shouldBlock =
            requestTimer.active || !!incomingMatch || challengeActive || matchStarted

        const handler = (e: BeforeUnloadEvent) => {
            if (!shouldBlock) return

            e.preventDefault()
            e.returnValue = "" // ✅ required for Chrome
        }

        window.addEventListener("beforeunload", handler)

        return () => window.removeEventListener("beforeunload", handler)
    }, [requestTimer.active, incomingMatch, challengeActive, matchStarted])

    return (
        <>
            {requestTimer.active && requestTimer.toUserId && (
                <ChallengeInviteCountdown
                    value={requestTimer.counter}
                    onCancel={() => {
                        socket.emit("match:cancel_request", { toUserId: requestTimer.toUserId })
                    }}
                />
            )}
            <AnimatedCountdown value={countdown || 0} />
            {children}
        </>
    )
}
