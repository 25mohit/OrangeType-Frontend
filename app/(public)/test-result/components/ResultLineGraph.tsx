import { Line } from '@ant-design/plots';
import { useMemo, useRef, useState } from 'react';

export interface ResultLineGraphProps {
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

function splitTooltipItemsBySeriesColor(items: TooltipItemRow[]): TooltipItemRow[][] {
    const map: Record<string, TooltipItemRow[]> = {}
    for (const it of items) {
        const c = String(it.color ?? '')
        if (!map[c]) {
            map[c] = []
        }
        map[c].push(it)
    }
    return Object.values(map)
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
    if (bestIdx !== null && bestScore <= 55) return bestIdx
    return null
}

function pickSeriesIndexFromElementStack(event: any, groups: TooltipItemRow[][]): number | null {
    if (typeof document === 'undefined' || !groups.length) return null
    const cx = event?.clientX ?? event?.nativeEvent?.clientX ?? event?.originalEvent?.clientX
    const cy = event?.clientY ?? event?.nativeEvent?.clientY ?? event?.originalEvent?.clientY
    if (cx == null || cy == null) return null

    let stack: Element[] = []
    try {
        stack = document.elementsFromPoint(cx, cy)
    } catch {
        return null
    }

    // #region agent log
    const stackPreview = stack.slice(0, 8).map((e) => (e instanceof Element ? e.tagName : '?'))
    fetch('http://127.0.0.1:7855/ingest/aec33a56-25f3-40bb-92bf-3936cb39c001', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'X-Debug-Session-Id': 'eb7902' },
        body: JSON.stringify({
            sessionId: 'eb7902',
            hypothesisId: 'H1',
            location: 'ResultLineGraph:pickSeriesIndexFromElementStack',
            message: 'elementsFromPoint stack (canvas vs svg)',
            data: { stackPreview, cx, cy },
            timestamp: Date.now(),
        }),
    }).catch(() => {})
    // #endregion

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
        if (idx !== null) {
            // #region agent log
            fetch('http://127.0.0.1:7855/ingest/aec33a56-25f3-40bb-92bf-3936cb39c001', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', 'X-Debug-Session-Id': 'eb7902' },
                body: JSON.stringify({
                    sessionId: 'eb7902',
                    hypothesisId: 'H1',
                    location: 'ResultLineGraph:pickSeriesIndexFromElementStack:hit',
                    message: 'SVG stroke/fill matched group',
                    data: { idx, tag },
                    timestamp: Date.now(),
                }),
            }).catch(() => {})
            // #endregion
            return idx
        }
    }
    return null
}

/** Pixel distance from pointer to each series' snapped point; uses canvas coords vs `coord.map`. */
function measureNearestSeriesDistance(
    groups: TooltipItemRow[][],
    event: any,
    chart: any,
    xSec: number,
): { index: number; minDist: number } {
    const coord = chart?.getCoordinate?.()
    const container = chart?.getContainer?.()
    const plot = container?.querySelector?.('.g2-plot') ?? container
    const surface =
        (plot?.querySelector?.('canvas') as HTMLElement | null) ??
        (plot?.querySelector?.('svg') as HTMLElement | null) ??
        (plot as HTMLElement | null)
    if (!coord || !surface || !event) return { index: 0, minDist: Infinity }

    const rect = surface.getBoundingClientRect()
    const cy = event?.clientY ?? event?.nativeEvent?.clientY ?? event?.originalEvent?.clientY
    let my = 0
    if (cy != null) {
        my = cy - rect.top
    } else if (event?.y != null) {
        my = event.y
    } else {
        return { index: 0, minDist: Infinity }
    }

    let best = 0
    let bestDist = Infinity
    const perSeries: { i: number; wpm: number; py: number; d: number }[] = []
    for (let i = 0; i < groups.length; i++) {
        const wpm = Number(groups[i].find((r) => r.name === 'WPM')?.value ?? 0)
        const mapped = coord.map([xSec, wpm])
        const py = mapped[1]
        const d = Math.abs(py - my)
        perSeries.push({ i, wpm, py, d })
        if (d < bestDist) {
            bestDist = d
            best = i
        }
    }

    // #region agent log
    const cOpt = coord.getOptions?.() ?? {}
    fetch('http://127.0.0.1:7855/ingest/aec33a56-25f3-40bb-92bf-3936cb39c001', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'X-Debug-Session-Id': 'eb7902' },
        body: JSON.stringify({
            sessionId: 'eb7902',
            hypothesisId: 'H2',
            location: 'ResultLineGraph:measureNearestSeriesDistance',
            message: 'Y distance measure',
            data: {
                xSec,
                my,
                canvasH: rect.height,
                coordBox: { x: cOpt.x, y: cOpt.y, w: cOpt.width, h: cOpt.height },
                perSeries,
                best,
                bestDist,
                chartMissing: !chart,
            },
            timestamp: Date.now(),
        }),
    }).catch(() => {})
    // #endregion

    return { index: best, minDist: bestDist }
}

