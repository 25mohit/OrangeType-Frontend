'use client'
import React, { useEffect } from 'react'
import { HEADING_STYLE } from '../components/OrganizationStats/OrganizationStats'
import SelectField from '@/app/components/Utils/SelectField'
import LeaderboardUsersTable from './components/Utils/LeaderboardUsersTable'
import CardLayout from '@/app/Layout/HOC/CardLayout'
import WPMDistributionGraph from './components/Utils/WPMDistributionGraph'
import ButtonField from '@/app/components/Utils/ButtonField'
import { useRouter } from 'next/navigation'
import { AppDispatch, RootState } from '@/store/store'
import { useDispatch, useSelector } from 'react-redux'
import { getDetailedLeaderboardList } from '@/slices/statisticsSlice'


const StudentLeaderboard = () => {
    const router = useRouter()

    const dispatch = useDispatch<AppDispatch>();
    const { detailedLeaderboardList, isDetailedLeaderboardListLoading, detailedLeaderboardListError,detailedLeaderboardListPagination } = useSelector((state: RootState) => state.statistics);
    useEffect(() => {
        dispatch(getDetailedLeaderboardList({ page: 1, limit: 10, search: '' }));
    },[])

    console.log('detailedLeaderboardList', detailedLeaderboardList, isDetailedLeaderboardListLoading, detailedLeaderboardListPagination)
    
  return (
    <div className='flex flex-col gap-5'>
        <div className='flex flex-col gap-5'>
        <div>
            <div className='flex gap-2'>
                {/* goback */}

            <ButtonField small label="Back" outlined onClick={() => router.push('/user/statistics')}/>
            <h1 className="text-2xl font-bold">Leaderboard</h1>
            </div>
            <p className='text-secondary'>Track top performers in your organization</p>
        </div>
        <div className='flex w-1/2 gap-5'>
            <SelectField className='w-full' label='All Students' options={[]}/>
            <SelectField className='w-full' label='WPM' options={[]}/>
            <SelectField className='w-full' label='Monthly' options={[]}/>
        </div>
        </div>
        <div className='flex gap-5'>
            <div className='flex w-3/4 h-fit'>
                <LeaderboardUsersTable data={detailedLeaderboardList} isLoading={isDetailedLeaderboardListLoading} pagination={detailedLeaderboardListPagination} />
            </div>
            <div className='flex w-1/4 flex-col gap-5'>
            <CardLayout className='px-4 py-2'>
                <h2 className={`${HEADING_STYLE}`}>Overall Stats</h2>
                <div className='flex justify-between mt-2'>
                    <div>1</div>
                    <div className='w-1/2'>1</div>
                </div>
                <div className='flex justify-between'>
                    <div>1</div>
                    <div className='w-1/2'>1</div>
                </div>
            </CardLayout>
            <CardLayout className=' py-2'>
                <h2 className={`${HEADING_STYLE} px-4`}>WPM Distribution</h2>
                <WPMDistributionGraph />
            </CardLayout>
            </div>
        </div>
    </div>
  )
}

export default StudentLeaderboard