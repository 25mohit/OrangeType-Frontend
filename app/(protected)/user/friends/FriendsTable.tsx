'use client'
import { AngryIcon, ChallengeIcon, CrossIcon, DotMenu, ReportIcon } from '@/app/icons'
import { Dropdown, type MenuProps } from 'antd';
import { HiChevronLeft, HiChevronRight } from 'react-icons/hi';
import ReactPaginate from 'react-paginate';

const FriendsTable = () => {

    const columns = [
        { label: 'Name', width: '15%' },
        { label: 'Friends', width: '10%' },
        { label: 'Followers', width: '10%' },
        { label: 'Following', width: '10%' },
        { label: 'Total Tests', width: '10%' },
        { label: 'WPM', width: '10%' },
        { label: 'Accuracy', width: '10%' },
        { label: 'Total Matches', width: '10%' },
        { label: 'Win %', width: '7%' },
        { label: 'Challenge', width: '10%' },
        { label: '', width: '' },
    ]

    const data = [
        { name: 'prince-123', friends: 465, followers: '10k', following: '10', totalTests: 400, wpm: 30, accuracy: '90%', totalMatches: 100, winPercentage: '100%', challenge: <ChallengeIcon /> },
        { name: 'prince-123', friends: 465, followers: '10k', following: '10', totalTests: 400, wpm: 30, accuracy: '90%', totalMatches: 100, winPercentage: '100%', challenge: <ChallengeIcon /> },
        { name: 'prince-123', friends: 465, followers: '10k', following: '10', totalTests: 400, wpm: 30, accuracy: '90%', totalMatches: 100, winPercentage: '100%', challenge: <ChallengeIcon /> },
        { name: 'prince-123', friends: 465, followers: '10k', following: '10', totalTests: 400, wpm: 30, accuracy: '90%', totalMatches: 100, winPercentage: '100%', challenge: <ChallengeIcon /> },
        { name: 'prince-123', friends: 465, followers: '10k', following: '10', totalTests: 400, wpm: 30, accuracy: '90%', totalMatches: 100, winPercentage: '100%', challenge: <ChallengeIcon /> },
        { name: 'prince-123', friends: 465, followers: '10k', following: '10', totalTests: 400, wpm: 30, accuracy: '90%', totalMatches: 100, winPercentage: '100%', challenge: <ChallengeIcon /> },
        { name: 'prince-123', friends: 465, followers: '10k', following: '10', totalTests: 400, wpm: 30, accuracy: '90%', totalMatches: 100, winPercentage: '100%', challenge: <ChallengeIcon /> },
        { name: 'prince-123', friends: 465, followers: '10k', following: '10', totalTests: 400, wpm: 30, accuracy: '90%', totalMatches: 100, winPercentage: '100%', challenge: <ChallengeIcon /> },
        { name: 'prince-123', friends: 465, followers: '10k', following: '10', totalTests: 400, wpm: 30, accuracy: '90%', totalMatches: 100, winPercentage: '100%', challenge: <ChallengeIcon /> },
        { name: 'prince-123', friends: 465, followers: '10k', following: '10', totalTests: 400, wpm: 30, accuracy: '90%', totalMatches: 100, winPercentage: '100%', challenge: <ChallengeIcon /> },
        { name: 'prince-123', friends: 465, followers: '10k', following: '10', totalTests: 400, wpm: 30, accuracy: '90%', totalMatches: 100, winPercentage: '100%', challenge: <ChallengeIcon /> },
        { name: 'prince-123', friends: 465, followers: '10k', following: '10', totalTests: 400, wpm: 30, accuracy: '90%', totalMatches: 100, winPercentage: '100%', challenge: <ChallengeIcon /> },
        { name: 'prince-123', friends: 465, followers: '10k', following: '10', totalTests: 400, wpm: 30, accuracy: '90%', totalMatches: 100, winPercentage: '100%', challenge: <ChallengeIcon /> },
    ]

    const items: MenuProps['items'] = [
        {
            key: '1',
            label: <CrossIcon />
        },
        {
            key: '2',
            label: <AngryIcon />
        },
        {
            key: '3',
            label: <ReportIcon />
        },
    ];

    const onPageChange = (e: number) => { }

    return (
        <div className='flex w-full flex-col items-center gap-5'>
            <table className="w-full border-separate border-spacing-y-3">
                <thead>
                    <tr>
                        {
                            columns.map((column, index) => (
                                <th className='text-disabled text-left pb-1' key={index} style={{ width: column.width }}>{column.label}</th>
                            ))
                        }
                    </tr>
                </thead>
                <tbody>
                    {
                        data?.map((dt, index) =>
                            <tr key={index} className='text-gray-300'>
                                <td>{dt.name}</td>
                                <td>{dt.friends}</td>
                                <td>{dt.followers}</td>
                                <td>{dt.following}</td>
                                <td>{dt.totalTests}</td>
                                <td>{dt.wpm}</td>
                                <td>{dt.accuracy}</td>
                                <td>{dt.totalMatches}</td>
                                <td>{dt.winPercentage}</td>
                                <td className='flex justify-center'><ChallengeIcon className='cursor-pointer' style={{ fill: '#B65D1D' }} /></td>
                                <td>
                                    <Dropdown menu={{ items }} placement="topLeft" arrow>
                                        <span className='cursor-pointer inline-block'>
                                            <DotMenu />
                                        </span>
                                    </Dropdown>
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

export default FriendsTable