'use client'

import { LeftArrowSimple, RightArrow, RightArrowSimple } from "@/app/icons"
import { TestState } from "@/slices/testSlice"
import { Tooltip } from "antd"

interface TimelineEvent {
    sec: number
    wrong: boolean
    backspace: boolean
}

interface Props {
    totalTime: number // 30 | 15 | 60
    timeline: TimelineEvent[]
    result: TestState
}

const TimelineBar = ({ totalTime, timeline, result }: Props) => {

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

    return (
        <div className="relative w-full mt-8">

            {/* GRAY BASE BAR */}
            <div className="h-7 w-full bg-disabled rounded-lg shadow relative" />

            {/* EVENTS */}
            {wrongWordEvents.map((event, index) => {
                const left = (event.sec / totalTime) * 100

                return (
                    <div
                        key={index}
                        className="absolute top-0 -translate-x-1/2"
                        style={{ left: `${left}%` }}
                    >
                        <Tooltip
                            placement="top"
                            title={
                                <div className="text-sm select-none space-y-1 bg-gray-900 rounded px-1">
                                    <p className="font-mono text-base">
                                        {getHighlightedWord(
                                            event.word.word,
                                            event.word.wrongLetters
                                        )}
                                        <span className="text-xs text-gray-400 ml-4">at {event.sec.toFixed(2)}s</span>
                                    </p>
                                </div>
                            }
                        >
                            {/* MARKER */}
                            <div className="w-2.5 h-16 bg-error rounded-t-full absolute -top-16 cursor-pointer" />
                        </Tooltip>

                        {/* TIME LABEL */}
                        <div className="mt-1 -ml-4 text-xs text-error bg-black px-2 py-0.5 rounded text-center">
                            {event.sec.toFixed(1)}s
                        </div>
                    </div>
                )
            })}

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
