'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { AppDispatch, RootState } from '@/store/store'
import {
    startTest,
    stopTest,
    recordChar,
    resetTest,
    calculateResult,
    recordKeyPress,
    completeTest,
    backspacePressed,
    recordKeystroke,
    recordCorrectWord,
    recordWrongWord,
    setTestSessionId,
} from '@/slices/testSlice'
import { Tooltip } from 'antd'
import { encryptData } from '@/lib/encryption.server'
import { redirect } from 'next/navigation'
import { generateSentence } from './utils/generateSentence'
import { saveTestResult } from '@/slices/testThunk'
import { getWords } from './snaps/words/getWords'
import { Difficulty, Language } from './snaps/words/languages/en/easy'
import { setActiveMenu } from '@/slices/featuresSelectorSlice'
import { FaRedoAlt } from 'react-icons/fa'
import { getSocket } from '@/lib/socket'
import { addTimelinePoint } from '@/slices/challengeResultSlice'
import { clearIncomingMatch, stopRunningChallenge } from '@/slices/challengeSlice'
import { KEYBOARD_ROWS, LANGUAGE_CONFIGS, type KeyboardCode } from '@/app/(public)/practice/component/language-configs'
import axiosInstance from '@/lib/axios'
import { buildCustomLines } from './utils/customText'

interface TypedChar {
    char: string
    status: 'correct' | 'wrong' | 'pending'
    typed?: any
}
interface LineBuffer {
    text: string
    visibleText?: string
    chars?: TypedChar[] // present only for split lines
}

const splitLine = (line: string): TypedChar[] =>
    Array.from(line).map(char => ({
        char,
        status: 'pending',
    }))

const isCombiningCharacter = (char: string) =>
    /\p{Mark}/u.test(char) || char === '्'

const KEYBOARD_CODES = new Set<KeyboardCode>(KEYBOARD_ROWS.flat())

