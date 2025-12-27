'use client'

import { useEffect, useRef, useState } from 'react'
// import { Sentence, SENTENCES } from './data/sentenses'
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
import { RefreshIcon } from '../icons'
import { Tooltip } from 'antd'
import { encryptData } from '@/lib/encryption.server'
// import { ContentFilter } from '@/slices/featuresSelectorSlice'
import { redirect } from 'next/navigation'
import { WORDS } from './data/words'
import { generateSentence } from './utils/generateSentence'
import { saveTestResult } from '@/slices/testThunk'

interface TypedChar {
    char: string
    status: 'correct' | 'wrong' | 'pending'
    typed?: any
}

// const filterSentences = (sentences: Sentence[], selected: {
//     category?: string
//     content: ContentFilter[]
// }) => {
//     return sentences.filter((s) => {
//         // 1️⃣ Category (strict)
//         if (selected.category && s.category !== selected.category || 'normal') {
//             return false
//         }

//         // 2️⃣ Content filters (OR logic)
//         if (selected.content.length > 0) {
//             const matches = selected.content.some((filter) => {
//                 switch (filter) {
//                     case 'numbers':
//                         return s.hasNumbers
//                     case 'punctuation':
//                         return s.hasPunctuation
//                     case 'caps':
//                         return s.hasCaps
//                     default:
//                         return false
//                 }
//             })

//             if (!matches) return false
//         }

//         return true
//     })
// }

// const getRandomSentence = (pool: Sentence[], exclude?: string) => {
//     const filtered = pool.filter((s) => s.text !== exclude)
//     return filtered[Math.floor(Math.random() * filtered.length)]
// }

const LINE_HEIGHT = 40

