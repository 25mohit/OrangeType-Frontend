'use client'

import PageLayout from '@/app/Layout/PageLayout'
import React from 'react'
import DataChart from './components/DataChart'
import { useSelector } from 'react-redux'
import { RootState } from '@/store/store'

const page = () => {
    const { players, timeline, winnerId, finalized, matchId } = useSelector((state: RootState) => state.challengeResult)

    console.log('asd7878', players, timeline, winnerId, finalized, matchId)
    return (
        <PageLayout>
            <section className='max-w-7xl w-full mx-auto px-10 max-sm:px-5 xl:px-0 my-5 flex flex-col gap-4'>
                <div className='border flex items-center justify-between w-full border-white/10 rounded-lg py-4 px-6'>
                    <div className='flex w-1/2 flex-col gap-3'>
                        <h3 className='text-lg'>You</h3>
                        <div className='flex items-center gap-15 bg-full'>
                            <div>
                                <p className='text-secondary'>WPM</p>
                                <h1 className='text-3xl text-primary font-bold'>0</h1>
                            </div>
                            <div>
                                <p className='text-secondary'>Accuracy</p>
                                <h1 className='text-3xl text-primary font-bold'>0%</h1>
                            </div>
                            <div>
                                <p className='text-secondary'>Time</p>
                                <h1 className='text-3xl text-primary font-bold'>28s</h1>
                            </div>
                        </div>
                    </div>
                    <div className='flex flex-col items-center gap-1 border-l border-r border-white/10 px-6'>
                        <span className='text-primary text-xl font-bold'>30s</span>
                        <span className='whitespace-nowrap text-sm text-secondary'>Difficulty : Easy</span>
                        <span className='whitespace-nowrap text-sm text-secondary'>Category : General</span>
                    </div>
                    <div className='flex w-1/2 flex-col gap-3 text-end'>
                        <h3 className='text-lg'>Opponent</h3>
                        <div className='flex items-center gap-15 w-full justify-end'>
                            <div>
                                <p className='text-secondary'>WPM</p>
                                <h1 className='text-3xl text-primary font-bold'>0</h1>
                            </div>
                            <div>
                                <p className='text-secondary'>Accuracy</p>
                                <h1 className='text-3xl text-primary font-bold'>0%</h1>
                            </div>
                            <div>
                                <p className='text-secondary'>Time</p>
                                <h1 className='text-3xl text-primary font-bold'>28s</h1>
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