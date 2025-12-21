'use client'

import { useEffect, useState } from 'react'
import { SENTENCES } from './sentenses'

interface TypedChar {
    char: string
    status: 'correct' | 'wrong' | 'pending'
}

const LINES_TO_SHOW = 2

const TypingPractice = () => {
    const [sentenceIndex, setSentenceIndex] = useState(0)
    const [typedChars, setTypedChars] = useState<TypedChar[]>([])
    const [charIndex, setCharIndex] = useState(0)

    const visibleSentences = SENTENCES.slice(
        sentenceIndex,
        sentenceIndex + LINES_TO_SHOW
    )

    const fullText = visibleSentences.join(' ')

    // Initialize typed characters
    useEffect(() => {
        setTypedChars(
            fullText.split('').map((char) => ({
                char,
                status: 'pending',
            }))
        )
        setCharIndex(0)
    }, [sentenceIndex])

    // Keyboard handling
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Backspace') {
                if (charIndex === 0) return

                setTypedChars((prev) => {
                    const updated = [...prev]
                    updated[charIndex - 1].status = 'pending'
                    return updated
                })
                setCharIndex((prev) => prev - 1)
                return
            }

            if (e.key.length !== 1) return
            if (charIndex >= typedChars.length) return

            const expectedChar = typedChars[charIndex].char

            setTypedChars((prev) => {
                const updated = [...prev]
                updated[charIndex].status =
                    e.key === expectedChar ? 'correct' : 'wrong'
                return updated
            })

            setCharIndex((prev) => prev + 1)

            // Load next sentences when reaching end
            if (charIndex + 1 >= typedChars.length) {
                setTimeout(() => {
                    setSentenceIndex((prev) => prev + 1)
                }, 300)
            }
        }

        window.addEventListener('keydown', handleKeyDown)
        return () => window.removeEventListener('keydown', handleKeyDown)
    }, [charIndex, typedChars])

    return (
        <div className="max-w-3xl mx-auto mt-16 p-6 bg-black rounded-xl">
            <div className="text-xl font-mono leading-relaxed flex flex-wrap">
                {typedChars.map((item, index) => {
                    let colorClass = 'text-gray-500'

                    if (item.status === 'correct') colorClass = 'text-white'
                    if (item.status === 'wrong') colorClass = 'text-red-500'

                    return (
                        <span
                            key={index}
                            className={`${colorClass} ${index === charIndex
                                ? 'border-b border-white'
                                : ''
                                }`}
                        >
                            {item.char === ' ' ? '\u00A0' : item.char}
                        </span>
                    )
                })}
            </div>

            <p className="mt-4 text-sm text-gray-400">
                ⌨️ Start typing… Backspace is supported
            </p>
        </div>
    )
}

export default TypingPractice
