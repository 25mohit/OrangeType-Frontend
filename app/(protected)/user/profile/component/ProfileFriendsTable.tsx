import ApiWaitLoader from '@/app/components/Loaders/ApiWaitLoader'
import { ChallengeIcon, RightArrow } from '@/app/icons'
import { getExistingFriends } from '@/slices/friendsSlice'
import { AppDispatch, RootState } from '@/store/store'
import { Image } from 'antd'
import Link from 'next/link'
import React, { useEffect } from 'react'
import { FaUserCircle } from 'react-icons/fa'
import { useDispatch, useSelector } from 'react-redux'

const ProfileFriendsTable = ({ isFriends }: { isFriends: number }) => {

    const dispatch = useDispatch<AppDispatch>();
    const { isFriendsLoading, isError, friendsError, friends } = useSelector((state: RootState) => state.friends);

    useEffect(() => {
        dispatch(getExistingFriends({ page: 1, limit: 10 }));
    }, [])

    console.log("friends", friends);
    return (
        <div className='px-6 h-full justify-between flex flex-col items-center'>
            {
                isFriendsLoading ?
                    <ApiWaitLoader />
                    : <>
                        <table className='w-full mt-2 border-separate '>
                            <thead>
                                <tr className='text-disabled text-left text-sm'>
                                    <th className='pb-1 w-[45%]'>Username</th>
                                    <th className='pb-1 w-[20%]'>Matches</th>
                                    <th className='pb-1 w-[20%]'>WPM</th>
                                    <th className='pb-1 w-[15%]'>Accuracy</th>
                                </tr>
                            </thead>
                            <tbody>
                                {
                                    friends?.data?.map((data: any, index: number) => <tr className='text-sm' key={index}>
                                        <td className='my-1 flex items-center gap-2'>
                                            {/* <div className='flex items-center gap-2'> */}
                                            {data.avatar ? <Image width={40} height={40} className='rounded-3xl' src={`${process.env.NEXT_PUBLIC_AWS_S3_ENDPOINT}${data.avatar}`} /> : <FaUserCircle className='w-[40px] h-[40px] text-disabled' />}
                                            {data.name}
                                            {/* </div> */}
                                        </td>
                                        <td className='my-1'>{data.totalTests}</td>
                                        <td className='my-1'>{data.wpm}</td>
                                        <td className='my-1'>{data.accuracy}%</td>
                                    </tr>)
                                }
                            </tbody>
                        </table>
                        {
                            !friends?.data?.length ? <span className='h-full my-33 text-gray-300'>No Friends</span>
                                :
                                <Link href={`${friends?.data ? '/user/friends' : ''}`} className={`text-sm text-disabled flex items-center gap-2 hover:text-gray-400 ${!isFriends ? 'cursor-not-allowed' : ''}`}>View all Friends <RightArrow style={{ fill: '#6F6E69' }} /></Link>
                        }
                    </>
            }

        </div>
    )
}

export default ProfileFriendsTable