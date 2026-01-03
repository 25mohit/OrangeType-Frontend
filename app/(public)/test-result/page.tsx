'use client'
import PageLayout from '@/app/Layout/PageLayout'
import { RefreshIcon } from '../../icons'
import { Dropdown, Tooltip } from 'antd'
import { useEffect, useRef, useState } from 'react'
import { decryptData } from '@/lib/encryption.server'
import { redirect } from 'next/navigation'
import { TestState } from '@/slices/testSlice'
import { useDispatch, useSelector } from 'react-redux'
import { AppDispatch, RootState } from '@/store/store'
import { saveTestResult } from '@/slices/testThunk'
import TimelineBar from './components/TimelineBar'
import { checkLoginStatus, isJwtExpired } from '@/lib/function'
import { logoutUser } from '@/slices/authSlice'
import LoginPopup from './components/LoginPopup'
import { AnimatePresence } from 'framer-motion'
import * as htmlToImage from 'html-to-image'
import ResultGraph from './components/ResultGraph'

const MAX_KEYSTROKES = 30;

const TestResult = () => {
    const screenshotRef = useRef<HTMLDivElement>(null)

    const [result, setResult] = useState<TestState | null>(null)
    const [isUserLoggedIn, setisUserLoggedIn] = useState(false)
    const [showLoginPopup, setShowLoginPopup] = useState(false)

    const dispatch = useDispatch<AppDispatch>();
    // const { saveLoading, testSaveRes, saveError } = useSelector((state: RootState) => state.testThunk);

    useEffect(() => {
        const checkAuth = async () => {
            const data = await checkLoginStatus()

            if (!data || !data.token) {
                setisUserLoggedIn(false)
                return
            }

            const expired = isJwtExpired(data.token)

            if (expired) {
                dispatch(logoutUser())
                setisUserLoggedIn(false)
                return
            }

            setisUserLoggedIn(true)
        }

        checkAuth()
    }, [dispatch])

    useEffect(() => {
        if (!isUserLoggedIn) {
            const timer = setTimeout(() => {
                setShowLoginPopup(true)
            }, 3000) // ⏱️ 3 seconds

            return () => clearTimeout(timer)
        }
    }, [isUserLoggedIn])

    useEffect(() => {
        const r = sessionStorage.getItem('r')
        if (!r) return          // handles null
        const parsed = JSON.parse(r)
        const d = decryptData<TestState>(parsed)
        if (d && Object.keys(d).length > 0) {
            setResult(d)
        }
    }, [])

    const correctWordItems =
        result?.correctWords?.map((w, index) => ({
            key: index.toString(),
            label: (
                <div className='flex justify-between w-35'>
                    <span className="text-gray-800 font-medium">
                        {w.word}
                    </span>
                    -
                    <span>{w.typedAt.toFixed(1)}s</span>
                </div>
            ),
        })) || []

    const keystrokesWords =
        result?.keystrokes
            ?.slice(0, MAX_KEYSTROKES)
            .map((k, index) => ({
                key: index.toString(),
                label: (
                    <div className='flex justify-between w-28'>
                        <span className="text-gray-800 font-medium">
                            {k.key}
                        </span>
                        <span>{k.time.toFixed(1)}s</span>
                    </div>
                ),
            })) || [];

    if (result?.keystrokes?.length || 0 > MAX_KEYSTROKES) {
        keystrokesWords.push({
            key: 'view-all',   // ✅ HERE is the key you asked about
            label: (
                <div className="text-primary text-sm text-center cursor-pointer">
                    View all keystrokes
                </div>
            ),
        });
    }

    useEffect(() => {
        if (result && Object.keys(result).length > 0) {
            dispatch(saveTestResult({ ...result, isCompleted: true }))
        }
    }, [result])

    const takeScreenshot = async () => {
        if (!screenshotRef.current) return

        const dataUrl = await htmlToImage.toPng(screenshotRef.current, {
            backgroundColor: '#0b0b0b', // match your dark theme
            pixelRatio: 2,              // HD output
        })

        const link = document.createElement('a')
        link.download = 'orangetype-result.png'
        link.href = dataUrl
        link.click()
    }

    console.log('result', result)
    return (
        <PageLayout>
            {/* <MainLoading /> */}
            <div ref={screenshotRef} className='text-white flex flex-col justify-between p-2 px-10 xl:px-0 '>
                <div className='h-full flex min-w-4xl gap-10 mx-auto'>
                    <div className='flex flex-col items-center w-full'>
                        <h4 className='text-disabled font-normal text-xl'>WPM</h4>
                        <h1 className='text-primary text-5xl font-bold'>{result?.netWPM}</h1>
                    </div>
                    <div className='flex flex-col items-center w-full'>
                        <h4 className='text-disabled font-normal text-xl'>Accuracy</h4>
                        <h1 className='text-primary text-5xl font-bold'>{result?.accuracy}%</h1>
                    </div>
                    <div className='flex flex-col items-center w-full'>
                        <h4 className='text-disabled font-normal text-xl'>Time</h4>
                        <h1 className='text-primary text-5xl font-bold'>{result?.duration}s</h1>
                    </div>
                </div>
                {/* <div className='h-full'>
                    <div className='flex flex-col gap-2'>
                        <div className='flex items-center gap-3'>
                            <span className='w-4 h-4 bg-error rounded-full' />
                            <p className='text-lg'>Wrong Word | {result?.wrongWords?.length}</p>
                        </div>
                        <div className='flex items-center gap-3'>
                            <span className='w-4 h-4 bg-warning rounded-full' />
                            <p className='text-lg'>Backspace | {result?.backspaceCount}</p>
                        </div>
                    </div>
                </div> */}
                {result && <ResultGraph result={result} />}
                <div className='flex flex-col gap-3'>
                    <div className='h-full flex flex-col gap-8'>
                        {/* <div className='flex flex-col gap-3'>
                        {result && <TimelineBar result={result} totalTime={30} />}
                    </div> */}
                        <div className='flex px-3 items-center justify-between'>
                            <div className='flex flex-col items-center'>
                                <h5 className='text-disabled'>Total Words</h5>
                                <p className='text-primary text-xl font-extrabold'>{result?.netWPM}</p>
                            </div>
                            <div className='flex flex-col items-center'>
                                <h5 className='text-disabled'>RAW WPM</h5>
                                <p className='text-primary text-xl font-extrabold'>{result?.rawWPM}</p>
                            </div>
                            {/* <div className='flex flex-col items-center'>
                            <h5 className='text-disabled'>Correct Word</h5>
                            <Dropdown menu={{
                                items: correctWordItems, style: {
                                    maxHeight: 450,
                                    overflowY: 'auto',
                                }
                            }}>
                                <p className='text-primary text-xl cursor-pointer font-extrabold'>{result?.correctWords?.length}</p>
                            </Dropdown>
                        </div> */}
                            <div className='flex flex-col items-center'>
                                <h5 className='text-disabled'>Keystrokes</h5>
                                <Dropdown
                                    menu={{
                                        items: keystrokesWords,
                                        onClick: ({ key }) => {
                                            if (key === 'view-all') {
                                                if (isUserLoggedIn) {
                                                    redirect('/user/statistics/view-all'); // 👈 your route
                                                } else {
                                                    setShowLoginPopup(true)
                                                }
                                            }
                                        },
                                        style: {
                                            maxHeight: 450,
                                            overflowY: 'auto',
                                        },
                                    }}
                                >
                                    <p className='text-primary text-xl cursor-pointer font-extrabold'>
                                        {result?.keystrokes?.length}
                                    </p>
                                    { }
                                </Dropdown>

                            </div>
                        </div>
                    </div>
                    <div className='h-full flex justify-center '>

                        <Tooltip title="Test Again" placement='top'>
                            <RefreshIcon onClick={() => redirect('/')} className='w-8 h-8 cursor-pointer' />
                        </Tooltip>
                    </div>
                </div>
            </div>
            <AnimatePresence>
                {!isUserLoggedIn && showLoginPopup && <LoginPopup onClose={() => setShowLoginPopup(false)} />}
            </AnimatePresence>
        </PageLayout>
    )
}

export default TestResult