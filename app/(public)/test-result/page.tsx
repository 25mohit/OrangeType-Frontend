'use client'
import PageLayout from '@/app/Layout/PageLayout'
import { OrangeTypeLogo } from '../../icons'
import { Dropdown, MenuProps, Tooltip } from 'antd'
import { useEffect, useRef, useState } from 'react'
import { decryptData, encryptData } from '@/lib/encryption.server'
import { useRouter } from 'next/navigation'
import { TestState } from '@/slices/testSlice'
import { useDispatch, useSelector } from 'react-redux'
import { AppDispatch, RootState } from '@/store/store'
import { saveTestResult } from '@/slices/testThunk'
import TimelineBar from './components/TimelineBar'
import { checkLoginStatus } from '@/lib/function'
import LoginPopup from './components/LoginPopup'
import { AnimatePresence } from 'framer-motion'
import * as htmlToImage from 'html-to-image'
// import type { Options } from 'html-to-image'
import ResultGraph from './components/ResultGraph'
import { exportResultPDF } from '@/app/components/Utils/Funcitons'
import { FaRedoAlt } from 'react-icons/fa'

const MAX_KEYSTROKES = 30;
type HtmlToImageOptions =
    Parameters<typeof htmlToImage.toPng>[1] & {
        onClone?: (clonedDocument: Document) => void
    }

