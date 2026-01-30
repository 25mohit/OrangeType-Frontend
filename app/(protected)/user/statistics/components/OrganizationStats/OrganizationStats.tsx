import CardLayout from '@/app/Layout/HOC/CardLayout'
import React from 'react'
import StudentProgressTable from './Utils/StudentProgressTable'
import Link from 'next/link'
import lottieLoading from "@/app/assets/lotties/small-loading.json";
import Lottie from 'lottie-react';

export const HEADING_STYLE = 'text-lg text-white font-bold'

const OrganizationStats = () => {
    const leaderboardData = [
        {
            id: 1,
            name: 'John Doe',
            averageWPM: 59,
            avatar: '/images/assets/avatar.svg'
        },
        {
            id: 2,
            name: 'Jane Doe',
            averageWPM: 55,
            avatar: '/images/assets/avatar.svg'
        },
        {
            id: 3,
            name: 'Jim Doe',
            averageWPM: 50,
            avatar: '/images/assets/avatar.svg'
        },
        {
            id: 4,
            name: 'Jill Doe',
            averageWPM: 45,
            avatar: '/images/assets/avatar.svg'
        },
        {
            id: 5,
            name: 'Jack Doe',
            averageWPM: 40,
            avatar: '/images/assets/avatar.svg'
        },
        {
            id: 6,
            name: 'Jill Doe',
            averageWPM: 35,
            avatar: '/images/assets/avatar.svg'
        },
    ]
    const isStatisticsLoading = false
    const statistics = {
        bestAccuracy: 0, avgKeystrokes: '12m 52s', maxWpm: 0
    }
  return (
    <div className='text-white flex flex-col gap-5'>
        <div className='flex gap-5'>
            <section className='w-3/4 flex flex-col gap-5'>
            <div className='flex gap-5'>
                <CardLayout className='w-1/4 py-2 px-4 pb-16'>
                    <div className='flex gap-3'>
                        <span>Icon</span>
                        <div className='flex flex-col'>
                            <h2 className={`${HEADING_STYLE} italic`}>112</h2>
                            <span className='text-secondary text-xs'>Total Students</span>
                        </div>
                    </div>
                </CardLayout>
                <CardLayout className='w-1/4 py-2 px-4 pb-16'>
                <div className='flex gap-3'>
                        <span>Icon</span>
                        <div className='flex flex-col'>
                            <h2 className={`${HEADING_STYLE} italic`}>112</h2>
                            <span className='text-secondary text-xs'>Overall Accuracy</span>
                        </div>
                    </div>
                </CardLayout>
                <CardLayout className='w-1/4 py-2 px-4 pb-16'>
                <div className='flex gap-3'>
                        <span>Icon</span>
                        <div className='flex flex-col'>
                            <h2 className={`${HEADING_STYLE} italic`}>112</h2>
                            <span className='text-secondary text-xs'>Avg WPM</span>
                        </div>
                    </div>
                </CardLayout>
                <CardLayout className='w-1/4 py-2 px-4 pb-16'>
                <div className='flex gap-3'>
                        <span>Icon</span>
                        <div className='flex flex-col'>
                            <h2 className={`${HEADING_STYLE} italic`}>12m 52s</h2>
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
                        leaderboardData.map((data) => (
                    <div key={data.id} className='flex py-2.5 border-b border-white/10 border-t justify-between items-center'>
                        <div className='flex items-center gap-2'>
                        <span>IC</span>
                            <div className='flex items-center gap-2'>
                                <img src="/images/assets/avatar.svg" alt="avatar" className='w-10 h-10 rounded-full' />
                                <div className='flex flex-col'>
                                    <h3 className='text-md font-bold '>John Doe</h3>
                                    <p className='text-xs text-secondary'>@john.doe</p>
                                </div>
                            </div>
                        </div>
                        <div className='flex flex-col text-center'>
                            <h3 className='text-lg font-bold italic'>59</h3>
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
                {!isStatisticsLoading ? statistics?.maxWpm || 0 : <Lottie animationData={lottieLoading} loop autoplay className="w-20 h-20" />}
              </div>
              <div className='flex flex-col text-[17px] py-2 max-sm:flex-row'>
                <p>Highest</p>
                <p> WPM</p>
              </div>
            </div>
          
            <div className='flex h-full items-center gap-4 pr-2'>
              <div className='bg-background-black h-14 px-4.5 flex items-center justify-center text-[20px] font-bold italic rounded-lg shadow-lg'>
                {!isStatisticsLoading ? statistics?.bestAccuracy || 0 : <Lottie animationData={lottieLoading} loop autoplay className="w-20 h-20" />}
              </div>
              <div className='flex flex-col text-[17px] py-2 max-sm:flex-row'>
                <p>Best</p>
                <p>Accuracy</p>
              </div>
            </div>
          
            <div className='flex h-full items-center gap-4 pr-2'>
              <div className='bg-background-black h-14 px-4.5 flex items-center justify-center text-[20px] font-bold italic rounded-lg shadow-lg'>
                {!isStatisticsLoading ? statistics?.avgKeystrokes || 0 : <Lottie animationData={lottieLoading} loop autoplay className="w-20 h-20" />}
              </div>
              <div className='flex flex-col text-[17px] py-2 max-sm:flex-row'>
                <p>Avg</p>
                <p>Time Played</p>
              </div>
            </div>
            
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