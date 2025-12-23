import ApiWaitLoader from '@/app/components/Loaders/ApiWaitLoader'
import { ChallengeIcon, RightArrow } from '@/app/icons'
import { getFriendsList } from '@/slices/friendsSlice'
import { AppDispatch, RootState } from '@/store/store'
import Link from 'next/link'
import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'

const ProfileFriendsTable = ({ isFriends }: { isFriends: number }) => {

    const dispatch = useDispatch<AppDispatch>();
    const { isFriendsLoading, isError, friendsError, friends } = useSelector((state: RootState) => state.friends);

    useEffect(() => {
        isFriends > 0 && dispatch(getFriendsList({ page: 1, limit: 10 }));
    }, [])

    return (
        <div className='px-6 flex flex-col items-center'>
            {
                isFriendsLoading ?
                    <ApiWaitLoader />
                    : <>
                        <table className='w-full border-separate border-spacing-y-3'>
                            <thead>
                                <tr className='text-disabled text-left text-sm'>
                                    <th className='w-[45%]'>Name</th>
                                    <th className='w-[20%]'>Matches</th>
                                    <th className='w-[20%]'>Win%</th>
                                    <th className='w-[15%]'>Challenge</th>
                                </tr>
                            </thead>
                            <tbody>
                                {
                                    isFriends > 0 && friends.data?.map((data: any, index: number) => <tr key={index}>
                                        <td className='py-2'>{data.name}</td>
                                        <td className='py-2'>{data.matches}</td>
                                        <td className='py-2'>{data.win}</td>
                                        <td className='py-2 flex justify-center'>{data.challenge}</td>
                                    </tr>)
                                }
                            </tbody>
                        </table>
                        {
                            !isFriends && <>
                                <span className='h-full my-33 text-gray-300'>No Friends</span>
                                <Link href={`${isFriends ? '/user/friends' : ''}`} className={`text-sm text-disabled flex items-center gap-2 hover:text-gray-400 ${!isFriends ? 'cursor-not-allowed' : ''}`}>View all Friends <RightArrow style={{ fill: '#6F6E69' }} /></Link>
                            </>
                        }
                    </>
            }

        </div>
    )
}

export default ProfileFriendsTable