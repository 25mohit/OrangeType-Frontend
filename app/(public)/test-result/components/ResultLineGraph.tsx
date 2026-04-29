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
    const cx = event?.clientX ?? event?.nativeEvent?.clientX
    const cy = event?.clientY ?? event?.nativeEvent?.clientY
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
            location: 'ResultLineGraph:pickNearestSeriesGroupIndexFallback',
            message: 'Y distance fallback',
            data: {
                xSec,
                my,
                canvasH: rect.height,
                coordBox: { x: cOpt.x, y: cOpt.y, w: cOpt.width, h: cOpt.height },
                perSeries,
                best,
                chartMissing: !chart,
            },
            timestamp: Date.now(),
        }),
    }).catch(() => {})
    // #endregion

    return best
}

function resolveSeriesGroupIndex(
    groups: TooltipItemRow[][],
    event: any,
    chart: any,
    xSec: number,
): number {
    const hit = pickSeriesIndexFromElementStack(event, groups)
    if (hit !== null) {
        // #region agent log
        fetch('http://127.0.0.1:7855/ingest/aec33a56-25f3-40bb-92bf-3936cb39c001', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'X-Debug-Session-Id': 'eb7902' },
            body: JSON.stringify({
                sessionId: 'eb7902',
                hypothesisId: 'H3',
                location: 'ResultLineGraph:resolveSeriesGroupIndex',
                message: 'domHit',
                data: {
                    domIdx: hit,
                    chartRefNull: chart == null,
                    xSec,
                    groupSeriesLabels: groups.map((g) =>
                        String(g.find((r) => r.name === 'Series')?.value ?? ''),
                    ),
                },
                timestamp: Date.now(),
            }),
        }).catch(() => {})
        // #endregion
        return hit
    }
    const fb = pickNearestSeriesGroupIndexFallback(groups, event, chart, xSec)
    // #region agent log
    fetch('http://127.0.0.1:7855/ingest/aec33a56-25f3-40bb-92bf-3936cb39c001', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'X-Debug-Session-Id': 'eb7902' },
        body: JSON.stringify({
            sessionId: 'eb7902',
            hypothesisId: 'H3',
            location: 'ResultLineGraph:resolveSeriesGroupIndex',
            message: 'fallbackOnly',
            data: {
                fallbackIdx: fb,
                chartRefNull: chart == null,
                xSec,
                groupSeriesLabels: groups.map((g) =>
                    String(g.find((r) => r.name === 'Series')?.value ?? ''),
                ),
            },
            timestamp: Date.now(),
        }),
    }).catch(() => {})
    // #endregion
    return fb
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

const ResultLineGraph = ({ result }: ResultLineGraphProps) => {
    const lineData = useMemo(() => buildRollingWpmLineData(result), [result])
    const lineChartRef = useRef<any>(null)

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
            // #region agent log
            const chosenSeries = String(chosen.find((r) => r.name === 'Series')?.value ?? '')
            fetch('http://127.0.0.1:7855/ingest/aec33a56-25f3-40bb-92bf-3936cb39c001', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', 'X-Debug-Session-Id': 'eb7902' },
                body: JSON.stringify({
                    sessionId: 'eb7902',
                    hypothesisId: 'H4',
                    location: 'ResultLineGraph:rollingLineTooltipRender',
                    message: 'tooltip chosen',
                    data: { idx, chosenSeries, titleStr, groupsLen: groups.length },
                    timestamp: Date.now(),
                }),
            }).catch(() => {})
            // #endregion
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
        point: {
            shape: 'circle',
            sizeField: 3,
            shapeField: 'circle',
            tooltip: rollingLineTooltip,
        },
        interaction: {
            tooltip: {
                shared: false,
                series: true,
                crosshairs: false,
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

    return <Line {...lineConfig} />
}

export default ResultLineGraph
