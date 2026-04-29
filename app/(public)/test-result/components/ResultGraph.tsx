import { Line, Scatter } from '@ant-design/plots';
import { Segmented } from 'antd';
import { useMemo, useState } from 'react';

interface ResultGraphProps {
    result: any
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

    const lineData = useMemo(() => {
        const sorted = [...buildGraphData(result)].sort((a, b) => a.typedAt - b.typedAt)
        let n = 0
        const durationSec = Number(result?.duration) || 0
        return sorted.map((row) => {
            n += 1
            const timeProgressPct =
                durationSec > 0 ? Math.min(100, Math.round((row.typedAt / durationSec) * 100)) : null
            return {
                ...row,
                _series: 'words',
                progressWords: n,
                timeProgressPct,
            }
        })
    }, [result])

    const lineConfig = {
        data: lineData,
        xField: 'typedAt',
        yField: 'progressWords',
        seriesField: '_series',
        theme: 'dark',
        style: {
            stroke: '#64748b',
            lineWidth: 2,
        },
        point: {
            sizeField: 5,
            shapeField: 'circle',
            style: {
                fill: (d: { type?: string }) => (d.type === 'Wrong' ? '#EF4444' : '#22C55E'),
                stroke: (d: { type?: string }) => (d.type === 'Wrong' ? '#b91c1c' : '#15803d'),
                lineWidth: 1,
            },
        },
        tooltip: {
            title: (d: any) => `Word : ${d.word}`,
            items: [
                (d: any) => ({
                    name: 'Time',
                    value: `${d.typedAt}s`,
                }),
                (d: any) => ({
                    name: 'Words completed',
                    value: d.progressWords,
                }),
                (d: any) => ({
                    name: 'Test time used',
                    value:
                        d.timeProgressPct != null ? `${d.timeProgressPct}%` : '—',
                }),
                (d: any) => ({
                    name: 'Status',
                    value: d.errors ? `❌ Errors: ${d.errors}` : '✅',
                    color: d.type === 'Wrong' ? '#EF4444' : '#22C55E',
                }),
            ],
        },
        axis: {
            x: { title: 'Time (seconds)', labelFill: '#fff', titleFill: '#fff' },
            y: {
                title: 'Words completed (progress)',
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