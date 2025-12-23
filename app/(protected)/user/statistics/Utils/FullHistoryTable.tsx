'use client'
import ReactPaginate from 'react-paginate'
import { HiChevronLeft, HiChevronRight } from 'react-icons/hi'
import { DownArrow, ShareIcon } from '@/app/icons'
import { useDispatch, useSelector } from 'react-redux'
import { AppDispatch, RootState } from '@/store/store'
import { useEffect } from 'react'
import { getTestResults } from '@/slices/testSlice'
import moment from 'moment'
import { Tag } from 'antd'
import ApiWaitLoader from '@/app/components/Loaders/ApiWaitLoader'
import NoDataFound from '@/app/components/NoDataFound'

const FullHistoryTable = () => {

    const columns = [
        { label: 'Date & Time', width: '' },
        { label: 'Duration', width: '15%' },
        { label: 'WPM', width: '15%' },
        { label: 'Accuracy', width: '20%' },
        { label: 'Key Pressed', width: '15%' },
        { label: 'Correct Char.', width: '15%' },
        { label: 'Incorrent Char.', width: '15%' },
        { label: 'WPM', width: '15%' },
        { label: 'Completed', width: '15%' },
        { label: 'Result', width: '20%' },
    ]

    const dispatch = useDispatch<AppDispatch>();
    const { testResults, resultsLoading, pagination } = useSelector((state: RootState) => state.test);

    useEffect(() => {
        dispatch(getTestResults({ page: 1, limit: 20 }))
    }, [dispatch])

    const onPageChange = (e: number) => { }

    console.log('testResults', testResults);

    return (
        <div className='flex flex-col items-center gap-5'>
            {
                resultsLoading ?
                    <ApiWaitLoader /> :
                    testResults?.length > 0 ?
                        <>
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
                                        testResults?.map((data: any, index: number) =>
                                            <tr key={index} className="group hover:bg-[#1c1f1d] transition">
                                                <td className="border border-[#3A3F3C] text-[#EAE8E4] px-4 py-2 text-[12px]">{moment(data.createdAt).format('DD-MM-YYYY hh:mm a')}</td>
                                                <td className="border border-[#3A3F3C] text-[#EAE8E4] px-4 py-2 text-[12px]">{data.duration}s</td>
                                                <td className="border border-[#3A3F3C] text-[#EAE8E4] px-4 py-2 text-[12px]">{data.wpm}</td>
                                                <td className="border border-[#3A3F3C] text-[#EAE8E4] px-4 py-2 text-[12px]">{data.accuracy}%</td>
                                                <td className="border border-[#3A3F3C] text-[#EAE8E4] px-4 py-2 text-[12px]">{data.totalKeyPressed}</td>
                                                <td className="border border-[#3A3F3C] text-[#EAE8E4] px-4 py-2 text-[12px]">{data.correctChars}</td>
                                                <td className="border border-[#3A3F3C] text-[#EAE8E4] px-4 py-2 text-[12px]">{data.incorrectChars}</td>
                                                <td className="border border-[#3A3F3C] text-[#EAE8E4] px-4 py-2 text-[12px]">{data.wpm}</td>
                                                <td className="border border-[#3A3F3C] text-[#EAE8E4] px-4 py-2 text-[12px] text-center">{data.completed ? <Tag color="green" variant="solid">Completed</Tag> : <Tag variant='solid' color="volcano">No</Tag>}</td>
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
                        </> :
                        <NoDataFound />
            }
        </div>
    )
}

export default FullHistoryTable