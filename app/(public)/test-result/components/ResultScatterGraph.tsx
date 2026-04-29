import { Scatter } from '@ant-design/plots';
import { useMemo } from 'react';

export interface ResultScatterGraphProps {
    result: any
}

function buildScatterData(result: any) {
    const correct = (result?.correctWords || []).map((w: any) => ({
        word: w.word,
        typedAt: w.typedAt,
        length: w.word.length,
        type: 'Correct',
    }))

    const wrong = (result?.wrongWords || []).map((w: any) => ({
        word: w.word,
        typedAt: w.typedAt,
        length: w.word.length,
        errors: w.wrongLetters?.length || 1,
        type: 'Wrong',
    }))

    return [...correct, ...wrong]
}

const ResultScatterGraph = ({ result }: ResultScatterGraphProps) => {
    const data = useMemo(() => buildScatterData(result), [result])

    const config = {
        data,
        xField: 'typedAt',
        yField: 'length',
        colorField: 'type',
        shapeField: 'circle',
        size: 5,
        theme: 'dark',
        scale: {
            color: {
                domain: ['Correct', 'Wrong'],
                range: ['#22C55E', '#EF4444'],
            },
        },

        style: {
            stroke: (d: any) => (d.type === 'Wrong' ? '#EF4444' : '#22C55E'),
            lineWidth: 2,
            fillOpacity: 0.8,
        },

        tooltip: {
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

        state: {
            active: {
                element: { lineWidth: 3, stroke: '#fff' },
            },
        },
        axis: {
            x: { title: 'Time (seconds)', labelFill: '#fff', titleFill: '#fff' },
            y: { title: 'Word Length', labelFill: '#fff', titleFill: '#fff' },
        },
    }

    return <Scatter {...config} />
}

export default ResultScatterGraph