/** Max perpendicular-ish distance (px) so empty plot area does not open a tooltip. */
const LINE_HIT_MAX_PX = 14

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

const ResultLineGraph = ({ result }: ResultLineGraphProps) => {
    const lineData = useMemo(() => buildRollingWpmLineData(result), [result])
    const lineChartRef = useRef<any>(null)
    const containerRef = useRef<HTMLDivElement>(null)
    const [customTooltip, setCustomTooltip] = useState<{
        x: number
        y: number
        title: string
        series: string
        color: string
        word: string
        wpm: number
        windowStr: string
    } | null>(null)

    const handleMouseMove = (e: React.MouseEvent) => {
        if (!containerRef.current) return
        const chart = lineChartRef.current
        if (!chart) return

        const surface =
            (containerRef.current.querySelector('canvas') as HTMLElement | null) ??
            (containerRef.current.querySelector('svg') as HTMLElement | null) ??
            containerRef.current

        const rect = surface.getBoundingClientRect()
        const mx = e.clientX - rect.left
        const my = e.clientY - rect.top

        let bestPoint: any = null
        let minDist = Infinity

        for (const pt of lineData) {
            const px = chart.getPosition?.({ x: pt.x, y: pt.y })
            if (!px) continue
            const d = Math.hypot(px.x - mx, px.y - my)
            if (d < minDist) {
                minDist = d
                bestPoint = pt
            }
        }

        if (bestPoint && minDist <= 25) {
            const color = bestPoint.series === SERIES_ROLLING_LONG ? LINE_COLOR_ROLLING_LONG : LINE_COLOR_ROLLING_SHORT
            const word = getActiveWordAtTime(result, bestPoint.x)
            const windowStr =
                bestPoint.series === SERIES_ROLLING_LONG
                    ? `last ${ROLLING_WPM_LONG_WINDOW_SEC}s`
                    : `last ${ROLLING_WPM_WINDOW_SEC}s`

            setCustomTooltip({
                x: e.clientX,
                y: e.clientY,
                title: `${bestPoint.x}s`,
                series: bestPoint.series,
                color,
                word,
                wpm: bestPoint.y,
                windowStr,
            })

            chart.emit('element:highlight', {
                data: { series: bestPoint.series }
            })
        } else {
            setCustomTooltip(null)
            chart.emit('element:highlight', { data: null })
        }
    }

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
            tooltip: false,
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
            }
        },
        tooltip: false,
        interaction: {
            elementHighlight: true,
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
        <div
            ref={containerRef}
            className="relative w-full h-full"
            onMouseMove={handleMouseMove}
            onMouseLeave={() => {
                setCustomTooltip(null)
                if (lineChartRef.current) {
                    lineChartRef.current.emit('element:highlight', { data: null })
                }
            }}
        >
            <Line {...lineConfig} />

            {customTooltip && (
                <div
                    style={{
                        position: 'fixed',
                        left: customTooltip.x + 15,
                        top: customTooltip.y + 15,
                        backgroundColor: 'rgba(20, 20, 23, 0.95)',
                        border: '1px solid #3f3f46',
                        borderRadius: '8px',
                        padding: '12px',
                        pointerEvents: 'none',
                        zIndex: 99999,
                        boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.5)',
                        minWidth: '180px',
                    }}
                >
                    <div style={{ fontWeight: 600, marginBottom: '6px', color: '#fafafa' }}>
                        {customTooltip.title}
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '6px', fontSize: '12px', color: '#e5e5e5' }}>
                        <span style={{ display: 'inline-block', width: '8px', height: '8px', borderRadius: '50%', backgroundColor: customTooltip.color }} />
                        <span style={{ opacity: 0.85 }}>Series</span>
                        <span style={{ marginLeft: 'auto', textAlign: 'right' }}>{customTooltip.series}</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '6px', fontSize: '12px', color: '#e5e5e5' }}>
                        <span style={{ display: 'inline-block', width: '8px', height: '8px', borderRadius: '50%', backgroundColor: customTooltip.color }} />
                        <span style={{ opacity: 0.85 }}>Word</span>
                        <span style={{ marginLeft: 'auto', textAlign: 'right' }}>{customTooltip.word}</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '6px', fontSize: '12px', color: '#e5e5e5' }}>
                        <span style={{ display: 'inline-block', width: '8px', height: '8px', borderRadius: '50%', backgroundColor: customTooltip.color }} />
                        <span style={{ opacity: 0.85 }}>WPM</span>
                        <span style={{ marginLeft: 'auto', textAlign: 'right' }}>{customTooltip.wpm}</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '6px', fontSize: '12px', color: '#e5e5e5' }}>
                        <span style={{ display: 'inline-block', width: '8px', height: '8px', borderRadius: '50%', backgroundColor: customTooltip.color }} />
                        <span style={{ opacity: 0.85 }}>Window</span>
                        <span style={{ marginLeft: 'auto', textAlign: 'right' }}>{customTooltip.windowStr}</span>
                    </div>
                </div>
            )}
        </div>
    )
}

export default ResultLineGraph
