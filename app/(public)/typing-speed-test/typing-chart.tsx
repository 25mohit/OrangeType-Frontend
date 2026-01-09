'use client';

import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    LineElement,
    PointElement,
    Tooltip,
    Legend,
} from 'chart.js';
import { Line } from 'react-chartjs-2';

ChartJS.register(
    CategoryScale,
    LinearScale,
    LineElement,
    PointElement,
    Tooltip,
    Legend
);

export default function TypingChart() {
    const data = {
        labels: ['Day 1', 'Day 2', 'Day 3', 'Day 4', 'Day 5'],
        datasets: [
            {
                label: 'Typing Speed (WPM)',
                data: [32, 38, 42, 48, 55],
                borderColor: '#f97316', // orange
                backgroundColor: 'rgba(249, 115, 22, 0.15)',
                tension: 0.4,
                pointRadius: 4,
            },
        ],
    };

    const options = {
        responsive: true,
        plugins: {
            legend: {
                labels: {
                    color: '#d1d5db',
                },
            },
        },
        scales: {
            x: {
                ticks: {
                    color: '#9ca3af',
                },
                grid: {
                    color: '#1f2933',
                },
            },
            y: {
                ticks: {
                    color: '#9ca3af',
                },
                grid: {
                    color: '#1f2933',
                },
            },
        },
    };

    return (
        <div className="bg-[#121212] border border-gray-800 rounded-xl p-6">
            <Line data={data} options={options} />
            <p className="text-sm text-gray-500 mt-4">
                Example progress visualization based on consistent typing practice.
            </p>
        </div>
    );
}