const TestResult = () => {
    const router = useRouter()
    const screenshotRef = useRef<HTMLDivElement>(null)
    // const [isCapturing, setIsCapturing] = useState(false)

    const [result, setResult] = useState<TestState | null>(null)
    const [isUserLoggedIn, setisUserLoggedIn] = useState(false)
    const [showLoginPopup, setShowLoginPopup] = useState(false)

    const dispatch = useDispatch<AppDispatch>();
    // const { saveLoading, testSaveRes, saveError } = useSelector((state: RootState) => state.testThunk);

    useEffect(() => {
        const checkAuth = async () => {
            const data = await checkLoginStatus()

            if (!data?.isLoggedIn) {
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

    useEffect(() => {
        if (!result || Object.keys(result).length === 0) return

        const rawSession = sessionStorage.getItem('s')
        const rawLocal = localStorage.getItem('s')

        // ✅ FIRST TIME: storage missing → save + dispatch
        if (!rawSession || !rawLocal) {

            const encrypted = JSON.stringify(encryptData({ s: true }))
            sessionStorage.setItem('s', encrypted)
            localStorage.setItem('s', encrypted)

            dispatch(saveTestResult(result))
            return
        }

    }, [result, dispatch])



    const formatDateTime = () => {
        const d = new Date()

        const date = d.toLocaleDateString('en-GB', {
            day: '2-digit',
            month: 'short',
            year: 'numeric',
        })

        const time = d.toLocaleTimeString('en-US', {
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            hour12: true,
        })

        return `${date}, ${time}`
    }

    const takeScreenshot = async () => {
        if (!screenshotRef.current) return

        const branding = screenshotRef.current.querySelector(
            '#screenshot-branding'
        ) as HTMLElement | null

        const dateEl = screenshotRef.current.querySelector(
            '#screenshot-datetime'
        ) as HTMLElement | null

        try {
            // 🔰 Inject current date-time
            if (dateEl) {
                dateEl.textContent = formatDateTime()
            }
            // 🔰 SHOW branding (not visible to user due to microtask timing)
            if (branding) branding.style.display = 'flex'

            // push content down
            screenshotRef.current.style.paddingTop = '100px'

            // allow browser to paint (CRITICAL)
            await new Promise((r) => requestAnimationFrame(r))

            const dataUrl = await htmlToImage.toPng(screenshotRef.current, {
                backgroundColor: '#0b0b0b',
                pixelRatio: 2,
                cacheBust: true,
            })

            const link = document.createElement('a')
            link.download = `${formatDateTime()}-orangetype.png`
            link.href = dataUrl
            link.click()
        } catch (err) {
            console.error('Screenshot failed:', err)
            alert('Failed to generate image.')
        } finally {
            // 🔒 HIDE branding again
            if (branding) branding.style.display = 'none'
            screenshotRef.current.style.paddingTop = '0px'
        }
    }

    const exportResultToCSV = (result: TestState) => {
        if (!result) return

        const rows: string[][] = []

        // ===== SUMMARY =====
        rows.push(['SECTION', 'FIELD', 'VALUE'])
        rows.push(['SUMMARY', 'Net WPM', String(result.netWPM)])
        rows.push(['SUMMARY', 'Raw WPM', String(result.rawWPM)])
        rows.push(['SUMMARY', 'Accuracy', `${result.accuracy}%`])
        rows.push(['SUMMARY', 'Duration (s)', String(result.duration)])
        rows.push(['SUMMARY', 'Correct Words', String(result.correctWords.length)])
        rows.push(['SUMMARY', 'Wrong Words', String(result.wrongWords.length)])
        rows.push(['SUMMARY', 'Backspaces', String(result.backspaceCount)])
        rows.push([])

        // ===== CORRECT WORDS =====
        rows.push(['SECTION', 'WORD', 'TYPED_AT (s)'])
        result.correctWords.forEach((w) => {
            rows.push(['CORRECT_WORD', w.word, w.typedAt.toFixed(3)])
        })
        rows.push([])

        // ===== WRONG WORDS =====
        rows.push(['SECTION', 'WORD', 'TYPED_AT (s)', 'WRONG_LETTERS'])
        result.wrongWords.forEach((w) => {
            rows.push([
                'WRONG_WORD',
                w.word,
                w.typedAt.toFixed(3),
                (w.wrongLetters || [])
                    .map(
                        (wl) =>
                            `Expected- ${wl.expected} - Typed- ${wl.typed} @${wl.index}`
                    )
                    .join('|'),
            ])
        })

        const csvContent =
            'data:text/csv;charset=utf-8,' +
            rows.map((r) => r.join(',')).join('\n')

        const link = document.createElement('a')
        link.href = encodeURI(csvContent)
        link.download = `orangetype-full-result-${Date.now()}.csv`
        link.click()
    }

    const handlePDFExport = () => {
        if (!result) return

        exportResultPDF({
            result,
            generatedAt: formatDateTime()
        })
    }

    const exportMenu: MenuProps['items'] = [
        {
            key: 'download-png',
            label: 'Download PNG',
        },
        {
            key: 'export',
            label: 'Export as',
            children: [
                {
                    key: 'export-pdf',
                    label: 'PDF',
                },
                {
                    key: 'export-csv',
                    label: 'CSV',
                },
            ],
        },
    ]
    return (
        <PageLayout>
            {/* <MainLoading /> */}
            <div data-screenshot-root ref={screenshotRef} className={`relative w-full text-white min-h-[calc(100vh-6.5rem)] flex flex-col justify-between p-2 px-10 max-sm:px-5 xl:px-0`}>
                <div
                    id="screenshot-branding"
                    className="fixed mx-auto w-full top-0 left-0 h-16 max-w-7xl px-10 max-sm:px-5 hidden
             items-center justify-between 
              border-b border-white/10">
                    <div className="flex items-center gap-3">
                        <OrangeTypeLogo.OrangeTypeLogo className={`w-40 h-fit cursor-pointer`} />
                    </div>

                    <div className='flex flex-col items-end'>
                        <span className="text-sm tracking-wide text-white/80">orangetype.in</span>
                        <span className="text-xs text-white/50">Typing Test Result</span>
                        <span className="text-xs text-white/50" id="screenshot-datetime" />
                    </div>
                </div>
                <div className="h-full max-sm:my-4 flex min-w-4xl max-sm:gap-2 max-sm:justify-between max-lg:min-w-full gap-10 mx-auto">
                    <div className='flex flex-col items-center w-full'>
                        <h4 className='text-disabled font-normal text-xl max-sm:text-lg'>wpm</h4>
                        <h1 className='text-primary text-5xl max-sm:text-3xl font-bold'>{result?.netWPM}</h1>
                    </div>
                    <div className='flex flex-col items-center w-full'>
                        <h4 className='text-disabled font-normal text-xl max-sm:text-lg'>accuracy</h4>
                        <h1 className='text-primary text-5xl max-sm:text-3xl font-bold'>{result?.accuracy}%</h1>
                    </div>
                    <div className='flex flex-col items-center w-full'>
                        <h4 className='text-disabled font-normal text-xl max-sm:text-lg'>time</h4>
                        <h1 className='text-primary text-5xl max-sm:text-3xl font-bold'>{result?.duration}s</h1>
                    </div>
                </div>
                <div className='flex max-sm:my-2 justify-center items-center text-sm max-sm:text-xs mt-4 text-secondary gap-8'>
                    <h2>language : {result?.selectedOption?.language === 'hi' ? 'hindi' : 'english'}</h2>
                    <h2>difficulty : {result?.selectedOption?.difficulty}</h2>
                    {result?.selectedOption?.category && <h2>category : {result?.selectedOption?.category}</h2>}
                    {result?.selectedOption?.content && result.selectedOption.content.length > 0 && <h2 className='capitalize'>content : {result.selectedOption.content.join(', ')}</h2>}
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
                <div className='flex flex-col gap-3 max-sm:mt-4'>
                    <div className='h-full flex flex-col gap-8'>
                        {/* <div className='flex flex-col gap-3'>
                        {result && <TimelineBar result={result} totalTime={30} />}
                    </div> */}
                        <div className='flex px-3 flex-wrap items-center max-sm:justify-left justify-between'>
                            <div className='flex flex-col items-center'>
                                <h5 className='text-disabled max-sm:text-sm'>total words</h5>
                                <p className='text-primary text-xl max-sm:text-lg font-extrabold'>{(result?.correctWords?.length ?? 0) + (result?.wrongWords?.length ?? 0)}</p>
                            </div>
                            <div className='flex flex-col items-center'>
                                <h5 className='text-disabled max-sm:text-sm'>raw wpm</h5>
                                <p className='text-primary text-xl max-sm:text-lg font-extrabold'>{result?.rawWPM}</p>
                            </div>
                            <div className='flex flex-col items-center'>
                                <h5 className='text-disabled max-sm:text-sm'>correct words</h5>
                                <p className='text-primary text-xl max-sm:text-lg font-extrabold'>{result?.correctWords.length}</p>
                            </div>
                            <div className='flex flex-col items-center'>
                                <h5 className='text-disabled max-sm:text-sm'>wrong words</h5>
                                <p className='text-primary text-xl max-sm:text-lg font-extrabold'>{result?.wrongWords.length}</p>
                            </div>
                            {/* <div className='flex flex-col items-center'>
                            <h5 className='text-disabled max-sm:text-sm'>Correct Word</h5>
                            <Dropdown menu={{
                                items: correctWordItems, style: {
                                    maxHeight: 450,
                                    overflowY: 'auto',
                                }
                            }}>
                                <p className='text-primary text-xl max-sm:text-lg cursor-pointer font-extrabold'>{result?.correctWords?.length}</p>
                            </Dropdown>
                        </div> */}
                            <div className='flex flex-col items-center'>
                                <h5 className='text-disabled max-sm:text-sm'>keystrokes</h5>
                                <p className='text-primary text-xl max-sm:text-lg cursor-pointer font-extrabold'>
                                    {result?.keystrokes?.length}
                                </p>

                            </div>
                        </div>
                    </div>
                    <div className='h-full max-sm:mb-6 my-4 flex flex-col items-center justify-center gap-3'>

                            <Tooltip title="Test Again" placement="top">
                             <button
                                type="button"
                                aria-label="Test Again"
                                onClick={() => router.push('/')}
                                className="rounded-sm text-secondary hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                            >
                                <FaRedoAlt
                                    aria-hidden="true"
                                    className="text-lg"
                                />
                             </button>
                            </Tooltip>
                        <div className='text-sm max-sm:text-xs max-sm:flex-col max-sm:gap-1 flex gap-4 text-disabled'>
                            <Dropdown menu={{
                                items: exportMenu, onClick: ({ key }) => {
                                    if (key === 'download-png') {
                                        takeScreenshot()
                                    }

                                    if (key === 'export-pdf') {
                                        handlePDFExport()
                                    }

                                    if (key === 'export-csv') {
                                        exportResultToCSV(result!)
                                    }
                                }
                            }}>
                                <span className='cursor-pointer select-none'>export/ download result</span>
                            </Dropdown>
                            {/* <span>view result in detail</span> */}
                        </div>
                    </div>
                </div>
            </div>
            <AnimatePresence>
                {!isUserLoggedIn && showLoginPopup && <LoginPopup onClose={() => setShowLoginPopup(false)} />}
            </AnimatePresence>
        </PageLayout >
    )
}

export default TestResult
