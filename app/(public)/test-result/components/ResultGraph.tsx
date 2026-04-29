import { Segmented } from 'antd';
import { useState } from 'react';

import ResultLineGraph from './ResultLineGraph';
import ResultScatterGraph from './ResultScatterGraph';

interface ResultGraphProps {
    result: any
}

const ResultGraph = ({ result }: ResultGraphProps) => {
    const [graphStyle, setGraphStyle] = useState<'scatter' | 'line'>('scatter')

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
            {graphStyle === 'scatter' ? (
                <ResultScatterGraph result={result} />
            ) : (
                <ResultLineGraph result={result} />
            )}
        </div>
    )
}

export default ResultGraph
