"use client"

import { Modal } from "antd"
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
import moment from "moment"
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

const ViewAllStatsModal = ({
    setOpen,
    open,
    timeStamp,
    metrics,
    typingPerformance,
}: {
    setOpen: (open: boolean) => void
    open: boolean
    timeStamp: string
    metrics: string
    typingPerformance: any
}) => {

    const labels =
        typingPerformance?.labels?.map((r: any) =>
            moment(r).format("DD-MM-YY")
        ) || []

    const dataValues = typingPerformance?.data || []

    const data = {
        labels,
        datasets: [
            {
                data: dataValues,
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
    }

    const options: ChartOptions<"line"> = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: { display: false },
        },
        scales: {
            x: {
                ticks: { color: "#9ca3af" },
                grid: { color: "rgba(255,255,255,0.1)" },
            },
            y: {
                beginAtZero: true,
                ticks: { color: "#9ca3af" },
                grid: { color: "rgba(255,255,255,0.1)" },
            },
        },
    }

    return (
        <Modal
            open={open}
            onCancel={() => setOpen(false)}
            footer={null}
            width="95vw"
            style={{ maxWidth: "1200px" }}
            rootClassName="custom-modal"
            styles={{
                container: {
                    backgroundColor: "#202623",
                },
                body: {
                    backgroundColor: "#202623",
                },
            }}
        >
            {/* 🔥 IMPORTANT: fixed height */}
            <div className="p-2">
                <h2 className="font-bold mb-4 text-primary capitalize">{timeStamp}&nbsp; - &nbsp;{metrics.toUpperCase()}</h2>
                <div className="h-[400px] md:h-[500px] overflow-x-auto">
                    <div className="min-w-[1000px] h-full">
                        <Line data={data} options={options} />
                    </div>
                </div>
            </div>
        </Modal>
    )
}

export default ViewAllStatsModal