const Thanos = () => {

    const dispatch = useDispatch<AppDispatch>()
    const hasStartedRef = useRef(false)
    const runStartedAtRef = useRef<number | null>(null)

    const test = useSelector((state: RootState) => state.test)
    const { challengeActive, matchId, matchStarted } = useSelector(
        (state: RootState) => state.challenge
    )
    const { isLoggedInUser } = useSelector(
        (state: RootState) => state.auth
    )

    const socket = getSocket()

    useEffect(() => {
        if (!challengeActive || !matchStarted || !matchId) return
        // if (!test.isRunning) return

        const interval = setInterval(() => {
            const {
                // totalWordsTyped,
                accuracy,
                netWPM,
            } = testRef.current

            if (!testRef.current.isRunning) return

            socket.emit('match:progress', {
                matchId,
                progress: {
                    // words: totalWordsTyped,
                    accuracy: Number(accuracy.toFixed(2)),
                    netWPM: Number(netWPM.toFixed(2)),
                },
            })

            // 👇 ADD THIS
            dispatch(addTimelinePoint({
                time: Date.now(),
                userId: isLoggedInUser?._id, // from auth
                netWPM,
                accuracy,
            }))
        }, 300) // ✅ throttle

        return () => clearInterval(interval)
    }, [challengeActive, dispatch, isLoggedInUser?._id, matchId, matchStarted, socket])

    const testRef = useRef(test)

    const activeWordMistakeRef = useRef<{
        start: number
        end: number
        word: string
        wrongLetters: {
            index: number
            expected: string
            typed: string
        }[]
        saved: boolean
    } | null>(null)

    const { selected } = useSelector((state: RootState) => state.features)
    const customText = selected.customText

    const language = (selected.language || 'en') as Language
    const difficulty = selected.difficulty || 'easy'
    const maxWordsPerLine = language === 'hi' ? 13 : 10
    const maxCharsPerLine = language === 'hi' ? 100 : 80
    const languageFontClass = LANGUAGE_CONFIGS[language].fontClass
    const languageConfig = LANGUAGE_CONFIGS[language]

    const sentenceListPool = useMemo(
        () => getWords(language, difficulty as Difficulty),
        [difficulty, language]
    )

    const customLines = useMemo(
        () => buildCustomLines(customText || '', maxCharsPerLine),
        [customText, maxCharsPerLine]
    )

    const buildSentence = useCallback(() =>
        generateSentence(sentenceListPool, {
            maxWords: maxWordsPerLine,
            maxChars: maxCharsPerLine,
            category: selected.category,
            content: selected.content,
        }), [maxCharsPerLine, maxWordsPerLine, selected.category, selected.content, sentenceListPool])

    const buildBuffer = useCallback((customStartIndex = 0): LineBuffer[] => {
        const getLine = (offset: number) => customLines.length > 0
            ? customLines[customStartIndex + offset] || ''
            : buildSentence()

        const first = getLine(0)
        const second = getLine(1)
        const third = getLine(2)

        return [
            { text: first, chars: splitLine(first) },
            { text: second, chars: splitLine(second) },
            { text: third },
        ]
    }, [buildSentence, customLines])

    const getRenderableChars = (chars: TypedChar[]) => {
        if (language !== 'hi') {
            return chars.map((item, index) => ({
                text: item.char,
                indices: [index],
                parts: [item],
            }))
        }

        const renderItems: {
            text: string
            indices: number[]
            parts: TypedChar[]
        }[] = []

        chars.forEach((item, index) => {
            const previousItem = renderItems[renderItems.length - 1]

            if (previousItem && isCombiningCharacter(item.char)) {
                previousItem.text += item.char
                previousItem.indices.push(index)
                previousItem.parts.push(item)
                return
            }

            renderItems.push({
                text: item.char,
                indices: [index],
                parts: [item],
            })
        })

        return renderItems
    }


    // const [lines, setLines] = useState<string[]>(() => [
    //     generateSentence(sentenceListPool, { maxWords: 10, maxChars: 80, category: selected.category, content: selected.content }),
    //     generateSentence(sentenceListPool, { maxWords: 10, maxChars: 80, category: selected.category, content: selected.content }),
    // ])

    const [charIndex, setCharIndex] = useState(0)
    // const [isAnimating, setIsAnimating] = useState(false)
    // const [offsetY, setOffsetY] = useState(0)
    const [remainingTime, setRemainingTime] = useState<number>(test.duration)
    const [customIndex, setCustomIndex] = useState(0)
    const [buffer, setBuffer] = useState<LineBuffer[]>(() => buildBuffer())
    // const currentLine = lines[0]

    /* Init typed chars */
    // useEffect(() => {
    //     if (!currentLine) return
    //     setTypedChars(
    //         currentLine.split('').map((char) => ({
    //             char,
    //             status: 'pending',
    //         }))
    //     )
    //     setCharIndex(0)
    // }, [currentLine])


    useEffect(() => {
        testRef.current = test
        if (test.startedAt) runStartedAtRef.current = test.startedAt
    }, [test])

    // const getWordRange = (index: number) => {
    //     let start = index
    //     let end = index

    //     while (start > 0 && typedChars[start - 1]?.char !== ' ') start--
    //     while (end < typedChars.length && typedChars[end]?.char !== ' ') end++

    //     return { start, end: end - 1 }
    // }

    const getWordRange = useCallback((index: number) => {
        const chars = buffer[0].chars!

        let start = index
        let end = index

        while (start > 0 && chars[start - 1].char !== ' ') start--
        while (end < chars.length && chars[end].char !== ' ') end++

        return { start, end: end - 1 }
    }, [buffer])


    const finalizeWordIfNeeded = useCallback(() => {
        const wordData = activeWordMistakeRef.current
        if (!wordData || wordData.saved) return

        if (wordData.wrongLetters.length > 0) {
            dispatch(recordWrongWord({
                word: wordData.word,
                startIndex: wordData.start,
                endIndex: wordData.end,
                wrongLetters: wordData.wrongLetters,
            }))
        }

        wordData.saved = true
    }, [dispatch])

    const getTypedValue = useCallback((event: KeyboardEvent) => {
        if (!KEYBOARD_CODES.has(event.code as KeyboardCode)) {
            return event.key
        }

        const isAlternateLayerActive =
            language === 'hi'
                ? event.getModifierState('CapsLock') || event.shiftKey
                : event.getModifierState('CapsLock') !== event.shiftKey

        const activeLayer = isAlternateLayerActive
            ? languageConfig.layers.shift
            : languageConfig.layers.default

        return activeLayer[event.code as KeyboardCode] || event.key
    }, [language, languageConfig.layers.default, languageConfig.layers.shift])

    useEffect(() => {
        if (!test.isRunning) return
        dispatch(calculateResult())
    }, [
        test.totalCharsServed,
        test.correctChars,
        test.wrongChars,
        test.isRunning,
        dispatch,
    ])

    const finalizeTest = useCallback((elapsedSeconds: number) => {
        dispatch(stopTest())
        socket.emit('presence:free')
        dispatch(clearIncomingMatch())
        dispatch(stopRunningChallenge())

        dispatch(completeTest())

        if (!challengeActive) {

            // 🔵 GOOGLE ANALYTICS
            if (window.dataLayer) {
                window.dataLayer.push({
                    event: 'trigger_unique_event',
                    user_id: isLoggedInUser?._id, // Optional: for cross-device tracking
                    wpm: testRef.current.netWPM,
                    accuracy: testRef.current.accuracy
                });
            }

            dispatch(calculateResult())

            const latestTest = {
                ...testRef.current,
                duration: elapsedSeconds, // ✅ overwrite duration
                actualDuration: elapsedSeconds, // optional but recommended
                isCompleted: true,
                selectedOption: selected,
            }

            const enc = encryptData(latestTest as any)
            sessionStorage.setItem('r', JSON.stringify(enc))
            dispatch(setActiveMenu(null))
            redirect('/test-result')
            return
        }

        socket.emit('match:complete', {
            matchId,
            stats: {
                netWPM: testRef.current.netWPM,
                accuracy: testRef.current.accuracy,
                correctChars: testRef.current.correctChars,
                wrongChars: testRef.current.wrongChars,
            },
        })

        redirect('/challenge-result')
    }, [challengeActive, dispatch, isLoggedInUser?._id, matchId, selected, socket])

    /* Keyboard handler */
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            const target = e.target as HTMLElement

            // 🚫 Ignore typing inside inputs, textareas, or editable elements
            if (
                target.tagName === 'INPUT' ||
                target.tagName === 'TEXTAREA' ||
                target.isContentEditable
            ) {
                return
            }
            // ⛔ Stop test on ESC if already started
            if (e.key === 'Escape' && test.isRunning) {
                dispatch(calculateResult())
                dispatch(stopTest())
                dispatch(clearIncomingMatch())
                dispatch(stopRunningChallenge())

                hasStartedRef.current = true // prevent auto-restart

                if (test && Object.keys(test).length > 0) {
                    dispatch(saveTestResult({ ...test, isCompleted: false }))
                }
                socket.emit('presence:free')
                socket.disconnect()
                return
            }

            // ❌ Block input after test ends
            if (!test.isRunning && hasStartedRef.current) return
            const typedValue = getTypedValue(e)

            const isTypingKey =
                typedValue.length === 1 &&
                e.key.trim().length > 0 &&
                !e.ctrlKey &&
                !e.metaKey &&
                !e.altKey

            // ✅ Start test only once
            if (!test.isRunning && !hasStartedRef.current && isTypingKey
            ) {
                runStartedAtRef.current = Date.now()
                dispatch(startTest())
                if (!challengeActive) {
                    axiosInstance.post('/api/test/session', {
                        mode: 'time',
                        duration: test.duration,
                    }).then((response) => {
                        dispatch(setTestSessionId(response.data.testSessionId))
                    }).catch(() => {
                        dispatch(setTestSessionId(null))
                    })
                }
                socket.emit('presence:busy')

                sessionStorage.removeItem('r')
                sessionStorage.removeItem('s')
                localStorage.removeItem('s')
                setRemainingTime(test.duration)
                dispatch(setActiveMenu(null))
                hasStartedRef.current = true
            }

            dispatch(recordKeyPress())
            // if (isAnimating) return

            if (e.key === 'Backspace') {
                if (charIndex === 0) return
                dispatch(backspacePressed()) // ✅ STORE IN REDUX
                dispatch(
                    recordKeystroke({
                        key: 'Backspace',
                        type: 'backspace',
                        index: charIndex - 1,
                    })
                )
                setBuffer(prev => {
                    const copy = [...prev]
                    const chars = [...copy[0].chars!]
                    chars[charIndex - 1].status = 'pending'
                    copy[0] = { ...copy[0], chars }
                    return copy
                })

                setCharIndex((prev) => prev - 1)
                return
            }

            if (typedValue.length !== 1) return
            const activeChars = buffer[0].chars!

            if (e.key === ' ' && charIndex >= activeChars.length) {
                finalizeWordIfNeeded()
                activeWordMistakeRef.current = null

                setBuffer(prev => {
                    const newThird = buildSentence()

                    return [
                        prev[1], // 2nd becomes 1st
                        { text: prev[2].text, chars: splitLine(prev[2].text) }, // 3rd becomes 2nd
                        { text: newThird }, // New 3rd
                    ]
                })
                setCharIndex(0)

                return // Exit after swapping
            }

            if (charIndex >= activeChars.length) return
            if (typedValue.length !== 1) return
            // if (charIndex >= typedChars.length) return

            // const expected = typedChars[charIndex].char
            const expected = activeChars[charIndex].char

            const isCharCorrect = typedValue === expected
            // ❌ Wrong character → accumulate into active word
            if (!isCharCorrect) {
                const { start, end } = getWordRange(charIndex)
                const chars = buffer[0].chars!

                // Initialize new word buffer if needed
                if (
                    !activeWordMistakeRef.current ||
                    activeWordMistakeRef.current.start !== start
                ) {
                    activeWordMistakeRef.current = {
                        start,
                        end,
                        // word: typedChars.slice(start, end + 1).map(c => c.char).join(''),
                        word: chars.slice(start, end + 1).map(c => c.char).join(''),
                        wrongLetters: [],
                        saved: false,
                    }
                }

                const relativeIndex = charIndex - start
                // const chars = buffer[0].chars!

                // Avoid duplicate letter entries
                if (
                    !activeWordMistakeRef.current.wrongLetters.some(
                        l => l.index === relativeIndex
                    )
                ) {
                    activeWordMistakeRef.current.wrongLetters.push({
                        index: relativeIndex,
                        expected: chars[charIndex].char,
                        typed: typedValue,
                    })
                }
            }

            dispatch(
                recordKeystroke({
                    key: typedValue,
                    type: 'char',
                    correct: isCharCorrect,
                    index: charIndex,
                })
            )
            // setTypedChars((prev) => {
            //     const copy = [...prev]
            //     copy[charIndex] = {
            //         ...copy[charIndex],
            //         status: isCharCorrect ? 'correct' : 'wrong',
            //         typed: e.key,
            //     }
            //     return copy
            // })
            setBuffer(prev => {
                const copy = [...prev]
                const chars = [...copy[0].chars!]

                chars[charIndex] = {
                    ...chars[charIndex],
                    status: isCharCorrect ? 'correct' : 'wrong',
                    typed: typedValue,
                }

                copy[0] = { ...copy[0], chars }
                return copy
            })

            // ✅ WORD COMPLETION LOGIC (NO SPACE REQUIRED)
            // const isWordEnd =
            //     typedChars[charIndex + 1]?.char === ' ' ||
            //     charIndex + 1 === typedChars.length

            const chars = buffer[0].chars!
            const isWordEnd =
                chars[charIndex + 1]?.char === ' ' ||
                charIndex + 1 === chars.length

            if (isWordEnd) {
                const { start, end } = getWordRange(charIndex)

                // const word = typedChars
                //     .slice(start, end + 1)
                //     .map(c => c.char)
                //     .join('')
                const chars = buffer[0].chars!
                const word = chars.slice(start, end + 1).map(c => c.char).join('')

                // ❌ wrong word (already tracked mistakes)
                if (activeWordMistakeRef.current) {
                    finalizeWordIfNeeded()
                }
                // ✅ correct word (no mistakes ever)
                else {
                    dispatch(recordCorrectWord({
                        word,
                        startIndex: start,
                        endIndex: end,
                    }))
                }

                activeWordMistakeRef.current = null
            }

            dispatch(recordChar(isCharCorrect ? 'correct' : 'wrong'))

            const nextIndex = charIndex + 1
            setCharIndex(nextIndex)

            /* Line completed */
            if (nextIndex === buffer[0].chars!.length) {
                // if (nextIndex === typedChars.length) {

                finalizeWordIfNeeded()
                activeWordMistakeRef.current = null

                // dispatch(completedLine())

                // setBuffer(prev => {
                //     const newThird = generateSentence(sentenceListPool, {
                //         maxWords: 10,
                //         maxChars: 80,
                //         category: selected.category,
                //         content: selected.content,
                //     })

                //     return [
                //         prev[1], // 👈 already split → becomes active
                //         { text: prev[2].text, chars: splitLine(prev[2].text) }, // split NOW
                //         { text: newThird }, // string only
                //     ]
                // })
                // setCharIndex(0)

                if (customLines.length > 0) {
                    const nextCustomIndex = customIndex + 1

                    if (nextCustomIndex >= customLines.length) {
                        const elapsed = Math.max(
                            (Date.now() - (runStartedAtRef.current || Date.now())) / 1000,
                            0.01,
                        )

                        finalizeTest(Number(elapsed.toFixed(2)))
                        return
                    }

                    setCustomIndex(nextCustomIndex)
                    setBuffer(buildBuffer(nextCustomIndex))
                    setCharIndex(0)

                    return
                }

                // 🔵 NORMAL MODE
                // setIsAnimating(true)
                // setOffsetY(-LINE_HEIGHT)

                // setTimeout(() => {
                //     setLines((prev) => [
                //         prev[1],
                //         generateSentence(sentenceListPool, { maxWords: 10, maxChars: 80, category: selected.category, content: selected.content }),
                //     ])
                //     // setOffsetY(0)
                //     // setIsAnimating(false)
                // }, 1)
            }

        }

        window.addEventListener('keydown', handleKeyDown)
        return () => window.removeEventListener('keydown', handleKeyDown)
    }, [
        buffer,
        buildBuffer,
        buildSentence,
        challengeActive,
        charIndex,
        customIndex,
        customLines.length,
        dispatch,
        finalizeTest,
        finalizeWordIfNeeded,
        getTypedValue,
        getWordRange,
        socket,
        test,
    ])

    /* Timer */
    useEffect(() => {
        if (!test.isRunning || !test.startedAt) return
        const startedAt = test.startedAt // 👈 capture once

        const interval = setInterval(() => {
            const elapsed = (Date.now() - startedAt) / 1000
            const remaining = Math.max(test.duration - elapsed, 0)

            setRemainingTime(remaining)

            if (remaining <= 0) {
                // dispatch(completeTest())
                // dispatch(calculateResult())

                // dispatch(stopTest())
                // const latestTest = testRef.current // ✅ ALWAYS LATEST

                // const enc = encryptData(latestTest as any)
                // sessionStorage.setItem('r', JSON.stringify(enc))
                // redirect('/test-result')
                finalizeTest(test.duration)

            }
        }, 10)

        return () => clearInterval(interval)
    }, [finalizeTest, test.duration, test.isRunning, test.startedAt])

    useEffect(() => {
        if (!test.isRunning) {
            setRemainingTime(test.duration)
        }
    }, [test.duration, test.isRunning])

    useEffect(() => {
        if (!test.isRunning && test.startedAt === null) {
            hasStartedRef.current = false
            runStartedAtRef.current = null
        }
    }, [test.isRunning, test.startedAt])

    useEffect(() => {
        if (!customText) return

        setCustomIndex(0)
        setCharIndex(0)
        setBuffer(buildBuffer(0))
        hasStartedRef.current = false
    }, [buildBuffer, customText])

    useEffect(() => {
        if (customText) return
        if (sentenceListPool.length < 2) return

        // setLines([
        //     generateSentence(sentenceListPool, {
        //         category: selected.category,
        //         content: selected.content,
        //         maxWords: 10,
        //         maxChars: 80,
        //     }),
        //     generateSentence(sentenceListPool, {
        //         category: selected.category,
        //         content: selected.content,
        //         maxWords: 10,
        //         maxChars: 80,
        //     }),
        // ])
        // setTypedChars([])
        setCharIndex(0)
        // setOffsetY(0)
        // setIsAnimating(false)
        hasStartedRef.current = false

        setBuffer(buildBuffer())
    }, [buildBuffer, customText, sentenceListPool.length])

    const handleReset = () => {
        dispatch(resetTest())

        hasStartedRef.current = false
        runStartedAtRef.current = null
        // setTypedChars([])
        setRemainingTime(test.duration)
        setCharIndex(0)
        setCustomIndex(0)
        activeWordMistakeRef.current = null
        // setIsAnimating(false)
        // setOffsetY(0)

        // setLines([
        //     generateSentence(sentenceListPool, { maxWords: 10, maxChars: 80, category: selected.category, content: selected.content }),
        //     generateSentence(sentenceListPool, { maxWords: 10, maxChars: 80, category: selected.category, content: selected.content }),
        // ])
        setBuffer(buildBuffer(0))
    }
    // const measureCanvas = document.createElement('canvas')
    // const ctx = measureCanvas.getContext('2d')!

    const canvasRef = useRef<HTMLCanvasElement | null>(null)
    const ctxRef = useRef<CanvasRenderingContext2D | null>(null)

    useEffect(() => {
        canvasRef.current = document.createElement('canvas')
        ctxRef.current = canvasRef.current.getContext('2d')

        const handleUnload = () => {
            socket.emit('presence:free')
            socket.disconnect()
        }

        window.addEventListener('beforeunload', handleUnload)
        return () => window.removeEventListener('beforeunload', handleUnload)
    }, [socket])

    const lineRef = useRef<HTMLDivElement>(null)

    function getVisibleWordCount(
        text: string,
        containerWidth: number
    ) {
        const ctx = ctxRef.current
        if (!ctx || !lineRef.current) return 0

        const style = window.getComputedStyle(lineRef.current)

        ctx.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`

        const words = text.split(' ')
        let usedWidth = 0
        let count = 0

        for (let i = 0; i < words.length; i++) {
            const chunk = i === 0 ? words[i] : ' ' + words[i]

            const w = ctx.measureText(chunk).width

            if (usedWidth + w > containerWidth) {
                // always allow at least 1 word
                return count === 0 ? 1 : count
            }

            usedWidth += w
            count++
        }

        return count
    }

    const activeLineText = buffer[0]?.text || ''

    useEffect(() => {
        const handleResize = () => {
            if (!lineRef.current) return

            const width = lineRef.current.clientWidth
            const fullText = activeLineText

            if (customText) {
                setBuffer(prev => {
                    const copy = [...prev]
                    copy[0] = { ...copy[0], visibleText: fullText, chars: splitLine(fullText) }
                    return copy
                })
                return
            }

            const wordCount = getVisibleWordCount(fullText, width)

            const visibleText = fullText
                .split(' ')
                .slice(0, wordCount)
                .join(' ')

            setBuffer(prev => {
                const copy = [...prev]
                copy[0] = {
                    ...copy[0],
                    visibleText,
                    chars: splitLine(visibleText),
                }
                return copy
            })
        }

        handleResize()
        window.addEventListener('resize', handleResize)
        return () => window.removeEventListener('resize', handleResize)
    }, [activeLineText, customText])

    if (sentenceListPool.length === 0) {
        return (
            <div className="text-red-500">
                No sentences available for selected filters
            </div>
        )
    }

    return (
        <section className="flex z-1 flex-col w-full justify-center">
            <h1 className='text-5xl text-white w-fit mx-auto my-10'>{remainingTime.toFixed(0)}<span className='font-extralight text-[25px] ml-1'>s</span></h1>
            <div className={`w-full flex p-1 flex-col  justify-center items-center gap-20 mx-auto overflow-hidden transition-transform duration-300 ease-in-out ${test.isRunning ? 'scale-[1.1]' : 'scale-100'}`}>
                <div className={`p-2 `}>
                    <div
                        className="w-full flex flex-col gap-3 max-sm:gap-0 p-1">
                        {/* CURRENT LINE */}
                        <h1 ref={lineRef} className={`${customText ? 'min-h-10' : 'h-10 max-sm:h-8'} justify-center flex flex-wrap text-3xl max-sm:text-xl ${language === 'hi' ? languageFontClass : 'font-mono'}`}>
                            {/* {typedChars.map((item, index) => {
                                let color = 'text-gray-500 mb-2'
                                if (item.status === 'correct') color = 'text-white'
                                if (item.status === 'wrong') color = 'text-red-500'

                                return (
                                    <span
                                        key={index}
                                        className={`${color} ${index === charIndex ? 'cursor-blink' : ''
                                            }`}
                                    >
                                        {item.char === ' ' ? '\u00A0' : item.char}
                                    </span>
                                )
                            })} */}
                            {getRenderableChars(buffer[0].chars!).map((item) => {
                                const typedStatuses = item.parts
                                    .filter((part) => part.status !== 'pending')
                                    .map((part) => part.status)

                                let color = 'text-gray-500'

                                if (typedStatuses.length === item.parts.length && typedStatuses.every((status) => status === 'correct')) {
                                    color = 'text-white transition-all duration-400'
                                } else if (typedStatuses.length > 0 && typedStatuses[typedStatuses.length - 1] === 'wrong') {
                                    color = 'text-red-500 transition-all duration-200'
                                }

                                return (
                                    <span
                                        key={item.indices[0]}
                                        className={`${color} transition-all ${item.indices.includes(charIndex) ? 'cursor-blink' : ''}`}
                                    >
                                        {item.text === ' ' ? '\u00A0' : item.text}
                                    </span>
                                )
                            })}
                        </h1>

                        {/* NEXT LINE */}
                        <h1 className={`h-10 max-sm:h-8 w-full overflow-hidden text-center text-3xl max-sm:text-xl text-gray-500 ${language === 'hi' ? languageFontClass : 'font-mono'}`}>
                            {/* {lines[1]} */}
                            {buffer[1].text}
                        </h1>
                    </div>
                </div>
                {
                    !matchStarted && (
                        <Tooltip title="Reload Test" placement='top'>
                            <button
                                type="button"
                                aria-label="Reload test"
                                onClick={handleReset}
                                className="rounded p-2 text-secondary transition-colors hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
                            >
                                <FaRedoAlt aria-hidden="true" />
                            </button>
                        </Tooltip>
                    )
                }

            </div>
        </section>
    )
}

export default Thanos
