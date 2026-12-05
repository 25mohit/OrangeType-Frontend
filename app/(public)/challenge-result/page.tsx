'use client'

import { Suspense, useEffect, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import { useDispatch, useSelector } from 'react-redux'
import PageLayout from '@/app/Layout/PageLayout'
import axiosInstance from '@/lib/axios'
import { resetMatch } from '@/slices/challengeSlice'
import { resetTest } from '@/slices/testSlice'
import { setMatchResult, type ChallengeResult, type PlayerStats } from '@/slices/challengeResultSlice'
import type { RootState } from '@/store/store'
import DataChart from './components/DataChart'
import axios from 'axios'

function PlayerScore({ label, score, duration }: { label: string; score: PlayerStats; duration: string }) {
    const metrics = [
        ['WPM', score.netWPM], ['Accuracy', `${score.accuracy}%`], ['Time', duration],
        ['Correct chars', score.correctChars], ['Wrong chars', score.wrongChars],
    ]
    return <section className="flex-1">
        <h2 className="mb-3 text-lg">{label}</h2>
        <dl className="flex flex-wrap justify-between gap-3">
            {metrics.map(([name, value]) => <div key={name} className="text-center">
                <dt className="text-secondary text-sm">{name}</dt>
                <dd className="text-primary text-2xl font-bold">{value}</dd>
            </div>)}
        </dl>
    </section>
}

type Lookup = { status: 'pending' | 'expired' } | { status: 'completed'; viewerId: string; result: ChallengeResult }

function MatchResult({ matchId }: { matchId: string }) {
    const dispatch = useDispatch()
    const saved = useSelector((s: RootState) => s.challengeResult)
    const activeId = useSelector((s: RootState) => s.challenge.matchId)
    const signedInId = useSelector((s: RootState) => s.auth.isLoggedInUser?._id)
    const [verifiedId, setVerifiedId] = useState('')
    const [status, setStatus] = useState('Loading challenge result…')
    const [attempt, setAttempt] = useState(0)
    const [canRetry, setCanRetry] = useState(false)
    const viewerId = signedInId || verifiedId
    const result = saved?.matchId === matchId && saved.players.some(p => p.userId === viewerId) ? saved : null

    useEffect(() => {
        if (activeId === matchId && matchId) {
            dispatch(resetMatch())
            dispatch(resetTest())
        }
    }, [activeId, dispatch, matchId])

    useEffect(() => {
        if (!matchId || result) return
        const controller = new AbortController()
        let timer: ReturnType<typeof setTimeout>
        const load = async () => {
            try {
                const { data } = await axiosInstance.get<Lookup>(`/api/test/challenges/${encodeURIComponent(matchId)}/result`, { signal: controller.signal })
                if (controller.signal.aborted) return
                if (data.status === 'completed') {
                    setVerifiedId(data.viewerId)
                    dispatch(setMatchResult(data.result))
                } else if (data.status === 'expired') {
                    setStatus('Challenge expired before both scores arrived.')
                } else {
                    setStatus('Waiting for both players to finish…')
                    timer = setTimeout(load, 4000)
                }
            } catch (error) {
                if (controller.signal.aborted) return
                const code = axios.isAxiosError(error) ? error.response?.status : undefined
                const missing = code === 404 || code === 400
                setStatus(missing ? 'Challenge result unavailable.' : 'Could not load the challenge result.')
                setCanRetry(!missing)
            }
        }
        void load()
        return () => { controller.abort(); clearTimeout(timer) }
    }, [attempt, dispatch, matchId, result])

    if (!result) return <div role="status" className="my-10 text-center">
        <p>{matchId ? status : 'No challenge selected.'}</p>
        {canRetry && <button className="mt-3 text-primary" onClick={() => {
            setStatus('Loading challenge result…')
            setCanRetry(false)
            setAttempt(n => n + 1)
        }}>Retry</button>}
    </div>

    const owner = result.players.find(p => p.userId === viewerId)!
    const opponent = result.players.find(p => p.userId !== viewerId)!
    return <>
        <h1 className="text-xl font-semibold">Challenge result</h1>
        <p>{owner.netWPM === opponent.netWPM ? 'Tied on WPM' : result.winnerId === viewerId ? 'You won' : 'Opponent won'}</p>
        <p className="text-secondary">{result.selection.difficulty} · {result.selection.category}</p>
        <div className="flex flex-col gap-6 rounded-lg border border-white/10 px-6 py-4 lg:flex-row">
            <PlayerScore label="You" score={owner} duration={result.selection.time} />
            <PlayerScore label="Opponent" score={opponent} duration={result.selection.time} />
        </div>
        <DataChart timeline={result.timeline} viewerId={viewerId} />
    </>
}

function SelectedResult() {
    const matchId = useSearchParams().get('match') || ''
    return <MatchResult key={matchId} matchId={matchId} />
}

export default function ChallengeResultPage() {
    return <PageLayout><section className="mx-auto my-5 flex w-full max-w-7xl flex-col gap-4 px-5">
        <Suspense fallback={<p>Loading challenge result…</p>}><SelectedResult /></Suspense>
    </section></PageLayout>
}
