'use client'

import { createContext, useContext, useEffect, useRef, useState } from 'react'
import { getSocket } from '@/lib/socket'
import { useDispatch, useSelector } from 'react-redux'
import { AppDispatch, RootState } from '@/store/store'
import { clearIncomingMatch, matchAccepted, playerJoined, rejectMatchByReceiver, setChallengeRequestActive, setIncomingMatch, startMatch, updateCountdown } from '@/slices/challengeSlice'
import { useRouter } from 'next/navigation'
import AnimatedCountdown from '@/app/components/Utils/AnimatedCountdown'
import { updateAvailability, updateOpponentProgress } from '@/slices/opponentSlice'
import { addTimelinePoint, setMatchResult } from '@/slices/challengeResultSlice'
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

    // console.log('incomingMatch', incomingMatch)
    // console.log('matchId', matchId)
    // console.log('countdown', countdown)
    // console.log('matchStarted', matchStarted)
    const [requestTimer, setRequestTimer] = useState<{
        active: boolean
        counter: number
        toUserId: string | null
    }>({ active: false, counter: 120, toUserId: null })

    const dispatch = useDispatch<AppDispatch>()
    const router = useRouter()

    const { countdown, matchStarted, challengeActive, matchId, incomingMatch } = useSelector(
        (state: RootState) => state.challenge
    )

    // console.log('countdown', matchStarted, challengeActive, matchId, incomingMatch);
    const { challengeSelectionData } = useSelector((state: RootState) => state.challenge)
    const { activeMenu, selected } = useSelector((state: RootState) => state.features)

    console.log('challengeSelectionData-2', challengeSelectionData, activeMenu, selected)
    const challengeSelectionRef = useRef(challengeSelectionData)
    const featuresSelectionRef = useRef(selected)

    useEffect(() => {
        challengeSelectionRef.current = challengeSelectionData
        featuresSelectionRef.current = selected
    }, [challengeSelectionData, selected])

    const socket = getSocket()
    useEffect(() => {

        const attach = () => {
            // incoming request
            socket.on("match:rejected", ({ to }) => {
                // remove request popup
                // update state that request is cancelled
                console.log("Request rejected by:", to);
                dispatch(clearIncomingMatch())
                dispatch(rejectMatchByReceiver(to))
                message.error('Request rejected')
                setRequestTimer({ active: false, counter: 120, toUserId: null })
                dispatch(setChallengeRequestActive(false))
                // dispatch(clearIncomingMatch())
            });

            socket.on('match:incoming', ({ from, selectOptions }: { from: string, selectOptions: { time: number, difficulty: string, category: string } }) => {
                console.log('match:incoming', from, selectOptions)
                dispatch(setIncomingMatch(from))

                dispatch(setDuration(parseTimeToSeconds(selectOptions.time.toString())))
                dispatch(setMenuSelection({ menu: 'time', value: selectOptions.time.toString() }))
                dispatch(setMenuSelection({ menu: 'difficulty', value: selectOptions.difficulty }))
                dispatch(setMenuSelection({ menu: 'category', value: selectOptions.category }))
            })

            socket.on("match:request_timer", ({ toUserId, counter }) => {
                dispatch(setChallengeRequestActive(true))
                setRequestTimer({ active: true, counter, toUserId })
            })

            socket.on("match:request_timeout", ({ toUserId }) => {
                setRequestTimer({ active: false, counter: 120, toUserId: null })
                message.error("Challenge request timed out")
                dispatch(setChallengeRequestActive(false))
            })

            socket.on("match:request_cancelled_sender", ({ reason }) => {
                setRequestTimer({ active: false, counter: 120, toUserId: null })
                dispatch(setChallengeRequestActive(false))

                if (reason === "accepted") {
                    message.success("Challenge accepted ✅")
                } else {
                    message.info("Challenge request cancelled")
                }
            })

            socket.on("match:request_cancelled", ({ fromUserId, reason }) => {
                dispatch(clearIncomingMatch())
                message.info(
                    reason === "timeout"
                        ? "Challenge request expired"
                        : "Challenge request cancelled"
                )
            })

            // socket.on("match:rejected", () => {
            //     setRequestTimer({ active: false, counter: 120, toUserId: null })
            //     message.error("Request rejected")
            // })
            // match accepted
            socket.on('match:accepted', ({ matchId, countdown }: { matchId: string, countdown: number }) => {
                const selection = challengeSelectionRef.current

                // setMatchId(matchId)
                // setCountdown(countdown)
                // setMatchStarted(false)
                console.log('challengeSelectionData-3', selection)
                dispatch(matchAccepted({ matchId, countdown }))

                if (selection) {
                    dispatch(setDuration(parseTimeToSeconds(selection.time.toString())))
                    dispatch(setMenuSelection({ menu: 'time', value: selection.time.toString() }))
                    dispatch(setMenuSelection({ menu: 'difficulty', value: selection.difficulty }))
                    dispatch(setMenuSelection({ menu: 'category', value: selection.category }))
                }
                // dispatch(setDuration(parseTimeToSeconds(challengeSelectionData?.time.toString() || '')))
                // dispatch(setMenuSelection({ menu: 'time', value: challengeSelectionData?.time.toString() || '' }))
                // dispatch(setMenuSelection({ menu: 'difficulty', value: challengeSelectionData?.difficulty || '' }))
                // dispatch(setMenuSelection({ menu: 'category', value: challengeSelectionData?.category || '' }))
                router.push('/')
            })

            socket.on('match:opponent-progress', ({ userId, progress }: { userId: string, progress: { words: number, accuracy: number, netWPM: number } }) => {
                console.log('match:opponent-progress', userId, progress)
                dispatch(updateOpponentProgress({ userId, progress }))
                dispatch(addTimelinePoint({
                    time: Date.now(),
                    userId,
                    netWPM: progress.netWPM,
                    accuracy: progress.accuracy,
                }))
            })

            // socket.on('user:availability', ({ userId, available }: { userId: string, available: boolean }) => {
            //     console.log('user:availability', userId, available)
            //     dispatch(updateAvailability({ userId, available }))
            // })

            socket.on('presence:snapshot', (users: { userId: string, available: boolean }[]) => {
                users.forEach(({ userId, available }) => {
                    dispatch(updateAvailability({ userId, available }))
                })
            })

            socket.on(
                'user:availability',
                ({ userId, available }: { userId: string; available: boolean }) => {
                    dispatch(updateAvailability({ userId, available }))
                }
            )

            // countdown tick
            socket.on('match:countdown', ({ counter }: { counter: number }) => {
                // setCountdown(counter)
                console.log('match:countdown', counter)
                dispatch(updateCountdown(counter))
            })

            socket.on('match:player_joined', (data: any) => {
                // setCountdown(counter)
                console.log('match:player_joined', data)
                dispatch(playerJoined(data))
            })

            // start match
            socket.on('match:start', ({ matchId }: { matchId: string }) => {
                // setCountdown(null)
                // setMatchStarted(true)
                // setMatchId(matchId)
                console.log('match:start', matchId)
                router.push('/')
                dispatch(startMatch(matchId))
            })

            socket.on('match:result', ({ matchId, players, winnerId, timeline }) => {
                console.log('match:result', matchId, players, winnerId, timeline)
                // const d = encryptData(players)
                // sessionStorage.setItem('r', JSON.stringify(d))
                const selection = featuresSelectionRef.current

                console.log('selection-1', selection)
                dispatch(setMatchResult({
                    matchId,
                    players,
                    winnerId,
                    timeline,
                    selection: { time: selection?.time || '', difficulty: selection?.difficulty || '', category: selection?.category || '' },
                }))
            })
            

        }


        if (socket.connected) attach()
        else socket.once('connect', attach)

        return () => {
            socket.off('match:incoming')
            socket.off('match:accepted')
            socket.off('match:countdown')
            socket.off('match:start')
            socket.off('match:rejected')
            socket.off("match:request_timer");
            socket.off("match:request_timeout");
            socket.off("match:request_cancelled_sender");
            socket.off("match:request_cancelled");

        }
    }, [])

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

    console.log('requestTimer', requestTimer, incomingMatch, challengeActive, matchStarted)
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