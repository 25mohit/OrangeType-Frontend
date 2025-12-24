'use client'
import PageLayout from '@/app/Layout/PageLayout'
import { RefreshIcon } from '../../icons'
import { Tooltip } from 'antd'
import TimelineBar from '@/app/components/TypingPractice/components/TimelineBar'
import MainLoading from '@/app/Layout/MainLoading'
import { useEffect, useState } from 'react'
import { decryptData } from '@/lib/encryption.server'
import { redirect } from 'next/navigation'
import { TestState } from '@/slices/testSlice'

const timeline = [
    {
        sec: 2,
        wrong: true,
        backspace: false,
    },
    {
        sec: 14,
        wrong: false,
        backspace: true,
    },
    {
        sec: 16,
        wrong: true,
        backspace: false,
    },
    {
        sec: 19,
        wrong: false,
        backspace: true,
    },
]

interface ResultInterface{
    netWPM: string
    accuracy: string
    rawWPM: string
    duration: string
    correctWords: string
    keystrokes: string
}

const TestResult = () => {
    const [result, setResult] = useState<TestState | null>(null)

    useEffect(() => {
        const r = sessionStorage.getItem('r')
        if (!r) return          // handles null
        const parsed = JSON.parse(r)
        const d = decryptData<TestState>(parsed)
        if(d && Object.keys(d).length>0){
            setResult(d)
        }
    }, [])

    console.log('result', result);
    

    return (
        <PageLayout>
            {/* <MainLoading /> */}
            <div className='text-white flex flex-col justify-between p-2 gap-20'>
                <div className='h-full flex min-w-4xl gap-10 mx-auto'>
                    <div className='flex flex-col items-center w-full'>
                        <h4 className='text-disabled font-extrabold text-2xl'>WPM</h4>
                        <h1 className='text-primary text-7xl font-extrabold'>{result?.netWPM}</h1>
                    </div>
                    <div className='flex flex-col items-center w-full'>
                        <h4 className='text-disabled font-extrabold text-2xl'>Accuracy</h4>
                        <h1 className='text-primary text-7xl font-extrabold'>{result?.accuracy}%</h1>
                    </div>
                    <div className='flex flex-col items-center w-full'>
                        <h4 className='text-disabled font-extrabold text-2xl'>Time</h4>
                        <h1 className='text-primary text-7xl font-extrabold'>{result?.duration}s</h1>
                    </div>
                </div>
                <div className='h-full'>
                    <div className='flex flex-col gap-2'>
                        <div className='flex items-center gap-3'>
                            <span className='w-4 h-4 bg-error rounded-full' />
                            <p className='text-lg'>Wrong Word | {result?.wrongWords?.length}</p>
                        </div>
                        <div className='flex items-center gap-3'>
                            <span className='w-4 h-4 bg-warning rounded-full' />
                            <p className='text-lg'>Backspace | {result?.backspaceCount}</p>
                        </div>
                        <div className='flex items-center gap-3'>
                            <span className='w-4 h-4 bg-information rounded-full' />
                            <p className='text-lg'>Missed | 3</p>
                        </div>
                    </div>
                </div>
                <div className='h-full flex flex-col gap-8'>
                    <div className='flex flex-col gap-3'>
                        <TimelineBar result={result} timeline={timeline} totalTime={30} />
                    </div>
                    <div className='flex px-3 items-center justify-between'>
                        <div className='flex flex-col items-center'>
                            <h5 className='text-disabled'>Total Words</h5>
                            <p className='text-primary text-xl font-extrabold'>{result?.netWPM}</p>
                        </div>
                        <div className='flex flex-col items-center'>
                            <h5 className='text-disabled'>RAW WPM</h5>
                            <p className='text-primary text-xl font-extrabold'>{result?.rawWPM}</p>
                        </div>
                        <div className='flex flex-col items-center'>
                            <h5 className='text-disabled'>Correct Word</h5>
                            <p className='text-primary text-xl font-extrabold'>{result?.correctWords?.length}</p>
                        </div>
                        <div className='flex flex-col items-center'>
                            <h5 className='text-disabled'>Keystrokes</h5>
                            <p className='text-primary text-xl font-extrabold'>{result?.keystrokes?.length}</p>
                        </div>
                    </div>
                </div>
                <div className='h-full flex justify-center'>
                    <Tooltip title="Test Again" placement='top'>
                        <RefreshIcon onClick={() => redirect('/')} className='w-8 h-8 cursor-pointer' />
                    </Tooltip>
                </div>
            </div>
        </PageLayout>
    )
}

export default TestResult