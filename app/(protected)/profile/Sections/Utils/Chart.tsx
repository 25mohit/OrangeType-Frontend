"use client"

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend,
  ChartOptions,
  ScriptableContext,
} from "chart.js"
import { Line } from "react-chartjs-2"

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend
)

export default function TypingPerformanceChart() {
  const data = {
    labels: ["2", "3", "4", "5", "6", "7", "8", "9"],
    datasets: [
      {
        data: [15, 20, 35, 42, 18, 24, 42, 50],
        borderColor: "#22c55e",
        borderWidth: 2,
        tension: 0.4,
        pointRadius: 0,
        fill: true,
        backgroundColor: (ctx: ScriptableContext<"line">) => {
          const chart = ctx.chart
          const { ctx: canvas, chartArea } = chart

          if (!chartArea) return "rgba(34,197,94,0.1)"

          const gradient = canvas.createLinearGradient(
            0,
            chartArea.top,
            0,
            chartArea.bottom
          )
          gradient.addColorStop(0, "rgba(34,197,94,0.4)")
          gradient.addColorStop(1, "rgba(34,197,94,0)")

          return gradient
        },
      },
    ],
  }

  const options: ChartOptions<"line"> = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: "#111827",
        titleColor: "#ffffff",
        bodyColor: "#ffffff",
      },
    },
    scales: {
      x: {
        grid: {
          color: "rgba(255,255,255,0.1)",
        },
        ticks: {
          color: "#9ca3af",
        },
      },
      y: {
        min: 10,
        max: 50,
        ticks: {
          stepSize: 10,
          color: "#9ca3af",
        },
        grid: {
          color: "rgba(255,255,255,0.1)",
        },
      },
    },
  }

  return (
    <div className="h-[250px] p-4 mx-4">
      <Line data={data} options={options} />
    </div>
  )
}
