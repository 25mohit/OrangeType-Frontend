'use client'

import { motion } from 'framer-motion'
import { useTypingEngine } from '@/hooks/useTypingEngine'
import { SentenceItem } from './types/sentence'

interface Props {
    sentences: SentenceItem[]
}

const TypingEngine = ({ sentences }: Props) => {
    const {
        currentSentence,
        nextSentence,
        typed,
        charIndex,
    } = useTypingEngine(sentences)

    return (
        <div className="relative bg-red-100 h-30 text-white text-xl font-mono">
            <motion.div
                animate={{ y: -40 }}
                transition={{ duration: 0.4, ease: 'easeInOut' }}
            >
                {[currentSentence, nextSentence].map((line, rowIdx) => {
                    if (!line) return null

                    return (
                        <div key={rowIdx} className="flex">
                            {line?.text?.split('').map((char: string, i: number) => {
                                const typedChar = typed[i]
                                let cls = 'text-disabled'

                                if (typedChar) {
                                    cls =
                                        typedChar === char
                                            ? 'text-white'
                                            : 'text-danger'
                                }

                                return (
                                    <span key={i} className={cls}>
                                        {char}
                                    </span>
                                )
                            })}
                        </div>
                    )
                })}

            </motion.div>

            {/* CARET */}
            <motion.span
                className="absolute text-primary"
                style={{
                    left: charIndex * 12,
                    top: 0,
                }}
                animate={{ opacity: [0, 1] }}
                transition={{ repeat: Infinity, duration: 0.8 }}
            >
                |
            </motion.span>
        </div>
    )
}

export default TypingEngine
