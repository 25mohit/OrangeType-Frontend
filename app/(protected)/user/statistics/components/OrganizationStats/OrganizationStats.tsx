import CardLayout from '@/app/Layout/HOC/CardLayout'
import React, { useEffect } from 'react'
import StudentProgressTable from './Utils/StudentProgressTable'
import Link from 'next/link'
import lottieLoading from "@/app/assets/lotties/small-loading.json";
import Lottie from 'lottie-react';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '@/store/store';
import { getOrganizationLeaderboard, getOrganizationStats } from '@/slices/statisticsSlice';
import { formatDuration } from '@/lib/function';
import first from "@/app/assets/images/1.png";
import second from "@/app/assets/images/2.png";
import third from "@/app/assets/images/3.png";
import fourth from "@/app/assets/images/4.png";
import fifth from "@/app/assets/images/5.png";
import sixth from "@/app/assets/images/normal.png";
import { Image as AntImage } from "antd";
import { FaCircleNotch, FaRegClock, FaRegUser } from 'react-icons/fa';
import { IoMdStats } from 'react-icons/io';
const rankImages = [first, second, third, fourth, fifth, sixth];

export const HEADING_STYLE = 'text-lg text-white font-bold'

const OrganizationStats = () => {

    const dispatch = useDispatch<AppDispatch>();
    const { organizationStats, isOrganizationStatsLoading, organizationStatsError, organizationLeaderboard, isOrganizationLeaderboardLoading, organizationLeaderboardError } = useSelector((state: RootState) => state.statistics);

    useEffect(() => {
        dispatch(getOrganizationStats());
        dispatch(getOrganizationLeaderboard());
    }, []);

    const getRankImage = (index: number) => {
        if (index <= 4) return rankImages[index];  // 1-5 trophy images
        return sixth;                               // rest -> normal image
    };

    console.log('organizationLeaderboard', organizationLeaderboard)

    return (
        <div className='text-white flex flex-col gap-5'>
            <div className='flex gap-5'>
                <section className='w-3/4 flex flex-col gap-5'>
                    <div className='flex gap-5'>
                        <CardLayout className='w-1/4 py-2 px-4 pb-16'>
                            <div className='flex gap-4'>
                                {/* <span>Icon</span> */}
                                <FaRegUser className='mt-1.75 text-2xl text-primary' />
                                <div className='flex flex-col'>
                                    <h2 className={`${HEADING_STYLE} italic`}>{organizationStats?.totalStudents}</h2>
                                    <span className='text-secondary text-xs'>Total Students</span>
                                </div>
                            </div>
                        </CardLayout>
                        <CardLayout className='w-1/4 py-2 px-4 pb-16'>
                            <div className='flex gap-4'>
                                {/* <span>Icon</span> */}
                                <FaCircleNotch className='mt-1.75 text-2xl text-success' />
                                <div className='flex flex-col'>
                                    <h2 className={`${HEADING_STYLE} italic`}>{organizationStats?.overallAccuracy}</h2>
                                    <span className='text-secondary text-xs'>Overall Accuracy</span>
                                </div>
                            </div>
                        </CardLayout>
                        <CardLayout className='w-1/4 py-2 px-4 pb-16'>
                            <div className='flex gap-4'>
                                {/* <span>Icon</span> */}
                                <IoMdStats className='mt-1.75 text-2xl text-success' />
                                <div className='flex flex-col'>
                                    <h2 className={`${HEADING_STYLE} italic`}>{organizationStats?.avgWPM}</h2>
                                    <span className='text-secondary text-xs'>Avg WPM</span>
                                </div>
                            </div>
                        </CardLayout>
                        <CardLayout className='w-1/4 py-2 px-4 pb-16'>
                            <div className='flex gap-4'>
                                {/* <span>Icon</span> */}
                                <FaRegClock className='mt-1.75 text-2xl text-warning' />
                                <div className='flex flex-col'>
                                    <h2 className={`${HEADING_STYLE} italic`}>{formatDuration(organizationStats?.timePlayed)}</h2>
                                    <span className='text-secondary text-xs'>Time Played</span>
                                </div>
                            </div>
                        </CardLayout>
                    </div>
                    <div>
                        <StudentProgressTable />
                    </div>
                </section>
                <section className='w-1/4'>

                    {/* Leaderboard Section */}
                    <CardLayout className='py-2 flex flex-col gap-4 px-4 h-fit'>
                        <div className='flex justify-between items-center'>
                            <h2 className={HEADING_STYLE}>Leaderboard</h2>
                            <div className='border border-white/10 px-2 py-1 rounded-lg'>Refresh</div>
                        </div>
                        <div className='flex flex-col justify-between h-full'>
                            <div>
                                {
                                    organizationLeaderboard?.map((data: any, index: number) => (
                                        <div key={data.id} className='flex py-2.5 border-b last:border-b-0 first:border-t border-white/10 justify-between items-center'>
                                            <div className='flex items-center max-w-3/4 min-w-0'>
                                                <div className="relative w-14 h-14 flex-shrink-0">
                                                    <AntImage
                                                        key={index}
                                                        preview={{ mask: "Preview" }}
                                                        src={getRankImage(index).src}
                                                        alt={`Rank ${index + 1}`}
                                                        width={56}
                                                        height={56}
                                                    />
                                                    {/* show rank number only for 1-5 */}
                                                    {index <= 4 && (
                                                        <span className="absolute -bottom-0 -right-0 bg-black text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full border border-white/20">
                                                            {index + 1}
                                                        </span>
                                                    )}
                                                </div>
                                                <div className='flex items-center gap-2 min-w-0'>
                                                    {/* <img src="/images/assets/avatar.svg" alt="avatar" className='w-10 h-10 rounded-full' /> */}
                                                    <div className='flex flex-col min-w-0 flex-1'>
                                                        <h3 className='text-md font-bold '>{data.username}</h3>
                                                        <p className='text-xs text-secondary break-words'>{data.email}</p>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className='flex flex-col text-center max-w-1/4'>
                                                <h3 className='text-lg font-bold italic'>{data.averageWPM}</h3>
                                                <p className='text-xs text-secondary'>Average WPM</p>
                                            </div>
                                        </div>
                                    ))
                                }
                            </div>
                            <Link href='statistics/student-leaderboard' className='text-xs mx-auto my-1 font-bold !text-primary'>View All</Link>
                        </div>
                    </CardLayout>
                </section>
            </div>
            <div className='flex gap-5'>
                <section className='w-1/2'>
                    <CardLayout className='py-2 px-4 flex justify-between'>

                        <div className='flex h-full items-center gap-4 pr-2'>
                            <div className='bg-background-black h-14 px-4.5 flex items-center justify-center text-[20px] font-bold italic rounded-lg shadow-lg'>
                                {!isOrganizationStatsLoading ? organizationStats?.highestWpm || 0 : <Lottie animationData={lottieLoading} loop autoplay className="w-20 h-20" />}
                            </div>
                            <div className='flex flex-col text-[17px] py-2 max-sm:flex-row'>
                                <p>Highest</p>
                                <p> WPM</p>
                            </div>
                        </div>

                        <div className='flex h-full items-center gap-4 pr-2'>
                            <div className='bg-background-black h-14 px-4.5 flex items-center justify-center text-[20px] font-bold italic rounded-lg shadow-lg'>
                                {!isOrganizationStatsLoading ? organizationStats?.bestAccuracy || 0 : <Lottie animationData={lottieLoading} loop autoplay className="w-20 h-20" />}
                            </div>
                            <div className='flex flex-col text-[17px] py-2 max-sm:flex-row'>
                                <p>Best</p>
                                <p>Accuracy</p>
                            </div>
                        </div>

                        <div className='flex h-full items-center gap-4 pr-2'>
                            <div className='bg-background-black h-14 px-4.5 flex items-center justify-center text-[20px] font-bold italic rounded-lg shadow-lg'>
                                {!isOrganizationStatsLoading ? organizationStats?.avgKeystrokes || 0 : <Lottie animationData={lottieLoading} loop autoplay className="w-20 h-20" />}
                            </div>
                            <div className='flex flex-col text-[17px] py-2 max-sm:flex-row'>
                                <p>Avg</p>
                                <p>Time Played</p>
                            </div>
                        </div>

                    </CardLayout>
                </section>
                {/* <section className='w-1/2'>
                    <CardLayout className='py-2 px-4'>
                        All Students
                    </CardLayout>
                </section> */}
            </div>
        </div>
    )
}

export default OrganizationStats