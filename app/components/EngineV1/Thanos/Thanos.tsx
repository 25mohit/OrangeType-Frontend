'use client'

import { useEffect, useRef, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { AppDispatch, RootState } from '@/store/store'
import {
    startTest,
    stopTest,
    recordChar,
    completedLine,
    resetTest,
    calculateResult,
    recordKeyPress,
    completeTest,
    backspacePressed,
    recordKeystroke,
    recordCorrectWord,
    recordWrongWord,
} from '@/slices/testSlice'
import { Tooltip } from 'antd'
import { encryptData } from '@/lib/encryption.server'
import { redirect } from 'next/navigation'
import { generateSentence } from './utils/generateSentence'
import { saveTestResult } from '@/slices/testThunk'
import { RefreshIcon } from '../../icons'
// import { sentenceListPool1 as sentenceListPool } from './snaps/lang/sentenceListPool1'
import { getWords } from './snaps/words/getWords'
import { Difficulty } from './snaps/words/languages/en/easy'

interface TypedChar {
    char: string
    status: 'correct' | 'wrong' | 'pending'
    typed?: any
}

const LINE_HEIGHT = 40

const Thanos = () => {

    const dispatch = useDispatch<AppDispatch>()
    const hasStartedRef = useRef(false)
    const test = useSelector((state: RootState) => state.test)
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

    const language = 'en' // future user setting
    const difficulty = selected.difficulty || 'easy'

    const sentenceListPool = getWords(language, difficulty as Difficulty)
    
    const customLines = customText
    ? customText
    .split('\n')
    .map(l => l.trim())
    .filter(Boolean)
    : []
    
    // const sentenceListPool = sentenceListPool
    console.log('sentenceListPool', sentenceListPool, sentenceListPool, difficulty);

    const [lines, setLines] = useState<string[]>(() => [
        generateSentence(sentenceListPool, { maxWords: 10, maxChars: 80, category: selected.category, content: selected.content }),
        generateSentence(sentenceListPool, { maxWords: 10, maxChars: 80, category: selected.category, content: selected.content }),
    ])

    const [typedChars, setTypedChars] = useState<TypedChar[]>([])
    const [charIndex, setCharIndex] = useState(0)
    const [isAnimating, setIsAnimating] = useState(false)
    const [offsetY, setOffsetY] = useState(0)
    const [remainingTime, setRemainingTime] = useState<number>(test.duration)
    const [customIndex, setCustomIndex] = useState(0)

    const currentLine = lines[0]

    /* Init typed chars */
    useEffect(() => {
        if (!currentLine) return
        setTypedChars(
            currentLine.split('').map((char) => ({
                char,
                status: 'pending',
            }))
        )
        setCharIndex(0)
    }, [currentLine])

    useEffect(() => {
        testRef.current = test
    }, [test])

    const getWordRange = (index: number) => {
        let start = index
        let end = index

        while (start > 0 && typedChars[start - 1]?.char !== ' ') start--
        while (end < typedChars.length && typedChars[end]?.char !== ' ') end++

        return { start, end: end - 1 }
    }

    const finalizeWordIfNeeded = () => {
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
    }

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
    const finalizeTest = (elapsedSeconds: number) => {
        dispatch(completeTest())
        dispatch(calculateResult())

        dispatch(stopTest())

        const latestTest = {
            ...testRef.current,
            duration: elapsedSeconds, // ✅ overwrite duration
            actualDuration: elapsedSeconds, // optional but recommended
            isCompleted: true,
        }

        const enc = encryptData(latestTest as any)
        sessionStorage.setItem('r', JSON.stringify(enc))

        redirect('/test-result')
    }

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
                hasStartedRef.current = true // prevent auto-restart

                if (test && Object.keys(test).length > 0) {
                    dispatch(saveTestResult({ ...test, isCompleted: false }))
                }
                return
            }

            // ❌ Block input after test ends
            if (!test.isRunning && hasStartedRef.current) return
            const isAlphabetKey = (key: string) => /^[a-zA-Z]$/.test(key)

            // ✅ Start test only once
            if (!test.isRunning && !hasStartedRef.current && isAlphabetKey(e.key)
            ) {
                dispatch(startTest(test.duration))
                sessionStorage.removeItem('r')
                setRemainingTime(test.duration)
                hasStartedRef.current = true
            }

            dispatch(recordKeyPress())
            if (isAnimating) return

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
                setTypedChars((prev) => {
                    const copy = [...prev]
                    copy[charIndex - 1].status = 'pending'
                    return copy
                })
                setCharIndex((prev) => prev - 1)
                return
            }

            if (e.key.length !== 1) return
            if (charIndex >= typedChars.length) return

            const expected = typedChars[charIndex].char
            const isCharCorrect = e.key === expected
            // ❌ Wrong character → accumulate into active word
            if (!isCharCorrect) {
                const { start, end } = getWordRange(charIndex)

                // Initialize new word buffer if needed
                if (
                    !activeWordMistakeRef.current ||
                    activeWordMistakeRef.current.start !== start
                ) {
                    activeWordMistakeRef.current = {
                        start,
                        end,
                        word: typedChars.slice(start, end + 1).map(c => c.char).join(''),
                        wrongLetters: [],
                        saved: false,
                    }
                }

                const relativeIndex = charIndex - start

                // Avoid duplicate letter entries
                if (
                    !activeWordMistakeRef.current.wrongLetters.some(
                        l => l.index === relativeIndex
                    )
                ) {
                    activeWordMistakeRef.current.wrongLetters.push({
                        index: relativeIndex,
                        expected: typedChars[charIndex].char,
                        typed: e.key,
                    })
                }
            }

            dispatch(
                recordKeystroke({
                    key: e.key,
                    type: 'char',
                    correct: isCharCorrect,
                    index: charIndex,
                })
            )
            setTypedChars((prev) => {
                const copy = [...prev]
                copy[charIndex] = {
                    ...copy[charIndex],
                    status: isCharCorrect ? 'correct' : 'wrong',
                    typed: e.key,
                }
                return copy
            })
            // ✅ WORD COMPLETION LOGIC (NO SPACE REQUIRED)
            const isWordEnd =
                typedChars[charIndex + 1]?.char === ' ' ||
                charIndex + 1 === typedChars.length

            if (isWordEnd) {
                const { start, end } = getWordRange(charIndex)

                const word = typedChars
                    .slice(start, end + 1)
                    .map(c => c.char)
                    .join('')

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
            if (nextIndex === typedChars.length) {

                finalizeWordIfNeeded()
                activeWordMistakeRef.current = null

                dispatch(completedLine())

                // 🟣 CUSTOM MODE
                if (customLines.length > 0) {
                    const nextCustomIndex = customIndex + 1

                    // 🛑 CUSTOM TEXT FINISHED
                    if (nextCustomIndex >= customLines.length) {
                        // dispatch(completeTest())
                        // dispatch(calculateResult())
                        // dispatch(stopTest())
                        // return
                        const elapsed =
                            (Date.now() - test.startedAt!) / 1000

                        finalizeTest(Number(elapsed.toFixed(2)))
                        return
                    }

                    setIsAnimating(true)
                    setOffsetY(-LINE_HEIGHT)

                    setTimeout(() => {
                        setLines([
                            customLines[nextCustomIndex],
                            customLines[nextCustomIndex + 1] || '',
                        ])
                        setCustomIndex(nextCustomIndex)
                        setOffsetY(0)
                        setIsAnimating(false)
                    }, 400)

                    return
                }

                // 🔵 NORMAL MODE
                setIsAnimating(true)
                setOffsetY(-LINE_HEIGHT)

                setTimeout(() => {
                    setLines((prev) => [
                        prev[1],
                        generateSentence(sentenceListPool, { maxWords: 10, maxChars: 80, category: selected.category, content: selected.content }),
                    ])
                    setOffsetY(0)
                    setIsAnimating(false)
                }, 400)
            }

        }

        window.addEventListener('keydown', handleKeyDown)
        return () => window.removeEventListener('keydown', handleKeyDown)
    }, [
        charIndex,
        typedChars,
        isAnimating,
        sentenceListPool,
        selected.time,
        dispatch,
        test.isRunning,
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
        }, 200)

        return () => clearInterval(interval)
    }, [test.isRunning, test.startedAt, test.duration, dispatch])

    useEffect(() => {
        if (!test.isRunning) {
            setRemainingTime(test.duration)
        }
    }, [test.duration, test.isRunning])

    useEffect(() => {
        if (!customText) return

        setCustomIndex(0)
        setLines([customLines[0] || '', customLines[1] || ''])
        setTypedChars([])
        setCharIndex(0)
        hasStartedRef.current = false
    }, [customText])

    if (sentenceListPool.length === 0) {
        return (
            <div className="text-red-500">
                No sentences available for selected filters
            </div>
        )
    }

    useEffect(() => {
        if (sentenceListPool.length < 2) return

        setLines([
            generateSentence(sentenceListPool, {
                category: selected.category,
                content: selected.content,
                maxWords: 10,
                maxChars: 80,
            }),
            generateSentence(sentenceListPool, {
                category: selected.category,
                content: selected.content,
                maxWords: 10,
                maxChars: 80,
            }),
        ])
        setTypedChars([])
        setCharIndex(0)
        setOffsetY(0)
        setIsAnimating(false)
    }, [selected.category, selected.content, selected.difficulty])

    const filtered = sentenceListPool.filter((word) => {
        if (word.category === 'normal' && word.hasNumbers) {
            return word
        }
    })

    const handleReset = () => {
        dispatch(resetTest())

        hasStartedRef.current = false
        setTypedChars([])
        setRemainingTime(test.duration)
        setCharIndex(0)
        setIsAnimating(false)
        setOffsetY(0)

        setLines([
            generateSentence(sentenceListPool, { maxWords: 10, maxChars: 80, category: selected.category, content: selected.content }),
            generateSentence(sentenceListPool, { maxWords: 10, maxChars: 80, category: selected.category, content: selected.content }),
        ])
    }

    return (
        <section className="flex flex-col justify-center">
            <h1 className='text-5xl text-white w-fit mx-auto mb-10'>{remainingTime.toFixed(0)}<span className='font-extralight text-[25px] ml-1'>s</span></h1>
            <div className={`w-315 flex flex-col justify-center items-center gap-20 mx-auto overflow-hidden transition-transform duration-300 ease-in-out ${test.isRunning ? 'scale-[1.1]' : 'scale-100'}`}>
                <div className="p-2 h-18.75">
                    <div
                        className="w-full duration-300"
                        style={{
                            transition: isAnimating
                                ? 'transform 300ms ease-in-out'
                                : 'none',
                        }}
                    >
                        {/* CURRENT LINE */}
                        <div className="h-10 justify-center flex flex-wrap text-2xl font-mono">
                            {typedChars.map((item, index) => {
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
                            })}
                        </div>

                        {/* NEXT LINE */}
                        <div className="h-10 text-center font-medium text-2xl mt-1 font-mono text-gray-500">
                            {lines[1]}
                        </div>
                    </div>
                </div>
                <Tooltip title="Reset Test" placement='top'>
                    <RefreshIcon onClick={handleReset} className="cursor-pointer" />
                </Tooltip>
            </div>
        </section>
    )
}

export default Thanos
