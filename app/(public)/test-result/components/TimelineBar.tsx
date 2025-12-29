'use client'

import { LeftArrowSimple, RightArrow, RightArrowSimple } from "@/app/icons"
import { TestState } from "@/slices/testSlice"
import { Tooltip } from "antd"

interface Props {
    totalTime: number // 30 | 15 | 60
    result: TestState
}

const TimelineBar = ({ totalTime, result }: Props) => {

    const wrongWordEvents = result?.wrongWords?.map(word => ({
        sec: word.typedAt,
        type: 'wrong' as const,
        word,
    })) || []

    const getHighlightedWord = (
        word: string,
        wrongLetters: { index: number }[]
    ) => {
        const wrongSet = new Set(wrongLetters.map(w => w.index))

        return word.split('').map((char, idx) => (
            <span
                key={idx}
                className={wrongSet.has(idx) ? 'text-error' : 'text-white'}
            >
                {char}
            </span>
        ))
    }
    const maxEventSec = Math.max(
        totalTime,
        ...wrongWordEvents.map(e => e.sec)
    )
    return (
        <div className="relative w-full mt-8">

            {/* BASE BAR (position reference) */}
            <div className="relative h-7 w-full bg-disabled rounded-lg shadow">

                {/* EVENTS */}
                {wrongWordEvents.map((event, index) => {
                    const left = (event.sec / maxEventSec) * 100

                    return (
                        <div
                            key={index}
                            className="absolute -translate-x-1/2"
                            style={{
                                left: `${left}%`,
                                top: `-64px`,
                            }}
                        >
                            <Tooltip
                                placement="top"
                                title={
                                    <div className="text-sm bg-gray-900 rounded px-2 py-1">
                                        <p className="font-mono">
                                            {getHighlightedWord(
                                                event.word.word,
                                                event.word.wrongLetters
                                            )}
                                            <span className="text-xs text-gray-400 ml-2">
                                                {event.sec.toFixed(2)}s
                                            </span>
                                        </p>
                                    </div>
                                }
                            >
                                <div className="w-2 h-16 bg-error opacity-50 hover:opacity-100 rounded-t-full cursor-pointer" />
                            </Tooltip>

                            <div className="mt-1 -ml-4 text-[10px] text-error bg-black px-1 py-0.2 rounded text-center">
                                {event.sec.toFixed(1)}s
                            </div>
                        </div>
                    )
                })}

            </div>
            {/* TOTAL TIME LABEL */}
            <div className='flex mt-1 items-center justify-between'>
                <span className='w-full h-0.5 bg-disabled' />
                <p className='text-primary font-extrabold mx-2'>{result?.duration}s</p>
                <span className='w-full h-0.5 bg-disabled' />

                <LeftArrowSimple className="absolute -left-2" />
                <RightArrowSimple className="absolute -right-2" />
            </div>

        </div>

    )
}

export default TimelineBar
