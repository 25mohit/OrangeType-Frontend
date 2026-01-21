'use client'
import React from 'react'
import { Line } from '@ant-design/plots';

const data = [
    // ───── YOU ─────
    {
        time: 0,
        total: 2,
        player: 'You',
        right: 2,
        wrong: 0,
        backspace: 1,
        wrongWords: []
    },
    {
        time: 5,
        total: 6,
        player: 'You',
        right: 5,
        wrong: 1,
        backspace: 2,
        wrongWords: ['teh']
    },
    {
        time: 10,
        total: 11,
        player: 'You',
        right: 9,
        wrong: 2,
        backspace: 3,
        wrongWords: ['becuase', 'wierd']
    },
    {
        time: 15,
        total: 17,
        player: 'You',
        right: 15,
        wrong: 2,
        backspace: 4,
        wrongWords: ['wierd']
    },
    {
        time: 20,
        total: 23,
        player: 'You',
        right: 21,
        wrong: 2,
        backspace: 5,
        wrongWords: []
    },
    {
        time: 25,
        total: 29,
        player: 'You',
        right: 27,
        wrong: 2,
        backspace: 5,
        wrongWords: []
    },
    {
        time: 27,
        total: 20,
        player: 'You',
        right: 27,
        wrong: 2,
        backspace: 5,
        wrongWords: []
    },
    {
        time: 30,
        total: 35,
        player: 'You',
        right: 33,
        wrong: 2,
        backspace: 6,
        wrongWords: []
    },

    // ───── OPPONENT ─────
    {
        time: 0,
        total: 1,
        player: 'Opponent',
        right: 1,
        wrong: 0,
        backspace: 1,
        wrongWords: []
    },
    {
        time: 5,
        total: 5,
        player: 'Opponent',
        right: 4,
        wrong: 1,
        backspace: 3,
        wrongWords: ['quik']
    },
    {
        time: 10,
        total: 9,
        player: 'Opponent',
        right: 7,
        wrong: 2,
        backspace: 4,
        wrongWords: ['acommodate']
    },
    {
        time: 15,
        total: 14,
        player: 'Opponent',
        right: 11,
        wrong: 3,
        backspace: 5,
        wrongWords: ['definately']
    },
    {
        time: 20,
        total: 18,
        player: 'Opponent',
        right: 15,
        wrong: 3,
        backspace: 6,
        wrongWords: []
    },
    {
        time: 25,
        total: 22,
        player: 'Opponent',
        right: 19,
        wrong: 3,
        backspace: 6,
        wrongWords: []
    },
    {
        time: 30,
        total: 26,
        player: 'Opponent',
        right: 23,
        wrong: 3,
        backspace: 7,
        wrongWords: []
    },
]

const DataChart = () => {
    const config = {
        data,
        xField: 'time',
        yField: 'total',
        seriesField: 'player',
        colorField: 'player',
        color: ['#3b82f6', '#22c55e'],
        height: 500,

        // shapeField: 'trail',
        // smooth: true,

        // 🎨 FORCE COLORS
        // color: ({ player }: any) => {
        //     if (player === 'You') return '#3b82f6'      // blue
        //     if (player === 'Opponent') return '#22c55e' // green
        //     return '#999'
        // },

        xAxis: {
            title: {
                text: 'Time (seconds)',
                style: {
                    fill: '#fff',
                    fontSize: 14,
                },
            },
            label: {
                style: { fill: '#fff' },
            },
            line: { style: { stroke: '#fff' } },
            tickLine: { style: { stroke: '#fff' } },
        },

        yAxis: {
            title: {
                text: 'Words Typed',
                style: { fill: '#fff' },
            },
            label: { style: { fill: '#fff' } },
            grid: {
                line: {
                    style: { stroke: '#333', lineDash: [4, 4] },
                },
            },
        },

        legend: {
            itemName: { style: { fill: '#fff' } },
        },

        tooltip: {
            // domStyles: {
            //     'g2-tooltip': {
            //         background: '#111',
            //         color: '#fff',
            //         whiteSpace: 'pre-line',
            //     },
            // },
            // shared: false,
            // formatter: (datum: any) => {
            //     return {
            //         name: datum.player,
            //         value: `
            //         Time: ${datum.time}s
            //         Total: ${datum.total}
            //         Right: ${datum.right}
            //         Wrong: ${datum.wrong}
            //         Backspace: ${datum.backspace}
            //         ${datum.wrongWords?.length
            //                 ? `Wrong words: ${datum.wrongWords.join(', ')}`
            //                 : ''
            //             }
            //       `,
            //     }
            // },
        },
        theme: 'dark',
    }
    return (
        <div>
            <Line {...config} />
        </div >
    )
}

export default DataChart