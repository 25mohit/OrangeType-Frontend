'use client'

import { Line } from '@ant-design/plots'
import type { TimelinePoint } from '@/slices/challengeResultSlice'

export default function DataChart({ timeline, viewerId }: { timeline: TimelinePoint[]; viewerId: string }) {
    if (!timeline.length) return <p className="text-secondary">No progress samples were recorded.</p>
    const data = timeline.map(point => ({
        seconds: point.time,
        wpm: point.netWPM,
        player: point.userId === viewerId ? 'You' : 'Opponent',
    }))

    return <Line data={data} xField="seconds" yField="wpm" colorField="player"
        axis={{ x: { title: 'Time (seconds)' }, y: { title: 'WPM' } }}
        theme="dark" height={360} />
}
