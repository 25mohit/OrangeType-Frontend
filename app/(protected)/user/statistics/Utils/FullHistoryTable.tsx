'use client'
import ReactPaginate from 'react-paginate'
import { HiChevronLeft, HiChevronRight } from 'react-icons/hi'
import { DownArrow, ShareIcon } from '@/app/icons'

const FullHistoryTable = () => {
    const sampleData = [
        { date: '13/12/2025 02:45 PM', duration: '5 mins', wpm: '72', accuracy: '98%', keyPressed: 200, correctWords: 150, incorrectWords: 30 },
        { date: '12/12/2025 02:45 PM', duration: '10 mins', wpm: '68', accuracy: '96%', keyPressed: 200, correctWords: 150, incorrectWords: 30 },
        { date: '11/12/2025 02:45 PM', duration: '7 mins', wpm: '75', accuracy: '99%', keyPressed: 200, correctWords: 150, incorrectWords: 30 },
        { date: '10/12/2025 02:45 PM', duration: '15 mins', wpm: '64', accuracy: '94%', keyPressed: 200, correctWords: 150, incorrectWords: 30 },
        { date: '09/12/2025 02:45 PM', duration: '8 mins', wpm: '70', accuracy: '97%', keyPressed: 200, correctWords: 150, incorrectWords: 30 },
        { date: '08/12/2025 02:45 PM', duration: '6 mins', wpm: '73', accuracy: '98%', keyPressed: 200, correctWords: 150, incorrectWords: 30 },
        { date: '07/12/2025 02:45 PM', duration: '12 mins', wpm: '66', accuracy: '95%', keyPressed: 200, correctWords: 150, incorrectWords: 30 },
        { date: '06/12/2025 02:45 PM', duration: '5 mins', wpm: '78', accuracy: '99%', keyPressed: 200, correctWords: 150, incorrectWords: 30 },
        { date: '05/12/2025 02:45 PM', duration: '20 mins', wpm: '62', accuracy: '93%', keyPressed: 200, correctWords: 150, incorrectWords: 30 },
        { date: '04/12/2025 02:45 PM', duration: '9 mins', wpm: '71', accuracy: '97%', keyPressed: 200, correctWords: 150, incorrectWords: 30 },
        { date: '03/12/2025 02:45 PM', duration: '14 mins', wpm: '65', accuracy: '95%', keyPressed: 200, correctWords: 150, incorrectWords: 30 },
        { date: '02/12/2025 02:45 PM', duration: '6 mins', wpm: '74', accuracy: '98%', keyPressed: 200, correctWords: 150, incorrectWords: 30 },
        { date: '01/12/2025 02:45 PM', duration: '11 mins', wpm: '69', accuracy: '96%', keyPressed: 200, correctWords: 150, incorrectWords: 30 },
        { date: '30/11/2025 02:45 PM', duration: '7 mins', wpm: '76', accuracy: '99%', keyPressed: 200, correctWords: 150, incorrectWords: 30 },
        { date: '29/11/2025 02:45 PM', duration: '16 mins', wpm: '63', accuracy: '94%', keyPressed: 200, correctWords: 150, incorrectWords: 30 },
    ]

    const columns = [
        { label: 'Date & Time', width: ''},
        { label: 'Duration', width: '15%'},
        { label: 'WPM', width: '15%'},
        { label: 'Accuracy', width: '20%'},
        { label: 'Key Pressed', width: '20%'},
        { label: 'Correct Words', width: '20%'},
        { label: 'Incorrect Words', width: ''},
        { label: 'Result', width: '20%'},
    ]

    const onPageChange = (e: number) => { }

    return (
        <div className='flex flex-col items-center gap-5'>
            <table className="w-full border border-collapse table-fixed">
                <thead>
                    <tr className="border-b ">
                        {
                            columns?.map((column, index) => <th key={index} className={`border border-[#3A3F3C] px-4 py-2 text-[12px] text-left w-[${column.width || '25%'}]`}>{column.label}</th>
                            )
                        }
                    </tr>
                </thead>
                <tbody>
                    {
                        sampleData?.map((data, index) =>
                            <tr key={index} className="group hover:bg-[#1c1f1d] transition">
                                <td className="border border-[#3A3F3C] text-[#EAE8E4] px-4 py-2 text-[12px]">{data.date}</td>
                                <td className="border border-[#3A3F3C] text-[#EAE8E4] px-4 py-2 text-[12px]">{data.duration}</td>
                                <td className="border border-[#3A3F3C] text-[#EAE8E4] px-4 py-2 text-[12px]">{data.wpm}</td>
                                <td className="border border-[#3A3F3C] text-[#EAE8E4] px-4 py-2 text-[12px]">{data.accuracy}</td>
                                <td className="border border-[#3A3F3C] text-[#EAE8E4] px-4 py-2 text-[12px]">{data.keyPressed}</td>
                                <td className="border border-[#3A3F3C] text-[#EAE8E4] px-4 py-2 text-[12px]">{data.correctWords}</td>
                                <td className="border border-[#3A3F3C] text-[#EAE8E4] px-4 py-2 text-[12px]">{data.incorrectWords}</td>
                                <td className="border border-[#3A3F3C] text-[#EAE8E4] px-4 py-2 text-[12px]">
                                    <div className='flex items-center gap-6'>
                                        <span className='cursor-pointer'>View</span>
                                        <div className='flex items-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200'>
                                            <ShareIcon style={{ cursor: 'pointer' }} width={16} height={16} />
                                            <DownArrow style={{ cursor: 'pointer' }} width={16} height={16} />
                                        </div>
                                    </div>
                                </td>
                            </tr>
                        )
                    }
                </tbody>
            </table>
            <ReactPaginate
                breakLabel="..."
                nextLabel={
                    <span className="flex items-center justify-center w-9 h-9">
                        <HiChevronRight size={18} />
                    </span>
                }
                previousLabel={
                    <span className="flex items-center justify-center w-9 h-9">
                        <HiChevronLeft size={18} />
                    </span>
                }
                onPageChange={(event) => onPageChange(event.selected + 1)}
                pageRangeDisplayed={3}
                marginPagesDisplayed={1}
                pageCount={10}
                renderOnZeroPageCount={null}
                containerClassName="flex items-center gap-2 text-white"
                pageClassName="w-9 h-9 rounded-lg bg-[#1c1f1d] text-[#666666]  cursor-pointer hover:bg-[#2a2f2c] transition"
                pageLinkClassName="flex items-center justify-center w-full h-full"
                activeClassName="!bg-[#F6851D]"
                activeLinkClassName="text-white cursor-pointer font-semibold"
                previousClassName="w-9 h-9 rounded-lg bg-[#1c1f1d]  hover:bg-[#2a2f2c]"
                nextClassName="w-9 h-9 rounded-lg bg-[#1c1f1d] hover:bg-[#2a2f2c]"
                breakClassName="w-9 h-9 rounded-lg bg-[#1c1f1d] text-[#666666]  cursor-pointer"
                breakLinkClassName="flex items-center justify-center w-full h-full"
                disabledClassName="opacity-40 cursor-not-allowed"
            />
        </div>
    )
}

export default FullHistoryTable