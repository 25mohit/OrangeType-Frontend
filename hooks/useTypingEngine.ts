import { useEffect, useRef, useState } from 'react'
import { useDispatch } from 'react-redux'
import { registerKeystroke, startTest } from '@/slices/typingMetricsSlice'
import { SentenceItem } from '@/app/components/Utils/TypingEngine/types/sentence'

export const useTypingEngine = (sentences: SentenceItem[]) => {
    const dispatch = useDispatch()
    const [index, setIndex] = useState(0)
    const [charIndex, setCharIndex] = useState(0)
    const [typed, setTyped] = useState<string[]>([])
    const started = useRef(false)

    const currentSentence = sentences[index]

    useEffect(() => {
        const onKeyDown = (e: KeyboardEvent) => {
            if (!started.current) {
                dispatch(startTest())
                started.current = true
            }

            const expected = currentSentence?.text[charIndex]
            const correct = e.key === expected

            dispatch(registerKeystroke({ correct }))

            setTyped(prev => {
                const copy = [...prev]
                copy[charIndex] = e.key
                return copy
            })

            setCharIndex(i => i + 1)

            if (charIndex + 1 >= currentSentence.text.length) {
                setIndex(i => i + 1)
                setCharIndex(0)
                setTyped([])
            }
        }

        window.addEventListener('keydown', onKeyDown)
        return () => window.removeEventListener('keydown', onKeyDown)
    }, [charIndex, currentSentence])

    return {
        currentSentence,
        nextSentence: sentences[index + 1],
        typed,
        charIndex,
    }
}