const TypingPractice = () => {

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

    const customLines = customText
        ? customText
            .split('\n')
            .map(l => l.trim())
            .filter(Boolean)
        : []


    // const sentencePool = filterSentences(SENTENCES, selected)
    const sentencePool = WORDS

    const [lines, setLines] = useState<string[]>(() => [
        generateSentence(WORDS, { maxWords: 10, maxChars: 80, category: selected.category || 'normal', content: selected.content }),
        generateSentence(WORDS, { maxWords: 10, maxChars: 80, category: selected.category || 'normal', content: selected.content }),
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

    const getLastWordInfo = () => {
        let end = charIndex - 1
        let start = end

        while (start >= 0 && typedChars[start].char !== ' ') {
            start--
        }

        start += 1 // move after space

        const wordChars = typedChars.slice(start, end + 1)
        const isCorrect = wordChars.every(
            (c) => c.status === 'correct'
        )

        const word = wordChars.map((c) => c.char).join('')

        return { start, end, word, isCorrect }
    }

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


    // const analyzeLastWord = () => {
    //     let end = charIndex - 1
    //     let start = end

    //     while (start >= 0 && typedChars[start].char !== ' ') {
    //         start--
    //     }
    //     start += 1

    //     const chars = typedChars.slice(start, end + 1)

    //     const wrongLetters = chars
    //         .map((c, i) => ({
    //             index: i,
    //             expected: c.char,
    //             typed: c.status === 'wrong' ? '?' : c.char,
    //             status: c.status,
    //         }))
    //         .filter((c) => c.status === 'wrong')
    //         .map(({ index, expected }) => ({
    //             index,
    //             expected,
    //             typed: typedChars[start + index]?.typed ?? '',
    //         }))

    //     const word = chars.map((c) => c.char).join('')

    //     return {
    //         word,
    //         start,
    //         end,
    //         wrongLetters,
    //         isCorrect: wrongLetters.length === 0,
    //     }
    // }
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

    /* Keyboard handler */
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            // ⛔ Stop test on ESC if already started
            if (e.key === 'Escape' && test.isRunning) {
                dispatch(calculateResult())
                dispatch(stopTest())
                hasStartedRef.current = true // prevent auto-restart
                console.log('test', test)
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

            // if (e.key === ' ') {
            //     const { word, start, end, wrongLetters, isCorrect } =
            //         analyzeLastWord()


            //     if (word.length) {
            //         if (isCorrect) {
            //             dispatch(
            //                 recordCorrectWord({
            //                     word,
            //                     startIndex: start,
            //                     endIndex: end,
            //                 })
            //             )
            //         } else {
            //             dispatch(
            //                 recordWrongWord({
            //                     word,
            //                     startIndex: start,
            //                     endIndex: end,
            //                     wrongLetters,
            //                 })
            //             )
            //         }
            //     }
            // }
            // if (e.key === ' ') {
            //     finalizeWordIfNeeded()

            //     // ✅ ALSO save correct word if no mistake ever happened
            //     if (!activeWordMistakeRef.current) {
            //         const { start, end } = getWordRange(charIndex - 1)
            //         const word = typedChars.slice(start, end + 1).map(c => c.char).join('')

            //         if (word.length) {
            //             dispatch(recordCorrectWord({
            //                 word,
            //                 startIndex: start,
            //                 endIndex: end,
            //             }))
            //         }
            //     }

            //     activeWordMistakeRef.current = null
            // }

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
                // const { word, start, end, wrongLetters, isCorrect } =
                //     analyzeLastWord()

                // if (!word.length) return

                // if (isCorrect) {
                //     dispatch(
                //         recordCorrectWord({
                //             word,
                //             startIndex: start,
                //             endIndex: end,
                //         })
                //     )
                // } else {
                //     dispatch(
                //         recordWrongWord({
                //             word,
                //             startIndex: start,
                //             endIndex: end,
                //             wrongLetters,
                //         })
                //     )
                // }
                finalizeWordIfNeeded()
                activeWordMistakeRef.current = null

                dispatch(completedLine())

                // 🟣 CUSTOM MODE
                if (customLines.length > 0) {
                    const nextCustomIndex = customIndex + 1

                    // 🛑 CUSTOM TEXT FINISHED
                    if (nextCustomIndex >= customLines.length) {
                        dispatch(completeTest())
                        dispatch(calculateResult())
                        dispatch(stopTest())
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
                        generateSentence(WORDS, { maxWords: 10, maxChars: 80, category: selected.category || 'normal', content: selected.content }),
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
        sentencePool,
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
                dispatch(completeTest())
                dispatch(calculateResult())

                dispatch(stopTest())
                const latestTest = testRef.current // ✅ ALWAYS LATEST

                // console.log('latestTest', latestTest, test)
                const enc = encryptData(latestTest as any)
                sessionStorage.setItem('r', JSON.stringify(enc))
                redirect('/test-result')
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

    if (sentencePool.length === 0) {
        return (
            <div className="text-red-500">
                No sentences available for selected filters
            </div>
        )
    }

    useEffect(() => {
        if (sentencePool.length < 2) return

        // const first = getRandomSentence(sentencePool)
        // const second = getRandomSentence(sentencePool, first.text)

        setLines([
            generateSentence(WORDS, {
                category: selected.category || 'normal',
                content: selected.content,
                maxWords: 10,
                maxChars: 80,
            }),
            generateSentence(WORDS, {
                category: selected.category || 'normal',
                content: selected.content,
                maxWords: 10,
                maxChars: 80,
            }),
        ])
        setTypedChars([])
        setCharIndex(0)
        setOffsetY(0)
        setIsAnimating(false)
    }, [selected.category, selected.content])

    const filtered = WORDS.filter((word) => {
        if (word.category === 'normal' && word.hasNumbers) {
            return word
        }
    })

    const handleReset = () => {
        dispatch(resetTest())

        hasStartedRef.current = false
        setTypedChars([])
        setRemainingTime(0)
        setCharIndex(0)
        setIsAnimating(false)
        setOffsetY(0)

        setLines([
            generateSentence(WORDS, { maxWords: 10, maxChars: 80, category: selected.category || 'normal', content: selected.content }),
            generateSentence(WORDS, { maxWords: 10, maxChars: 80, category: selected.category || 'normal', content: selected.content }),
        ])
        // if (sentencePool.length >= 2) {
        //     const first = getRandomSentence(sentencePool)
        //     const second = getRandomSentence(sentencePool, first.text)
        //     setLines([first.text, second.text])
        // }
    }

    return (
        <section className="h-full pt-20 flex flex-col justify-center">
            {/* <h1 className='text-white text-2xl'>{test.isRunning ? 'Running' : 'Stoped'}</h1>
            <h1 className="text-white text-2xl">
                {test.duration} &nbsp;
                {test.isRunning ? `Time Left: ${remainingTime}s` : 'Test Finished'}
            </h1> */}
            <h1 className='text-5xl text-white w-fit mx-auto mb-10'>{remainingTime.toFixed(0)}<span className='font-extralight text-[25px] ml-1'>s</span></h1>
            <div className={`w-315 flex flex-col justify-center items-center gap-20 mx-auto overflow-hidden transition-transform duration-300 ease-in-out ${test.isRunning ? 'scale-[1.1]' : 'scale-100'}`}>
                <div className="p-2 h-18.75">
                    <div
                        className="w-full duration-300"
                        style={{
                            // transform: `translate(-50%, ${offsetY}px)`,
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
                        <div className="h-10 text-center font-medium text-2xl font-mono text-gray-500">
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

export default TypingPractice
