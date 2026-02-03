'use client'
import ReactPaginate from 'react-paginate'
import { HiChevronLeft, HiChevronRight } from 'react-icons/hi'
import { useDispatch, useSelector } from 'react-redux'
import { AppDispatch, RootState } from '@/store/store'
import { useEffect, useState } from 'react'
import moment from 'moment'
import { Dropdown, MenuProps, Tag } from 'antd'
import ApiWaitLoader from '@/app/components/Loaders/ApiWaitLoader'
import NoDataFound from '@/app/components/NoDataFound'
import { getTestResults } from '@/slices/testThunk'
import { DownArrow, ShareIcon } from '@/app/icons'
import { exportResultPDF } from '@/app/components/Utils/Funcitons'
import { TestState } from '@/slices/testSlice'

const FullHistoryTable = () => {

    const columns = [
        { label: 'Date & Time', width: '30%' },
        { label: 'Duration', width: '15%' },
        { label: 'Net WPM', width: '15%' },
        { label: 'Raw WPM', width: '15%' },
        { label: 'Accuracy', width: '15%' },
        { label: 'Key Pressed', width: '15%' },
        { label: 'Correct Words', width: '15%' },
        { label: 'Wrong Words', width: '15%' },
        { label: 'Status', width: '15%' },
        { label: 'Action', width: '15%' },
    ]
    const [limit, setLimit] = useState(15);


    const dispatch = useDispatch<AppDispatch>();
    const { testResults, resultsLoading, pagination } = useSelector((state: RootState) => state.testThunk);

    useEffect(() => {
        dispatch(getTestResults({ page: 1, limit }))
    }, [dispatch, limit])

    const onPageChange = (page: number) => {
        dispatch(getTestResults({ page, limit }))
    }

    const correctWordItems =
        testResults?.correctWords?.map((w: any, index: number) => ({
            key: index.toString(),
            label: (
                <div className='flex justify-between w-35'>
                    <span className="text-gray-800 font-medium">
                        {w.word}
                    </span>
                    -
                    <span>{w.typedAt.toFixed(1)}s</span>
                </div>
            ),
        })) || []
    const WrongWordItems =
        testResults?.wrongWords?.map((w: any, index: number) => ({
            key: index.toString(),
            label: (
                <div className='flex justify-between w-35'>
                    <span className="text-gray-800 font-medium">
                        {w.word}
                    </span>
                    -
                    <span>{w.typedAt.toFixed(1)}s</span>
                </div>
            ),
        })) || []


    const exportResultToCSV = (result: TestState) => {
        if (!result) return

        const rows: string[][] = []

        // ===== SUMMARY =====
        rows.push(['SECTION', 'FIELD', 'VALUE'])
        rows.push(['SUMMARY', 'Net WPM', String(result.netWPM)])
        rows.push(['SUMMARY', 'Raw WPM', String(result.rawWPM)])
        rows.push(['SUMMARY', 'Accuracy', `${result.accuracy}%`])
        rows.push(['SUMMARY', 'Duration (s)', String(result.duration)])
        rows.push(['SUMMARY', 'Correct Words', String(result.correctWords.length)])
        rows.push(['SUMMARY', 'Wrong Words', String(result.wrongWords.length)])
        rows.push(['SUMMARY', 'Backspaces', String(result.backspaceCount)])
        rows.push([])

        // ===== CORRECT WORDS =====
        rows.push(['SECTION', 'WORD', 'TYPED_AT (s)'])
        result.correctWords.forEach((w) => {
            rows.push(['CORRECT_WORD', w.word, w.typedAt.toFixed(3)])
        })
        rows.push([])

        // ===== WRONG WORDS =====
        rows.push(['SECTION', 'WORD', 'TYPED_AT (s)', 'WRONG_LETTERS'])
        result.wrongWords.forEach((w) => {
            rows.push([
                'WRONG_WORD',
                w.word,
                w.typedAt.toFixed(3),
                (w.wrongLetters || [])
                    .map(
                        (wl) =>
                            `Expected- ${wl.expected} - Typed- ${wl.typed} @${wl.index}`
                    )
                    .join('|'),
            ])
        })

        const csvContent =
            'data:text/csv;charset=utf-8,' +
            rows.map((r) => r.join(',')).join('\n')

        const link = document.createElement('a')
        link.href = encodeURI(csvContent)
        link.download = `orangetype-full-result-${Date.now()}.csv`
        link.click()
    }

    const formatDateTime = () => {
        const d = new Date()

        const date = d.toLocaleDateString('en-GB', {
            day: '2-digit',
            month: 'short',
            year: 'numeric',
        })

        const time = d.toLocaleTimeString('en-US', {
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            hour12: true,
        })

        return `${date}, ${time}`
    }

    const handlePDFExport = (data: any) => {
        if (!data) return

        exportResultPDF({
            result: data,
            generatedAt: formatDateTime()
        })
    }

    const exportMenu: MenuProps['items'] = [
        {
            key: 'export',
            label: 'Export as',
            children: [
                {
                    key: 'export-pdf',
                    label: 'PDF',
                },
                {
                    key: 'export-csv',
                    label: 'CSV',
                },
            ],
        },
    ]

    return (
        <div className='flex flex-col gap-5'>
            {
                resultsLoading ?
                    <div className='flex items-center justify-center'>
                        <ApiWaitLoader />
                    </div> :
                    testResults?.length > 0 ?
                        <>
                            <div className='w-full overflow-x-auto'>
                                <table className="min-w-full border border-collapse table-fixed">
                                    <thead>
                                        <tr className="border-b">
                                            {
                                                columns?.map((column, index) => <th key={index} className={`border border-[#3A3F3C] px-4 py-2 text-[14px] text-left w-[${column.width}]`}>{column.label}</th>
                                                )
                                            }
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {
                                            testResults?.map((data: any, index: number) =>
                                                <tr key={index} className="group hover:bg-[#1c1f1d] transition">
                                                    <td className="border border-[#3A3F3C] text-[#EAE8E4] px-4 py-2 text-sm whitespace-nowrap">{moment(data.createdAt).format('DD-MM-YYYY hh:mm a')}</td>
                                                    <td className="border border-[#3A3F3C] text-[#EAE8E4] px-4 py-2 text-sm">{data.duration}s</td>
                                                    <td className="border border-[#3A3F3C] text-[#EAE8E4] px-4 py-2 text-sm">{data.netWpm}</td>
                                                    <td className="border border-[#3A3F3C] text-[#EAE8E4] px-4 py-2 text-sm">{data.rawWpm}</td>
                                                    <td className="border border-[#3A3F3C] text-[#EAE8E4] px-4 py-2 text-sm">{data.accuracy}%</td>
                                                    <td className="border border-[#3A3F3C] text-[#EAE8E4] px-4 py-2 text-sm">{data.totalKeyPressed}</td>
                                                    <td className="border border-[#3A3F3C] text-[#EAE8E4] px-4 py-2 text-sm">
                                                        <Dropdown menu={{ items: correctWordItems }}>
                                                            {data.correctWords?.length}
                                                        </Dropdown>
                                                    </td>
                                                    <td className="border border-[#3A3F3C] text-[#EAE8E4] px-4 py-2 text-sm">
                                                        <Dropdown menu={{ items: WrongWordItems }}>
                                                            {data.wrongWords?.length}
                                                        </Dropdown>
                                                    </td>
                                                    <td className="border border-[#3A3F3C] text-[#EAE8E4] px-4 py-2 text-sm text-center">{data.completed ? <Tag color="green" variant="solid">Completed</Tag> : <Tag variant='solid' color="volcano">Not Comp.</Tag>}</td>
                                                    <td className="border border-[#3A3F3C] text-[#EAE8E4] px-4 py-2">
                                                        <div className='flex items-center gap-4'>
                                                            {/* <span className='cursor-pointer text-[12px]'>View</span> */}
                                                            <div className='flex items-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200'>
                                                                <ShareIcon style={{ cursor: 'pointer' }} width={16} height={16} />
                                                                <Dropdown menu={{
                                                                    items: exportMenu, onClick: ({ key }) => {
                                                                        if (key === 'export-pdf') {
                                                                            handlePDFExport(data)
                                                                        }

                                                                        if (key === 'export-csv') {
                                                                            exportResultToCSV(data!)
                                                                        }
                                                                    }
                                                                }}>
                                                                    <DownArrow className='cursor-pointer' style={{ cursor: 'pointer' }} width={16} height={16} />
                                                                </Dropdown>
                                                            </div>
                                                        </div>
                                                    </td>
                                                </tr>
                                            )
                                        }
                                    </tbody>
                                </table>
                            </div>
                            <footer className='w-full'>
                                <div className="flex max-sm:justify-center max-sm:gap-3 flex-wrap items-center justify-between w-full">
                                    <span className="text-xs text-gray-400">
                                        Showing {(pagination.page - 1) * pagination.limit + 1}-
                                        {Math.min(pagination.page * pagination.limit, pagination.totalRecords)} of {pagination.totalRecords} results
                                    </span>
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
                                        pageCount={pagination?.totalPages || 0}
                                        forcePage={(pagination?.page || 1) - 1}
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
                                    <div className="flex max-sm:mx-auto items-center gap-2">
                                        <span className="text-xs text-gray-400">Rows per page</span>

                                        <select
                                            value={limit}
                                            onChange={(e) => setLimit(Number(e.target.value))}
                                            className="bg-[#1c1f1d] border border-[#2a2f2c] text-white text-xs px-2 py-1 rounded-md outline-none cursor-pointer"
                                        >
                                            <option value={15}>15</option>
                                            <option value={30}>30</option>
                                            <option value={50}>50</option>
                                            <option value={100}>100</option>
                                        </select>
                                    </div>
                                </div>


                            </footer>
                        </> :
                        <NoDataFound />
            }
        </div>
    )
}

export default FullHistoryTable