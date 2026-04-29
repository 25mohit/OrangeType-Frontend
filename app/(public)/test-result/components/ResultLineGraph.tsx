import { Line } from '@ant-design/plots';
import { useMemo, useRef } from 'react';

export interface ResultLineGraphProps {
    result: any
}

/** Rolling-window WPM from char keystrokes; drops toward 0 when idle (no keys in window). */
const ROLLING_WPM_WINDOW_SEC = 3
/** Second line: smoother rolling curve (longer window). */
const ROLLING_WPM_LONG_WINDOW_SEC = 10
const WPM_SAMPLE_STEP_SEC = 1

const SERIES_ROLLING_SHORT = `Instant WPM (3s)`
const SERIES_ROLLING_LONG = `Average WPM (10s)`

const LINE_COLOR_ROLLING_SHORT = '#fb923c'
const LINE_COLOR_ROLLING_LONG = '#a78bfa'

function countCharsInWindow(charTimes: number[], t: number, windowSec: number): number {
    const windowStart = Math.max(0, t - windowSec)
    let n = 0
    for (let i = 0; i < charTimes.length; i++) {
        const ct = charTimes[i]
        if (ct <= windowStart) continue
        if (ct > t) break
        n++
    }
    return n
}

function rollingWpmAt(charTimes: number[], t: number, windowSec: number): number {
    const windowMinutes = windowSec / 60
    const charsInWindow = countCharsInWindow(charTimes, t, windowSec)
    return windowMinutes > 0 ? Math.round((charsInWindow / 5) / windowMinutes) : 0
}

/** Word the user was working toward at second `t` (next completion after t), or — after the last word. */
function getActiveWordAtTime(result: any, t: number): { word: string; status: string } {
    const completions = [
        ...(result?.correctWords || []).map((w: any) => ({
            word: String(w.word ?? ''),
            typedAt: Number(w.typedAt),
            isCorrect: true,
        })),
        ...(result?.wrongWords || []).map((w: any) => ({
            word: String(w.word ?? ''),
            typedAt: Number(w.typedAt),
            isCorrect: false,
        })),
    ]
        .filter((x) => !Number.isNaN(x.typedAt))
        .sort((a, b) => a.typedAt - b.typedAt)

    if (completions.length === 0) return { word: '—', status: '—' }

    const next = completions.find((c) => c.typedAt > t)
    if (next) {
        return { 
            word: next.word || '—', 
            status: next.isCorrect ? 'Correct' : 'Wrong' 
        }
    }

    return { word: '—', status: '—' }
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

    const points: Array<{ x: number; y: number; series: string }> = []

    for (let t = 0; t <= endT; t += WPM_SAMPLE_STEP_SEC) {
        const wpmShort = rollingWpmAt(charTimes, t, ROLLING_WPM_WINDOW_SEC)
        const wpmLong = rollingWpmAt(charTimes, t, ROLLING_WPM_LONG_WINDOW_SEC)
        points.push({ x: t, y: wpmShort, series: SERIES_ROLLING_SHORT })
        points.push({ x: t, y: wpmLong, series: SERIES_ROLLING_LONG })
    }

    return points
}

function escapeHtml(s: string): string {
    return s
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
}


const ResultLineGraph = ({ result }: ResultLineGraphProps) => {
    const lineData = useMemo(() => buildRollingWpmLineData(result), [result])
    const lineChartRef = useRef<any>(null)

    const lineConfig = {
        data: lineData,
        xField: 'x',
        yField: 'y',
        seriesField: 'series',
        colorField: 'series',
        theme: 'dark',
        shape: 'smooth',
        scale: {
            color: {
                domain: [SERIES_ROLLING_SHORT, SERIES_ROLLING_LONG],
                range: [LINE_COLOR_ROLLING_SHORT, LINE_COLOR_ROLLING_LONG],
            },
        },
        style: {
            lineWidth: 2,
        },
        state: {
            active: {
                style: {
                    lineWidth: 4,
                    strokeOpacity: 1,
                }
            },
            inactive: {
                style: {
                    strokeOpacity: 0.15,
                    opacity: 0.15,
                }
            },
        },
        point: {
            shape: 'circle',
            sizeField: 3,
            shapeField: 'circle',
            state: {
                active: {
                    style: {
                        r: 5,
                        fillOpacity: 1,
                    }
                },
                inactive: {
                    style: {
                        r: 2,
                        fillOpacity: 0.15,
                        strokeOpacity: 0.15,
                    }
                }
            },
        },
        tooltip: {
            title: (d: any) => `${d.x}s`,
            items: [
                (d: any) => ({
                    name: 'Series',
                    value: d.series,
                    color: d.series === SERIES_ROLLING_LONG ? LINE_COLOR_ROLLING_LONG : LINE_COLOR_ROLLING_SHORT
                }),
                (d: any) => {
                    const wordInfo = getActiveWordAtTime(result, Number(d.x ?? 0))
                    return {
                        name: 'Word',
                        value: wordInfo.word,
                        color: wordInfo.status === 'Correct' ? '#4ade80' : '#ef4444'
                    }
                },
                (d: any) => {
                    const wordInfo = getActiveWordAtTime(result, Number(d.x ?? 0))
                    return {
                        name: 'Status',
                        value: wordInfo.status,
                        color: wordInfo.status === 'Correct' ? '#4ade80' : '#ef4444'
                    }
                },
                (d: any) => ({
                    name: 'WPM',
                    value: d.y,
                    color: d.series === SERIES_ROLLING_LONG ? LINE_COLOR_ROLLING_LONG : LINE_COLOR_ROLLING_SHORT
                }),
                (d: any) => {
                    const windowStr = d.series === SERIES_ROLLING_LONG
                        ? `last ${ROLLING_WPM_LONG_WINDOW_SEC}s`
                        : `last ${ROLLING_WPM_WINDOW_SEC}s`
                    return {
                        name: 'Window',
                        value: windowStr,
                        color: d.series === SERIES_ROLLING_LONG ? LINE_COLOR_ROLLING_LONG : LINE_COLOR_ROLLING_SHORT
                    }
                }
            ],
        },
        interaction: {
            elementHighlight: true,
            elementHighlightByColor: { background: false },
            tooltip: {
                series: false
            }
        },
        onReady: (chart: any) => {
            lineChartRef.current = chart
        },
        axis: {
            x: { title: 'Time (seconds)', labelFill: '#fff', titleFill: '#fff' },
            y: {
                title: 'WPM (rolling)',
                labelFill: '#fff',
                titleFill: '#fff',
            },
        },
        legend: {
            position: 'top',
            itemName: { style: { fill: '#e5e5e5' } },
        },
    }

    return (
        <div className="relative w-full h-full">
            <Line {...lineConfig} />
        </div>
    )
}

export default ResultLineGraph
