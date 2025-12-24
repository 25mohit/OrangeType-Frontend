'use client'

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
    return (
        <div className="relative w-full mt-8">

            {/* GRAY BASE BAR */}
            <div className="h-7 w-full bg-disabled rounded-lg shadow relative" />

            {/* EVENTS */}
            {timeline.map((event, index) => {
                const left = (event.sec / totalTime) * 100

                let color = 'bg-information'
                if (event.wrong) color = 'bg-error'
                if (event.backspace) color = 'bg-warning'

                const getReason = (event: TimelineEvent) => {
                    if (event.wrong) return 'Wrong character typed'
                    if (event.backspace) return 'Backspace pressed'
                    return 'Correct input'
                }

                return (
                    <div
                        key={index}
                        className="absolute top-0 -translate-x-1/2"
                        style={{ left: `${left}%` }}
                    >
                        {/* MARKER */}
                        <Tooltip title={
                            <div className="text-sm">
                                {/* <p className="font-semibold">{event.sec}s</p> */}
                                <p className="text-xs text-gray-300">
                                    {getReason(event)}
                                </p>
                            </div>
                        } placement="top">
                            <div className={`w-2.5 absolute -top-17 h-17 rounded-t-full rounded-b-none ${color}`} />
                        </Tooltip>

                        {/* TIME LABEL */}
                        <div className={`-ml-3 mt-1 text-xs text-${color.split('-')[1]} bg-black px-2 py-0.5 rounded text-center`}>
                            {event.sec}s
                        </div>
                    </div>
                )
            })}

            {/* TOTAL TIME LABEL */}
            <div className='flex px-5 items-center justify-between'>
                <span className='w-full h-0.5 bg-disabled' />
                <p className='text-primary font-extrabold mx-2'>{result?.duration}s</p>
                <span className='w-full h-0.5 bg-disabled' />
            </div>
        </div>
    )
}

export default TimelineBar
