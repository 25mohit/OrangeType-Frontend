"use client"

import ViewAllStatsModal from "@/app/components/Utils/Modals/ViewAllStatsModal";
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
import moment from "moment";
import { useState } from "react";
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

export default function TypingPerformanceChart({ timeStamp, metrics, typingPerformance }: { timeStamp: string, metrics: string, typingPerformance: any }) {

  // const labels = typingPerformance?.labels.map((r: any) =>
  //   moment(r).format("DD-MM-YY")
  // )

  const [openModal, setOpenModal] = useState(false)

  const maxLengthNo = 11
  const maxLength = typingPerformance?.labels?.length > maxLengthNo
  const labels = (maxLength
    ? typingPerformance?.labels.slice(-maxLengthNo)
    : typingPerformance?.labels
  )?.map((r: any) => moment(r).format("DD-MM-YY"))

  const datasetData = maxLength
    ? typingPerformance?.data.slice(-maxLengthNo)
    : typingPerformance?.data

  const fullLabels = typingPerformance?.labels?.map((r: any) =>
    moment(r).format("DD-MM-YY")
  )

  // const data = {
  //   labels,
  //   datasets: [
  //     {
  //       data: datasetData,
  //       borderColor: "#22c55e",
  //       borderWidth: 2,
  //       tension: 0.4,
  //       // pointRadius: ,
  //       pointHoverRadius: 4,

  //       fill: true,
  //       backgroundColor: (ctx: ScriptableContext<"line">) => {
  //         const chart = ctx.chart
  //         const { ctx: canvas, chartArea } = chart

  //         if (!chartArea) return "rgba(34,197,94,0.1)"

  //         const gradient = canvas.createLinearGradient(
  //           0,
  //           chartArea.top,
  //           0,
  //           chartArea.bottom
  //         )
  //         gradient.addColorStop(0, "rgba(34,197,94,0.4)")
  //         gradient.addColorStop(1, "rgba(34,197,94,0)")

  //         return gradient
  //       },
  //     },
  //   ],
  // }

  const createData = (labels: any, dataset: any) => ({
    labels,
    datasets: [
      {
        data: dataset,
        borderColor: "#22c55e",
        borderWidth: 2,
        tension: 0.4,
        pointHoverRadius: 4,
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
  })

  console.log('typingPerformance', typingPerformance)
  const options: ChartOptions<"line"> = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
    },
    scales: {
      x: {
        grid: {
          color: "rgba(255,255,255,0.1)",
        },
        ticks: {
          color: "#9ca3af",
          autoSkip: true,
        },
      },
      y: {
        beginAtZero: true,
        grace: "10%", // adds breathing space
        ticks: {
          color: "#9ca3af",
        },
        grid: {
          color: "rgba(255,255,255,0.1)",
        },
      },
    },
  }

  return (
    <div className="p-4 mx-4">
      <ViewAllStatsModal setOpen={setOpenModal} open={openModal} timeStamp={timeStamp} metrics={metrics} typingPerformance={typingPerformance} />
      <div className="h-[360px]">
        <Line data={createData(labels, datasetData)} options={options} />
      </div>
      {/* 👉 View All Button */}
      {maxLength && (
        <div className="flex justify-center mt-4">
          <button
            onClick={() => setOpenModal(true)}
            className="text-sm !text-secondary flex items-center gap-3 cursor-pointer"
          >
            View All
          </button>
        </div>
      )}
    </div>
  )
}
