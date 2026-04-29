import { Line, Scatter } from '@ant-design/plots';
import { Segmented } from 'antd';
import { useMemo, useState } from 'react';

interface ResultGraphProps {
    result: any
}

/** Rolling-window WPM from char keystrokes; drops toward 0 when idle (no keys in window). */
const ROLLING_WPM_WINDOW_SEC = 3
const WPM_SAMPLE_STEP_SEC = 1

/** Word the user was working toward at second `t` (next completion after t), or — after the last word. */
function getActiveWordAtTime(result: any, t: number): string {
    const completions = [
        ...(result?.correctWords || []).map((w: any) => ({
            word: String(w.word ?? ''),
            typedAt: Number(w.typedAt),
        })),
        ...(result?.wrongWords || []).map((w: any) => ({
            word: String(w.word ?? ''),
            typedAt: Number(w.typedAt),
        })),
    ]
        .filter((x) => !Number.isNaN(x.typedAt))
        .sort((a, b) => a.typedAt - b.typedAt)

    if (completions.length === 0) return '—'

    const next = completions.find((c) => c.typedAt > t)
    if (next) return next.word || '—'

    return '—'
}

function buildRollingWpmLineData(result: any) {
    const keystrokes = result?.keystrokes ?? []
    const durationSec = Number(result?.duration) || 0
    const charTimes = (keystrokes as { type?: string; time?: number }[])
        .filter((k) => k.type === 'char')
        .map((k) => Number(k.time))
        .filter((t) => !Number.isNaN(t))
        .sort((a, b) => a - b)

    const maxTFromKeys = charTimes.length ? Math.ceil(charTimes[charTimes.length - 1]) : 0
    const endT = Math.max(durationSec, maxTFromKeys, 1)

    const points: Array<{ typedAt: number; rollingWpm: number; _series: string }> = []
    const W = ROLLING_WPM_WINDOW_SEC
    const windowMinutes = W / 60

    for (let t = 0; t <= endT; t += WPM_SAMPLE_STEP_SEC) {
        const windowStart = Math.max(0, t - W)
        let charsInWindow = 0
        for (let i = 0; i < charTimes.length; i++) {
            const ct = charTimes[i]
            if (ct <= windowStart) continue
            if (ct > t) break
            charsInWindow++
        }
        const rollingWpm =
            windowMinutes > 0 ? Math.round((charsInWindow / 5) / windowMinutes) : 0
        points.push({
            typedAt: t,
            rollingWpm,
            _series: 'wpm',
        })
    }

    return points
}

const ResultGraph = ({ result }: ResultGraphProps) => {
    const [graphStyle, setGraphStyle] = useState<'scatter' | 'line'>('scatter')
    // 1. Get the counts from the result object
    const correctCount = result?.correctWords?.length || 0;
    const wrongCount = result?.wrongWords?.length || 0;

    const buildGraphData = (result: any) => {
        const correct = (result?.correctWords || []).map((w: any) => ({
            word: w.word,
            typedAt: w.typedAt,
            length: w.word.length,
            type: 'Correct',
        }));

        const wrong = (result?.wrongWords || []).map((w: any) => ({
            word: w.word,
            typedAt: w.typedAt,
            length: w.word.length,
            errors: w.wrongLetters?.length || 1,
            type: 'Wrong',
        }));

        return [...correct, ...wrong]
    }

    const data = buildGraphData(result)

    const lineData = useMemo(() => buildRollingWpmLineData(result), [result])

    const lineConfig = {
        data: lineData,
        xField: 'typedAt',
        yField: 'rollingWpm',
        seriesField: '_series',
        theme: 'dark',
        /** Single line mark only: nested `line: { shape }` adds a duplicate blue smooth series. */
        shape: 'smooth',
        style: {
            stroke: '#fb923c',
            lineWidth: 2,
        },
        point: {
            shape: 'circle',
            sizeField: 3,
            shapeField: 'circle',
            style: {
                fill: '#fdba74',
                stroke: '#ea580c',
                lineWidth: 1,
            },
        },
        tooltip: {
            title: (d: any) => `${d.typedAt}s`,
            items: [
                (d: any) => ({
                    name: 'Word',
                    value: getActiveWordAtTime(result, d.typedAt),
                }),
                (d: any) => ({
                    name: 'Rolling WPM',
                    value: d.rollingWpm,
                }),
                (d: any) => ({
                    name: 'Window',
                    value: `last ${ROLLING_WPM_WINDOW_SEC}s`,
                }),
            ],
        },
        axis: {
            x: { title: 'Time (seconds)', labelFill: '#fff', titleFill: '#fff' },
            y: {
                title: `WPM (${ROLLING_WPM_WINDOW_SEC}s rolling)`,
                labelFill: '#fff',
                titleFill: '#fff',
            },
        },
        legend: false,
    }

    const config = {
        data,
        xField: 'typedAt',
        yField: 'length',
        colorField: 'type',
        shapeField: 'circle', // Note: change 'shape' to 'shapeField' in v2
        size: 5, // 👈 Increased size for easier hovering
        theme: 'dark',
        scale: {
            color: {
                domain: ['Correct', 'Wrong'],
                range: ['#22C55E', '#EF4444'],
            },
        },

        style: { // 👈 pointStyle is now just 'style' in v2
            stroke: (d: any) => (d.type === 'Wrong' ? '#EF4444' : '#22C55E'),
            lineWidth: 2,
            fillOpacity: 0.8,
        },

        tooltip: {
            // In v2, we use 'items' to format the content
            title: (d: any) => `Word : ${d.word}`,
            items: [
                (d: any) => ({
                    name: 'Time',
                    value: `${d.typedAt}s`,
                }),
                (d: any) => ({
                    name: 'Length',
                    value: d.length,
                }),
                (d: any) => ({
                    name: 'Status',
                    value: d.errors ? `❌ Errors: ${d.errors}` : '✅',
                    color: d.type === 'Wrong' ? '#EF4444' : '#22C55E'
                }),
            ],
        },

        // In v2, interactions are often enabled by default, 
        // but you can define states like this:
        state: {
            active: {
                element: { lineWidth: 3, stroke: '#fff' },
            },
        },
        axis: { // 👈 xAxis/yAxis are often grouped under 'axis' in newer versions
            x: { title: 'Time (seconds)', labelFill: '#fff', titleFill: '#fff' },
            y: { title: 'Word Length', labelFill: '#fff', titleFill: '#fff' },
        },
    };

    return (
        <div className='max-w-full'>
            <div className='flex justify-end mb-2'>
                <Segmented
                    value={graphStyle}
                    onChange={(v) => setGraphStyle(v as 'scatter' | 'line')}
                    options={[
                        { label: 'Scatter', value: 'scatter' },
                        { label: 'Line', value: 'line' },
                    ]}
                />
            </div>
            {graphStyle === 'scatter' ? <Scatter {...config} /> : <Line {...lineConfig} />}
        </div>
    )
}

export default ResultGraph