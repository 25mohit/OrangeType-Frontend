'use client'

import PageLayout from '@/app/Layout/PageLayout'
import React, { useEffect, useState } from 'react'
import DataChart from './components/DataChart'
import { useSelector } from 'react-redux'
import { RootState } from '@/store/store'
import { setDefaultResultOrder } from 'dns'
import { TimelinePoint } from '@/slices/challengeResultSlice'

interface Result {
    owner: any
    opponent: any
    timeline: TimelinePoint[]
}

const page = () => {

    const [result, setResult] = useState<Result>({ owner: null, opponent: null, timeline: [] })

    const { players, timeline, winnerId, finalized, matchId, selection } = useSelector((state: RootState) => state.challengeResult)
    const { isLoggedInUser } = useSelector(
        (state: RootState) => state.auth
    );
    console.log('asd7878', players, timeline, winnerId, finalized, matchId, isLoggedInUser?._id, selection)

    useEffect(() => {
        // if (players.length > 0 && timeline?.length) {
        //     const playersStats: { owner: any, opponent: any } = { owner: null, opponent: null }
        //     players.forEach((player) => {
        //         if (player.userId === isLoggedInUser?._id) {
        //             playersStats.owner = player
        //         } else {
        //             playersStats.opponent = player
        //         }
        //         return player
        //     })
        //     setResult((prev) => { return { ...prev, playersStats } })
        // }
        // if (timeline?.length) {
        //     setResult((prev) => { return { ...prev, timeline } })
        // }
        if (!players.length && !timeline?.length) return

        console.log('Loggin from useEffect Challenge Result Page')
        setResult((prev) => {
            // const next: { players: any, timeline: any } = { ...prev, players: null, timeline: null }

            // const playersStats: { owner: any, opponent: any } = { owner: null, opponent: null }
            const playersStats: { owner: any; opponent: any } = {
                owner: prev.owner,
                opponent: prev.opponent,
            }

            players.forEach((player) => {
                if (player.userId === isLoggedInUser?._id) {
                    playersStats.owner = player
                } else {
                    playersStats.opponent = player
                }
                // return player
            })
            // next.players = playersStats

            // if (timeline?.length) {
            //     next.timeline = timeline
            // }

            // return next
            return {
                owner: playersStats.owner,
                opponent: playersStats.opponent,
                timeline: timeline?.length ? timeline : prev.timeline,
            }
        })
    }, [players, timeline, isLoggedInUser])

    console.log('result', result)
    return (
        <PageLayout>
            <section className='max-w-7xl w-full mx-auto px-10 max-sm:px-5 xl:px-0 my-5 flex flex-col gap-4'>
                <div className='border flex items-center justify-between w-full border-white/10 rounded-lg py-4 px-6'>
                    <div className='flex w-1/2 flex-col gap-3'>
                        <h3 className='text-lg'>You</h3>
                        <div className='flex items-center gap-7 bg-full justify-between pr-6'>
                            <div className='flex flex-col items-center'>
                                <p className='text-secondary text-sm'>WPM</p>
                                <h1 className='text-2xl text-primary font-bold'>{result.owner?.netWPM || '-'}</h1>
                            </div>
                            <div className='flex flex-col items-center'>
                                <p className='text-secondary text-sm'>Accuracy</p>
                                <h1 className='text-2xl text-primary font-bold'>{result.owner?.accuracy || '-'}%</h1>
                            </div>
                            <div className='flex flex-col items-center'>
                                <p className='text-secondary text-sm'>Time</p>
                                <h1 className='text-2xl text-primary font-bold'>28s</h1>
                            </div>
                            <div className='flex flex-col items-center'>
                                <p className='text-secondary text-sm'>Correct Char</p>
                                <h1 className='text-2xl text-primary font-bold'>{result.owner?.correctChars || '-'}</h1>
                            </div>
                            <div className='flex flex-col items-center'>
                                <p className='text-secondary text-sm'>Wrong Char</p>
                                <h1 className='text-2xl text-primary font-bold'>{result.owner?.wrongChars || '-'}</h1>
                            </div>
                        </div>
                    </div>
                    <div className='flex flex-col items-center gap-1 border-l border-r border-white/10 px-6'>
                        <span className='text-primary text-xl font-bold'>{selection?.time}</span>
                        <span className='whitespace-nowrap text-sm text-secondary'>Difficulty : {selection?.difficulty}</span>
                        <span className='whitespace-nowrap text-sm text-secondary'>Category : {selection?.category}</span>
                    </div>
                    <div className='flex w-1/2 flex-col gap-3 text-end'>
                        <h3 className='text-lg'>Opponent</h3>
                        <div className='flex items-center gap-7 w-full justify-between pl-6'>
                            <div className='flex flex-col items-center'>
                                <p className='text-secondary text-sm'>WPM</p>
                                <h1 className='text-2xl text-primary font-bold'>{result.opponent?.netWPM || '-'}</h1>
                            </div>
                            <div className='flex flex-col items-center'>
                                <p className='text-secondary text-sm'>Accuracy</p>
                                <h1 className='text-2xl text-primary font-bold'>{result.opponent?.accuracy || '-'}%</h1>
                            </div>
                            <div className='flex flex-col items-center'>
                                <p className='text-secondary text-sm'>Time</p>
                                <h1 className='text-2xl text-primary font-bold'>28s</h1>
                            </div>
                            <div className='flex flex-col items-center'>
                                <p className='text-secondary text-sm'>Correct Char</p>
                                <h1 className='text-2xl text-primary font-bold'>{result.opponent?.correctChars || '-'}</h1>
                            </div>
                            <div className='flex flex-col items-center'>
                                <p className='text-secondary text-sm'>Wrong Char</p>
                                <h1 className='text-2xl text-primary font-bold'>{result.opponent?.wrongChars || '-'}</h1>
                            </div>
                        </div>
                    </div>
                </div>
                <DataChart />
            </section>
        </PageLayout>
    )
}

export default page