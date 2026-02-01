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
import { getStudentsWithProgress } from '@/slices/organizationSlice';

export const HEADING_STYLE = 'text-lg text-white font-bold'

const OrganizationStats = () => {

    const dispatch = useDispatch<AppDispatch>();
    const { organizationStats, isOrganizationStatsLoading, organizationStatsError, organizationLeaderboard, isOrganizationLeaderboardLoading, organizationLeaderboardError } = useSelector((state: RootState) => state.statistics);

    useEffect(() => {
        dispatch(getOrganizationStats());
        dispatch(getOrganizationLeaderboard());
        
    }, []);

  return (
    <div className='text-white flex flex-col gap-5'>
        <div className='flex gap-5'>
            <section className='w-3/4 flex flex-col gap-5'>
            <div className='flex gap-5'>
                <CardLayout className='w-1/4 py-2 px-4 pb-16'>
                    <div className='flex gap-3'>
                        <span>Icon</span>
                        <div className='flex flex-col'>
                            <h2 className={`${HEADING_STYLE} italic`}>{organizationStats?.totalStudents}</h2>
                            <span className='text-secondary text-xs'>Total Students</span>
                        </div>
                    </div>
                </CardLayout>
                <CardLayout className='w-1/4 py-2 px-4 pb-16'>
                <div className='flex gap-3'>
                        <span>Icon</span>
                        <div className='flex flex-col'>
                            <h2 className={`${HEADING_STYLE} italic`}>{organizationStats?.overallAccuracy}</h2>
                            <span className='text-secondary text-xs'>Overall Accuracy</span>
                        </div>
                    </div>
                </CardLayout>
                <CardLayout className='w-1/4 py-2 px-4 pb-16'>
                <div className='flex gap-3'>
                        <span>Icon</span>
                        <div className='flex flex-col'>
                            <h2 className={`${HEADING_STYLE} italic`}>{organizationStats?.avgWPM}</h2>
                            <span className='text-secondary text-xs'>Avg WPM</span>
                        </div>
                    </div>
                </CardLayout>
                <CardLayout className='w-1/4 py-2 px-4 pb-16'>
                <div className='flex gap-3'>
                        <span>Icon</span>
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
            <CardLayout className='py-2 flex flex-col gap-2 px-4 h-full'>
                
                <div className='flex justify-between items-center'>
                    <h2 className={HEADING_STYLE}>Leaderboard</h2>
                    <div className='border border-white/10 px-2 py-1 rounded-lg'>
                    Refresh</div>
                </div>
                <div className='flex flex-col justify-between h-full '>
                    <div>
                    {
                        organizationLeaderboard?.map((data: any) => (
                    <div key={data.id} className='flex py-2.5 border-b border-white/10 border-t justify-between items-center'>
                        <div className='flex items-center gap-2 max-w-3/4 min-w-0'>
                        <span>IC</span>
                            <div className='flex items-center gap-2 min-w-0'>
                                <img src="/images/assets/avatar.svg" alt="avatar" className='w-10 h-10 rounded-full' />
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
          
            {/* <div className='flex h-full items-center gap-4 pr-2'>
              <div className='bg-background-black h-14 px-4.5 flex items-center justify-center text-[20px] font-bold italic rounded-lg shadow-lg'>
                {!isOrganizationStatsLoading ? statistics?.avgKeystrokes || 0 : <Lottie animationData={lottieLoading} loop autoplay className="w-20 h-20" />}
              </div>
              <div className='flex flex-col text-[17px] py-2 max-sm:flex-row'>
                <p>Avg</p>
                <p>Time Played</p>
              </div>
            </div> */}
            
            </CardLayout>
            </section>
            <section className='w-1/2'>
            <CardLayout className='py-2 px-4'>
                All Students
            </CardLayout>
            </section>
        </div>
    </div>
  )
}

export default OrganizationStats