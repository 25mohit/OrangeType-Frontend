'use client';

import TypingLoader from '@/app/components/Loaders/TypingLoader';
import {
    AngryIcon,
    ChallengeIcon,
    CrossIconUnfriend,
    DotMenu,
    ReportIcon,
} from '@/app/icons';

import { getExistingFriends, unFriend } from '@/slices/friendsSlice';
import { AppDispatch, RootState } from '@/store/store';
import { Dropdown, message, type MenuProps } from 'antd';
import Lottie from 'lottie-react';
import { useEffect, useState } from 'react';
import { HiChevronLeft, HiChevronRight } from 'react-icons/hi';
import ReactPaginate from 'react-paginate';
import { useDispatch, useSelector } from 'react-redux';
import lottieLoading from "@/app/assets/lotties/small-loading.json";
import { getSocket } from '@/lib/socket';

const columns = [
    { label: 'Name', width: '25%' },
    { label: 'Friends', width: '15%' },
    { label: 'Followers', width: '15%' },
    { label: 'Following', width: '15%' },
    { label: 'Total Tests', width: '15%' },
    { label: 'WPM', width: '10%' },
    { label: 'Accuracy', width: '10%' },
    // { label: 'Total Matches', width: '10%' },
    // { label: 'Win %', width: '7%' },
    { label: 'Challenge', width: '15%' },
    // { label: '', width: '20%' },
];

const FriendsTable = () => {
    const [currentPage, setCurrentPage] = useState(1);
    const [challengingUserId, setChallengingUserId] = useState<string | null>(null)

    const dispatch = useDispatch<AppDispatch>();
    const { isFriendsLoading, friends, findFriends, isSearchFriendsLoading, searchFriendsError } = useSelector(
        (state: RootState) => state.friends
    );

    useEffect(() => {
        dispatch(getExistingFriends({ page: currentPage, limit: 10 }));
    }, [currentPage]);

    const onPageChange = (event: { selected: number }) => {
        setCurrentPage(event.selected + 1); // ReactPaginate is 0-based
    };

    const items: MenuProps['items'] = [
        {
            key: '1', label: <CrossIconUnfriend
            // onClick={() => dispatch(unFriend({ friendId: dt?._id || '' }))}
            />
        },
        { key: '2', label: <AngryIcon />, disabled: true },
        { key: '3', label: <ReportIcon /> },
    ];
    const socket = getSocket()

    useEffect(() => {

        const clearLoading = () => {
            setChallengingUserId(null)
        }

        socket.on('match:accepted', clearLoading)
        socket.on('match:rejected', clearLoading)
        socket.on('match:timeout', clearLoading)

        return () => {
            socket.off('match:accepted', clearLoading)
            socket.off('match:rejected', clearLoading)
            socket.off('match:timeout', clearLoading)
        }
    }, [])

    const challengeFriendHandler = (dt: any) => {
        if (challengingUserId) return // 🚫 block double click

        setChallengingUserId(dt.id)

        socket.emit(
            'match:request',
            { toUserId: dt.id },
            (res: { ok: boolean; message?: string }) => {
                if (res?.ok) {
                    message.success(res.message || 'Challenge request sent')
                    setChallengingUserId(null)
                } else {
                    message.error(res?.message || 'Failed to send request')
                    setChallengingUserId(null)
                }
            }
        )
    }
    return (
        <div className="flex w-full overflow-x-auto flex-col gap-5">
            {/* ================= TABLE ================= */}
            <table className="w-full border-separate border-spacing-y-3">
                <thead>
                    <tr>
                        {columns.map((column, index) => (
                            <th
                                key={index}
                                className="text-disabled whitespace-nowrap text-left pb-1"
                                style={{ width: column.width }}
                            >
                                {column.label}
                            </th>
                        ))}
                    </tr>
                </thead>

                <tbody>
                    {!isFriendsLoading &&
                        friends?.data?.map((dt: any, index: number) => (
                            <tr key={index} className="text-gray-300">
                                <td>{dt.name}</td>
                                <td>{dt.friends}</td>
                                <td>{dt.followers}</td>
                                <td>{dt.following}</td>
                                <td>{dt.totalTests}</td>
                                <td>{dt.wpm}</td>
                                <td>{dt.accuracy}</td>
                                {/* <td>{dt.totalMatches}</td> */}
                                {/* <td>{dt.winPercentage}</td> */}
                                {/* <td className="flex justify-center">
                                    <ChallengeIcon
                                        onClick={() => challengeFriendHandler(dt)}
                                        className="cursor-pointer"
                                        style={{ fill: '#B65D1D' }}
                                    />
                                </td> */}
                                <td className="flex justify-center">
                                    {challengingUserId === dt.id ? (
                                        // <Lottie
                                        //     animationData={lottieLoading}
                                        //     loop
                                        //     autoplay
                                        //     className="w-8 h-8"
                                        // />
                                        <span className="h-4.5 w-4.5 rounded-full border-2 border-gray-600 border-t-white animate-spin" />
                                    ) : (
                                        <ChallengeIcon
                                            onClick={() => challengeFriendHandler(dt)}
                                            className={`cursor-pointer ${challengingUserId ? 'opacity-40 cursor-not-allowed' : ''
                                                }`}
                                            style={{ fill: '#B65D1D' }}
                                        />
                                    )}
                                </td>
                                {/* <td>
                                    <Dropdown menu={{ items }} placement="topLeft" arrow>
                                        <span className="cursor-pointer inline-block">
                                            <DotMenu />
                                        </span>
                                    </Dropdown>
                                </td> */}
                            </tr>
                        ))}
                </tbody>
            </table>

            {/* ================= EMPTY STATE ================= */}
            {!isFriendsLoading && friends?.data?.length === 0 && (
                <span className='h-88 flex flex-col items-center justify-center text-gray-300'>No Friends</span>
            )}

            {
                isFriendsLoading && <span className='h-88 flex flex-col items-center justify-center'>
                    {/* <TypingLoader /> */}
                    <Lottie
                        animationData={lottieLoading}
                        loop
                        autoplay
                        className="w-20 h-20 absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
                    />
                </span>
            }
            {/* ================= PAGINATION ================= */}
            {friends?.pagination?.totalPages > 1 && (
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
                    onPageChange={onPageChange}
                    pageRangeDisplayed={3}
                    marginPagesDisplayed={1}
                    pageCount={friends.pagination.totalPages}
                    forcePage={currentPage - 1}
                    renderOnZeroPageCount={null}
                    containerClassName="flex items-center gap-2 text-white"
                    pageClassName="w-9 h-9 rounded-lg bg-[#1c1f1d] text-[#666666] cursor-pointer hover:bg-[#2a2f2c] transition"
                    pageLinkClassName="flex items-center justify-center w-full h-full"
                    activeClassName="!bg-[#F6851D]"
                    activeLinkClassName="text-white font-semibold"
                    previousClassName="w-9 h-9 rounded-lg bg-[#1c1f1d] hover:bg-[#2a2f2c]"
                    nextClassName="w-9 h-9 rounded-lg bg-[#1c1f1d] hover:bg-[#2a2f2c]"
                    breakClassName="w-9 h-9 rounded-lg bg-[#1c1f1d] text-[#666666]"
                    breakLinkClassName="flex items-center justify-center w-full h-full"
                    disabledClassName="opacity-40 cursor-not-allowed"
                />
            )}
        </div>
    );
};

export default FriendsTable;
