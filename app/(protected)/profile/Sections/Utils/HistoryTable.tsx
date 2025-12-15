import React from 'react'

const HistoryTable = () => {
    const sampleData = [
        { date: '13/12/2025', duration: '5 mins', wpm: '72', accuracy: '98%' },
        { date: '12/12/2025', duration: '10 mins', wpm: '68', accuracy: '96%' },
        { date: '11/12/2025', duration: '7 mins', wpm: '75', accuracy: '99%' },
        { date: '10/12/2025', duration: '15 mins', wpm: '64', accuracy: '94%' },
        { date: '09/12/2025', duration: '8 mins', wpm: '70', accuracy: '97%' },
        { date: '08/12/2025', duration: '6 mins', wpm: '73', accuracy: '98%' },
        { date: '07/12/2025', duration: '12 mins', wpm: '66', accuracy: '95%' },
        { date: '06/12/2025', duration: '5 mins', wpm: '78', accuracy: '99%' },
        { date: '05/12/2025', duration: '20 mins', wpm: '62', accuracy: '93%' },
        { date: '04/12/2025', duration: '9 mins', wpm: '71', accuracy: '97%' },

        { date: '03/12/2025', duration: '14 mins', wpm: '65', accuracy: '95%' },
        { date: '02/12/2025', duration: '6 mins', wpm: '74', accuracy: '98%' },
        { date: '01/12/2025', duration: '11 mins', wpm: '69', accuracy: '96%' },
        { date: '30/11/2025', duration: '7 mins', wpm: '76', accuracy: '99%' },
        { date: '29/11/2025', duration: '16 mins', wpm: '63', accuracy: '94%' },
        { date: '28/11/2025', duration: '8 mins', wpm: '72', accuracy: '97%' },
        { date: '27/11/2025', duration: '5 mins', wpm: '79', accuracy: '99%' },
        { date: '26/11/2025', duration: '13 mins', wpm: '67', accuracy: '95%' },
    ]

    return (
        <div>
            <table className="w-full border border-collapse table-fixed">
                <thead>
                    <tr className="border-b ">
                        <th className="border  border-[#3A3F3C] px-4 py-2 text-[12px] text-left w-[25%]">Date</th>
                        <th className="border  border-[#3A3F3C] px-4 py-2 text-[12px] text-left w-[20%]">Duration</th>
                        <th className="border  border-[#3A3F3C] px-4 py-2 text-[12px] text-left w-[15%]">WPM</th>
                        <th className="border  border-[#3A3F3C] px-4 py-2 text-[12px] text-left w-[20%]">Accuracy</th>

                    </tr>
                </thead>
                <tbody>
                    {
                        sampleData?.map((data, index) =>
                            <tr key={index}>
                                <td className="border  border-[#3A3F3C] px-4 py-2 text-[12px]">{data.date}</td>
                                <td className="border  border-[#3A3F3C] px-4 py-2 text-[12px]">{data.duration}</td>
                                <td className="border  border-[#3A3F3C] px-4 py-2 text-[12px]">{data.wpm}</td>
                                <td className="border  border-[#3A3F3C] px-4 py-2 text-[12px]">{data.accuracy}</td>
                            </tr>
                        )
                    }
                </tbody>
            </table>
        </div>
    )
}

export default HistoryTable