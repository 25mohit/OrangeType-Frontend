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
import { Button, Dropdown, message, Segmented, Select, type MenuProps } from 'antd';
import Lottie from 'lottie-react';
import { useEffect, useState } from 'react';
import { HiChevronLeft, HiChevronRight } from 'react-icons/hi';
import ReactPaginate from 'react-paginate';
import { useDispatch, useSelector } from 'react-redux';
import lottieLoading from "@/app/assets/lotties/small-loading.json";
import { getSocket } from '@/lib/socket';
import CheckableTag from 'antd/es/tag/CheckableTag';
import { setChallengeSelectionData } from '@/slices/challengeSlice';

const columns = [
    { label: 'Name', width: '25%' },
    { label: 'Friends', width: '15%' },
    // { label: 'Followers', width: '15%' },
    // { label: 'Following', width: '15%' },
    { label: 'Total Tests', width: '15%' },
    { label: 'WPM', width: '10%' },
    { label: 'Accuracy', width: '10%' },
    // { label: 'Total Matches', width: '10%' },
    // { label: 'Win %', width: '7%' },
    { label: 'Challenge', width: '15%' },
    // { label: '', width: '20%' },
];
type ChallengeConfig = {
    time?: string
    difficulty?: 'easy' | 'medium' | 'hard'
    category?: string
}

