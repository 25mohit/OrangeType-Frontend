import { Scatter } from '@ant-design/plots';

interface ResultGraphProps {
    result: any
}

const ResultGraph = ({ result }: ResultGraphProps) => {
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
        <div className='max-w-full overflow-x-auto'>
            <Scatter {...config} />
        </div>
    )
}

export default ResultGraph