import CardLayout from '@/app/Layout/HOC/CardLayout'
import React from 'react'
import StudentProgressTable from './Utils/StudentProgressTable'
import Link from 'next/link'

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
  return (
    <div className='text-white flex flex-col gap-5'>
        <div className='flex gap-5'>
            <section className='w-3/4 flex flex-col gap-5'>
            <div className='flex gap-5'>
                <CardLayout className='w-1/4 py-2 px-4'>
                    Total Students
                </CardLayout>
                <CardLayout className='w-1/4 py-2 px-4'>
                    Overall Accuracy
                </CardLayout>
                <CardLayout className='w-1/4 py-2 px-4'>
                    Average WPM
                </CardLayout>
                <CardLayout className='w-1/4 py-2 px-4'>
                    Time Played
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
                <div className='flex flex-col gap-2'>
                    {
                        leaderboardData.map((data) => (
                    <div className='flex py-1 border-b border-white/10 border-t justify-between items-center'>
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
                    <Link href='/organization/leaderboard' className='text-xs mx-auto my-1 text-primary'>View All</Link>
                </div>
            </CardLayout>
            </section>
        </div>
        <div className='flex gap-5'>
            <section className='w-1/2'>
            <CardLayout className='py-2 px-4'>
                Stats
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