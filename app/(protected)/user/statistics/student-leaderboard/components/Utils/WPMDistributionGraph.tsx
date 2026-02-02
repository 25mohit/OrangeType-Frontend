import React from 'react'
import { Column } from '@ant-design/plots';

     const stats = {
       "4-40": 11,
       "60-70": 22,
       "70-90": 22,
       "90-100": 10,
       "80-100": 10,
     }
const WPMDistributionGraph = () => {
    const config = {
        data: [
            { range: "4-40 WPM", attempts: stats?.["4-40"] ?? 11, color: "4-40 WPM" },
            { range: "60-70 WPM", attempts: stats?.["60-70"] ?? 22, color: "60-70 WPM" },
            { range: "70-90 WPM", attempts: stats?.["70-90"] ?? 22, color: "70-90 WPM" },
            { range: "90-100 WPM", attempts: stats?.["90-100"] ?? 10, color: "90-100 WPM" }
        ],
        xField: 'range',
        yField: 'attempts',
        colorField: 'color',
        height: 300,
        legend: {
            position: "bottom",
            itemName: {
              formatter: (text: string) => {
                const found = config?.data.find((d: any) => d.color === text);
                return `${text}  ${found?.attempts ?? 0} attempts`;
              },
            },
          },
      
          tooltip: {
            title: "WPM Range",
            formatter: (datum: any) => {
              return { name: "Attempts", value: datum.attempts };
            },
          },
      
          columnStyle: {
            radius: [10, 10, 0, 0],
          },
      
      
          // nice spacing between bars like your image
        //   minColumnWidth: 20,
        //   maxColumnWidth: 30,
      
          // optional: dark theme feel like screenshot
          theme: "classicDark",
      };
  return (
    <div>
        <Column {...config} />
    </div>
  )
}

export default WPMDistributionGraph