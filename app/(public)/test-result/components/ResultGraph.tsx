import { Line, Scatter } from '@ant-design/plots';
import { Segmented } from 'antd';
import { useMemo, useRef, useState } from 'react';

interface ResultGraphProps {
    result: any
}

/** Rolling-window WPM from char keystrokes; drops toward 0 when idle (no keys in window). */
const ROLLING_WPM_WINDOW_SEC = 3
/** Second line: smoother rolling curve (longer window). */
const ROLLING_WPM_LONG_WINDOW_SEC = 10
const WPM_SAMPLE_STEP_SEC = 1

const SERIES_ROLLING_SHORT = `Rolling (${ROLLING_WPM_WINDOW_SEC}s)`
const SERIES_ROLLING_LONG = `Rolling (${ROLLING_WPM_LONG_WINDOW_SEC}s)`

const LINE_COLOR_ROLLING_SHORT = '#fb923c'
/** Distinct from orange so the two series never match under theme defaults. */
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

    /** Use `x` / `y` field names so G2 tooltip datum matches encode channels (fixes WPM showing as 0). */
    const points: Array<{ x: number; y: number; series: string }> = []

    for (let t = 0; t <= endT; t += WPM_SAMPLE_STEP_SEC) {
        const wpmShort = rollingWpmAt(charTimes, t, ROLLING_WPM_WINDOW_SEC)
        const wpmLong = rollingWpmAt(charTimes, t, ROLLING_WPM_LONG_WINDOW_SEC)
        points.push({ x: t, y: wpmShort, series: SERIES_ROLLING_SHORT })
        points.push({ x: t, y: wpmLong, series: SERIES_ROLLING_LONG })
    }

    return points
}

type TooltipItemRow = { name?: string; value?: unknown; color?: string }

/** Group flat tooltip rows into one block per series (each block shares the same dot color). */
function splitTooltipItemsBySeriesColor(items: TooltipItemRow[]): TooltipItemRow[][] {
    const groups: TooltipItemRow[][] = []
    let cur: TooltipItemRow[] = []
    let prevColor: string | undefined
    for (const it of items) {
        const c = String(it.color ?? '')
        if (prevColor !== undefined && c !== prevColor && cur.length) {
            groups.push(cur)
            cur = []
        }
        cur.push(it)
        prevColor = c
    }
    if (cur.length) groups.push(cur)
    return groups
}

function escapeHtml(s: string): string {
    return s
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
}

function parseColorToHex(input: string): string | null {
    const s = input.trim().toLowerCase()
    if (!s || s === 'none' || s === 'transparent') return null
    if (s.startsWith('#')) {
        if (s.length === 7) return s
        if (s.length === 4)
            return `#${s[1]}${s[1]}${s[2]}${s[2]}${s[3]}${s[3]}`
        return null
    }
    const m = s.match(/rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/)
    if (!m) return null
    const r = Number(m[1])
    const g = Number(m[2])
    const b = Number(m[3])
    return `#${[r, g, b].map((x) => x.toString(16).padStart(2, '0')).join('')}`
}

/** Euclidean RGB distance; stroke anti-aliasing can shift channels slightly. */
function colorDistanceHex(a: string, b: string): number {
    const pa = parseColorToHex(a)
    const pb = parseColorToHex(b)
    if (!pa || !pb) return Infinity
    const ra = parseInt(pa.slice(1, 3), 16)
    const ga = parseInt(pa.slice(3, 5), 16)
    const ba = parseInt(pa.slice(5, 7), 16)
    const rb = parseInt(pb.slice(1, 3), 16)
    const gb = parseInt(pb.slice(3, 5), 16)
    const bb = parseInt(pb.slice(5, 7), 16)
    return Math.hypot(ra - rb, ga - gb, ba - bb)
}