const FriendsTable = () => {
    const [currentPage, setCurrentPage] = useState(1);
    const [challengingUserId, setChallengingUserId] = useState<string | null>(null)

    const [openForUser, setOpenForUser] = useState<string | null>(null)
    const [challengeConfig, setChallengeConfig] = useState<ChallengeConfig>({})
    const [onlineFriends, setOnlineFriends] = useState<string[]>([])
    const [busyFriends, setBusyFriends] = useState<string[]>([])

    const dispatch = useDispatch<AppDispatch>();
    const { isFriendsLoading, friends, findFriends, isSearchFriendsLoading, searchFriendsError } = useSelector(
        (state: RootState) => state.friends
    );
    const { challengeSelectionData, incomingMatch, challengeActive, challengeRequestActive } = useSelector((state: RootState) => state.challenge)
    const disableChallenges = challengeRequestActive || !!incomingMatch || challengeActive

    console.log('challengeRequestActive', challengeRequestActive, disableChallenges)
    console.log('challengeSelectionData-1', challengeSelectionData, incomingMatch, challengeActive)
    console.log('friends', friends)

    useEffect(() => {
        dispatch(getExistingFriends({ page: currentPage, limit: 10 }));
    }, [currentPage]);

    const onPageChange = (event: { selected: number }) => {
        setCurrentPage(event.selected + 1); // ReactPaginate is 0-based
    };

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

    const sendChallenge = (dt: any) => {
        const { time, difficulty, category } = challengeConfig

        if (!time || !difficulty || !category) {
            message.warning('Please select all options')
            return
        }

        setChallengingUserId(dt.id)

        socket.emit(
            'match:request',
            {
                toUserId: dt.id,
                selectOptions: {
                    time,
                    difficulty,
                    category
                },
            },
            (res: { ok: boolean; message?: string }) => {
                setChallengingUserId(null)
                setOpenForUser(null)
                setChallengeConfig({})

                res?.ok
                    ? message.success(res.message || 'Challenge sent')
                    : message.error(res?.message || 'Failed to send request')
            }
        )
        dispatch(setChallengeSelectionData({ time, difficulty, category }))
    }
    // console.log('challengeConfig', challengeConfig)

    const getChallengeMenu = (dt: any): MenuProps => ({
        items: [
            {
                key: 'challenge',
                disabled: true, // keep dropdown open
                label: (
                    <div className="flex flex-col gap-3 w-67">

                        {/* TIME */}
                        <div>
                            <div className="text-xs text-gray-400 mb-1.5">Time</div>
                            <Segmented
                                size="small"
                                block
                                value={challengeConfig.time ?? ''}
                                onChange={(v) =>
                                    setChallengeConfig((p) => ({ ...p, time: v as string }))
                                }
                                options={[
                                    { label: '15s', value: '15s' },
                                    { label: '30s', value: '30s' },
                                    { label: '1m', value: '1m' },
                                    { label: '2m', value: '2m' },
                                    { label: '3m', value: '3m' },
                                    { label: '5m', value: '5m' },
                                ]}
                            />
                        </div>

                        {/* DIFFICULTY */}
                        <div>
                            <div className="text-xs text-gray-400 mb-1.5">Difficulty</div>
                            <Segmented
                                size="small"
                                // block
                                value={challengeConfig.difficulty ?? null}
                                onChange={(v) =>
                                    setChallengeConfig((p) => ({
                                        ...p,
                                        difficulty: v as any,
                                    }))
                                }
                                options={[
                                    { label: 'Easy', value: 'easy' },
                                    { label: 'Medium', value: 'medium' },
                                    { label: 'Hard', value: 'hard' },
                                ]}
                            />
                        </div>

                        {/* CATEGORY */}
                        <div>
                            <div className="text-xs text-gray-400 mb-1.5">Category</div>
                            <div className="flex gap-2 flex-wrap">
                                <Segmented
                                    size="small"
                                    value={challengeConfig.category ?? null}
                                    onChange={(v) =>
                                        setChallengeConfig((p) => ({
                                            ...p,
                                            category: v as any,
                                        }))
                                    }
                                    options={[
                                        { label: 'Normal', value: 'normal' },
                                        { label: 'Corporate', value: 'corporate' },
                                        { label: 'Govt.Jobs', value: 'govt' },
                                        { label: 'Coding', value: 'coding' },
                                    ]}
                                />
                            </div>
                        </div>

                        {/* SEND */}
                        <Button
                            size="small"
                            type="primary"
                            disabled={
                                !challengeConfig.time ||
                                !challengeConfig.difficulty ||
                                !challengeConfig.category
                            }
                            onClick={() => sendChallenge(dt)}
                        >
                            Send Challenge
                        </Button>
                    </div>
                ),
            },
        ],
    })

    // console.log('friends', friends)

    const isTest = process.env.NEXT_PUBLIC_ENV === 'test'
    // console.log('isTest', isTest)

    useEffect(() => {
        if (friends?.data?.length > 0) {
            socket.emit("presence:get_friends_status", { friendIds: friends?.data?.map((dt: any) => dt.id) }, (res: { ok: boolean; onlineFriends: string[]; busyFriends: string[] }) => {
                if (!res?.ok) return;
                console.log('res-95', res)

                setOnlineFriends(res.onlineFriends); // array of ids
                setBusyFriends(res.busyFriends);     // array of ids
            });
        }
    }, [friends])

    console.log('onlineFriends', friends, onlineFriends, busyFriends)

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
                                <td className='flex flex-col'>
                                    <div className='flex items-center gap-1.5'>
                                        <span title={onlineFriends.includes(dt.id) ? 'Online' : 'Offline'} className={`${onlineFriends.includes(dt.id) ? 'bg-success' : 'bg-error'} w-2 h-2 rounded-full`} />
                                        {dt.name}
                                    </div>
                                    {/* {isTest && <span className='text-[12px] text-gray-400'>{dt.email}</span>} */}
                                    {/* {dt.id} */}
                                </td>
                                <td>{dt.friends}</td>
                                {/* <td>{dt.followers}</td>
                                <td>{dt.following}</td> */}
                                <td>{dt.totalTests}</td>
                                <td title="Average Net WPM">{dt.avgNetWpm}</td>
                                <td title="Average Accuracy">{dt.accuracy}%</td>
                                <td>
                                    <Dropdown
                                        disabled={!onlineFriends.includes(dt.id)}
                                        open={openForUser === dt.id}
                                        onOpenChange={(open) => {
                                            setOpenForUser(open ? dt.id : null)
                                            setChallengeConfig({})
                                        }}
                                        trigger={['click']}
                                        menu={getChallengeMenu(dt)}
                                    >
                                        <span>
                                            {challengingUserId === dt.id ? (
                                                <span className="h-4.5 w-4.5 rounded-full border-2 border-gray-600 border-t-white animate-spin" />
                                            ) : (
                                                <ChallengeIcon
                                                    className="cursor-pointer"
                                                    style={{ fill: onlineFriends.includes(dt.id) ? '#B65D1D' : '#666666' }}
                                                />
                                            )}
                                        </span>
                                    </Dropdown>
                                </td>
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
