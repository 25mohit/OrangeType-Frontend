import { Segmented } from 'antd';
import { useState } from 'react';
import { MdScatterPlot, MdShowChart } from 'react-icons/md';

import ResultLineGraph from './ResultLineGraph';
import ResultScatterGraph from './ResultScatterGraph';

interface ResultGraphProps {
    result: any
}

const ResultGraph = ({ result }: ResultGraphProps) => {
    const [graphStyle, setGraphStyle] = useState<'scatter' | 'line'>('line')

    return (
        <div className='max-w-full'>
            <div className='flex justify-end mb-2'>
                <Segmented
                    value={graphStyle}
                    onChange={(v) => setGraphStyle(v as 'scatter' | 'line')}
                    options={[
                        { 
                            label: (
                                <div className="flex items-center justify-center p-1 text-lg" title="Line Graph">
                                    <MdShowChart />
                                </div>
                            ), 
                            value: 'line' 
                        },
                        { 
                            label: (
                                <div className="flex items-center justify-center p-1 text-lg" title="Scatter Graph">
                                    <MdScatterPlot />
                                </div>
                            ), 
                            value: 'scatter' 
                        },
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