function matchStrokeOrFillToGroupIndex(
    stroke: string,
    fill: string,
    groups: TooltipItemRow[][],
): number | null {
    const candHex = [stroke, fill].map((c) => parseColorToHex(String(c))).filter(Boolean) as string[]
    if (!candHex.length) return null

    let bestIdx: number | null = null
    let bestScore = Infinity
    for (let gi = 0; gi < groups.length; gi++) {
        const ref = parseColorToHex(String(groups[gi][0]?.color ?? ''))
        if (!ref) continue
        for (const ch of candHex) {
            const d = colorDistanceHex(ch, ref)
            if (d < bestScore) {
                bestScore = d
                bestIdx = gi
            }
        }
    }
    /** Loose match — avoids picking wrong series when AA shifts rgb slightly. */
    if (bestIdx !== null && bestScore <= 55) return bestIdx
    return null
}

/**
 * Use the topmost SVG graphics under the pointer (same hit order as the canvas). Matches stroke/fill
 * to tooltip dot colors — fixes wrong picks when Y-distance math uses mismatched coordinate spaces.
 */
function pickSeriesIndexFromElementStack(event: any, groups: TooltipItemRow[][]): number | null {
    if (typeof document === 'undefined' || !groups.length) return null
    const cx = event?.clientX ?? event?.nativeEvent?.clientX
    const cy = event?.clientY ?? event?.nativeEvent?.clientY
    if (cx == null || cy == null) return null

    let stack: Element[] = []
    try {
        stack = document.elementsFromPoint(cx, cy)
    } catch {
        return null
    }

    for (const el of stack) {
        if (!(el instanceof Element)) continue
        if (el.closest?.('.g2-tooltip')) continue
        if (el.classList?.contains?.('g2-tooltip-marker')) continue

        const tag = el.tagName?.toLowerCase()
        if (tag !== 'path' && tag !== 'circle' && tag !== 'line') continue

        const stroke = el.getAttribute('stroke') || ''
        const fill = el.getAttribute('fill') || ''
        const cs = getComputedStyle(el)
        const strokeCss = stroke || cs.stroke || ''
        const fillCss = fill || cs.fill || ''

        const idx = matchStrokeOrFillToGroupIndex(strokeCss, fillCss, groups)
        if (idx !== null) return idx
    }
    return null
}

/** Fallback: closest mapped Y using **canvas** coordinates (aligns with `coordinate.map` output). */
function pickNearestSeriesGroupIndexFallback(
    groups: TooltipItemRow[][],
    event: any,
    chart: any,
    xSec: number,
): number {
    const coord = chart?.getCoordinate?.()
    const canvas = chart?.getContainer?.()?.querySelector?.('canvas') as HTMLElement | null
    if (!coord || !canvas || !event) return 0

    const rect = canvas.getBoundingClientRect()
    const my = event.clientY - rect.top

    let best = 0
    let bestDist = Infinity
    for (let i = 0; i < groups.length; i++) {
        const wpm = Number(groups[i].find((r) => r.name === 'WPM')?.value ?? 0)
        const mapped = coord.map([xSec, wpm])
        const py = mapped[1]
        const d = Math.abs(py - my)
        if (d < bestDist) {
            bestDist = d
            best = i
        }
    }
    return best
}

function resolveSeriesGroupIndex(
    groups: TooltipItemRow[][],
    event: any,
    chart: any,
    xSec: number,
): number {
    const hit = pickSeriesIndexFromElementStack(event, groups)
    if (hit !== null) return hit
    return pickNearestSeriesGroupIndexFallback(groups, event, chart, xSec)
}

