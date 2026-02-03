'use client'
import React, { useEffect, useState } from 'react'
import { HEADING_STYLE } from '../components/OrganizationStats/OrganizationStats'
import SelectField from '@/app/components/Utils/SelectField'
import LeaderboardUsersTable from './components/Utils/LeaderboardUsersTable'
import CardLayout from '@/app/Layout/HOC/CardLayout'
import WPMDistributionGraph from './components/Utils/WPMDistributionGraph'
import ButtonField from '@/app/components/Utils/ButtonField'
import { AppDispatch, RootState } from '@/store/store'
import { useDispatch, useSelector } from 'react-redux'
import { getDetailedLeaderboardList } from '@/slices/statisticsSlice'
import BackButton from '@/app/components/Utils/BackButton'

const STUDENT_OPTIONS = [
    { label: "All Students", value: "all" },
    { label: "Active Students", value: "active" },
    { label: "Inactive Students", value: "inactive" },
];

const WPM_OPTIONS = [
    { label: "All WPM", value: "" },
    { label: "10 - 40", value: "10-40" },
    { label: "41 - 60", value: "41-60" },
    { label: "61 - 80", value: "61-80" },
    { label: "81 - 100", value: "81-100" },
    { label: "100+", value: "100+" },
];

const ACCURACY_OPTIONS = [
    { label: "All Accuracy", value: "" },
    { label: "100%", value: "100" },
    { label: "95%+", value: "95" },
    { label: "90%+", value: "90" },
    { label: "85%+", value: "85" },
    { label: "80%+", value: "80" },
    { label: "< 80%", value: "lt80" },
];

const SORT_OPTIONS = [
    { label: "Net WPM (High → Low)", value: "avgNetWpm_desc" },
    { label: "Net WPM (Low → High)", value: "avgNetWpm_asc" },
    { label: "Raw WPM (High → Low)", value: "avgRawWpm_desc" },
    { label: "Accuracy (High → Low)", value: "accuracy_desc" },
    { label: "Most Played", value: "mostPlayed_desc" },
    { label: "Most Tests", value: "totalTests_desc" },
];

const StudentLeaderboard = () => {

    const dispatch = useDispatch<AppDispatch>();
    const { detailedLeaderboardList, isDetailedLeaderboardListLoading, detailedLeaderboardListError, detailedLeaderboardListPagination } = useSelector((state: RootState) => state.statistics);

    // ✅ filter states
    const [filters, setFilters] = useState({
        page: 1,
        limit: 10,
        search: "",

        studentType: "all", // optional
        wpmRange: "",
        accuracyRange: "",

        sortBy: "avgNetWpm",
        sortOrder: "desc",
    });

    useEffect(() => {
        dispatch(getDetailedLeaderboardList(filters));
    }, [filters, dispatch])

    const handleSortChange = (val: string) => {
        const [sortBy, sortOrder] = val.split("_");
        setFilters(prev => ({
            ...prev,
            page: 1,
            sortBy,
            sortOrder
        }));
    };

    return (
        <div className='flex flex-col gap-5'>
            <div className='flex flex-col gap-5'>
                <div>
                    <div className='flex gap-2'>
                        {/* goback */}

                        <BackButton />
                        <h1 className="text-2xl font-bold">Leaderboard</h1>
                    </div>
                    <p className='text-secondary'>Track top performers in your organization</p>
                </div>
                <div className='flex w-1/2 gap-5'>
                    <SelectField className='w-full' label='All Students' options={STUDENT_OPTIONS} value={filters.studentType} onChange={(e) => setFilters({ ...filters, studentType: e.target.value })} />
                    <SelectField className='w-full' label='WPM' options={WPM_OPTIONS} value={filters.wpmRange} onChange={(e) => setFilters({ ...filters, wpmRange: e.target.value })} />
                    <SelectField className='w-full' label='Accuracy' options={ACCURACY_OPTIONS} value={filters.accuracyRange} onChange={(e) => setFilters({ ...filters, accuracyRange: e.target.value })} />
                    <SelectField
                        className='w-full'
                        label='Sort'
                        options={SORT_OPTIONS}
                        value={`${filters.sortBy}_${filters.sortOrder}`}
                        onChange={(e) => handleSortChange(e.target.value)}
                    />
                </div>
            </div>
            <div className='flex gap-5'>
                <div className='flex w-full'>
                    <LeaderboardUsersTable data={detailedLeaderboardList} isLoading={isDetailedLeaderboardListLoading} pagination={detailedLeaderboardListPagination} onPageChange={(page: number, limit: number) => setFilters(prev => ({ ...prev, page, limit }))} />
                </div>
                {/* <div className='flex w-1/4 flex-col gap-5'>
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
                </div> */}
            </div>
        </div>
    )
}

export default StudentLeaderboard