function rollingLineTooltipHtml(title: string, rows: TooltipItemRow[]): string {
    const body = rows
        .map((row) => {
            const dot = row.color
                ? `<span style="display:inline-block;width:8px;height:8px;border-radius:50%;background:${escapeHtml(String(row.color))};margin-right:8px;flex-shrink:0"></span>`
                : ''
            return `<div style="display:flex;align-items:flex-start;gap:6px;margin-top:6px;font-size:12px;line-height:1.35;color:#e5e5e5">
                ${dot}<span style="opacity:.85">${escapeHtml(String(row.name ?? ''))}</span>
                <span style="margin-left:auto;text-align:right">${escapeHtml(String(row.value ?? ''))}</span>
            </div>`
        })
        .join('')
    return `<div style="padding:4px 2px;min-width:180px">
        <div style="font-weight:600;margin-bottom:6px;color:#fafafa">${escapeHtml(title)}</div>
        ${body}
    </div>`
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

    const lineChartRef = useRef<any>(null)

    /**
     * Line marks expose `seriesX` / `seriesItems` so **series tooltip** can pick the row index along
     * the stroke. That requires `interaction.tooltip.series: true` (G2 default for lines). Setting
     * `series: false` disables that and falls back to wrong datum (WPM 0 / wrong word).
     */
    const rollingLineTooltip = useMemo(
        () => ({
            title: (d: any) => `${Number(d?.x ?? 0)}s`,
            items: [
                (d: any) => ({
                    name: 'Series',
                    value: String(d?.series ?? ''),
                }),
                (d: any) => ({
                    name: 'Word',
                    value: getActiveWordAtTime(result, Number(d?.x ?? 0)),
                }),
                (d: any) => ({
                    name: 'WPM',
                    value: Number(d?.y ?? 0),
                }),
                (d: any) => ({
                    name: 'Window',
                    value:
                        d?.series === SERIES_ROLLING_LONG
                            ? `last ${ROLLING_WPM_LONG_WINDOW_SEC}s`
                            : `last ${ROLLING_WPM_WINDOW_SEC}s`,
                }),
            ],
        }),
        [result],
    )

    /**
     * `series: true` merges both lines at the same x into one tooltip. We keep that (correct rows)
     * but render only the series whose stroke is closest vertically to the pointer.
     */
    const rollingLineTooltipRender = useMemo(
        () => (event: any, { items, title }: { items?: TooltipItemRow[]; title?: string }) => {
            const list = items ?? []
            if (!list.length) return undefined
            const groups = splitTooltipItemsBySeriesColor(list)
            if (groups.length <= 1) return undefined
            const titleStr = String(title ?? '')
            const xMatch = /^(\d+)/.exec(titleStr)
            const xSec = xMatch ? Number(xMatch[1]) : 0
            const idx = resolveSeriesGroupIndex(groups, event, lineChartRef.current, xSec)
            const chosen = groups[idx] ?? groups[0]
            return rollingLineTooltipHtml(titleStr, chosen)
        },
        [],
    )

    const lineConfig = {
        data: lineData,
        xField: 'x',
        yField: 'y',
        seriesField: 'series',
        colorField: 'series',
        theme: 'dark',
        /** Single line mark only: nested `line: { shape }` adds a duplicate blue smooth series. */
        shape: 'smooth',
        scale: {
            color: {
                domain: [SERIES_ROLLING_SHORT, SERIES_ROLLING_LONG],
                range: [LINE_COLOR_ROLLING_SHORT, LINE_COLOR_ROLLING_LONG],
            },
        },
        /** Line stroke comes from encode.color — avoid style.stroke callbacks (they fight G2 & hide series colors). */
        style: {
            lineWidth: 2,
        },
        point: {
            shape: 'circle',
            sizeField: 3,
            shapeField: 'circle',
            tooltip: rollingLineTooltip,
        },
        /**
         * `series: true` keeps correct datum along each line (required). `shared: false` only affects
         * grouping for some marks — multi-series line still stacks rows unless we use `render` below.
         * Do not enable elementHighlightByColor.background — it clones the line path with a fill,
         * which draws the huge grey slab behind the chart on linear x scales.
         */
        interaction: {
            tooltip: {
                shared: false,
                series: true,
                crosshairs: false,
                /** G2 places one marker per series at the snapped x — shows both rings; we only need custom HTML. */
                marker: false,
                render: rollingLineTooltipRender,
            },
        },
        tooltip: rollingLineTooltip,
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