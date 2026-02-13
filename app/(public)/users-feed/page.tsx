'use client'
import ButtonField from '@/app/components/Utils/ButtonField'
import InputField from '@/app/components/Utils/InputField'
import SelectField from '@/app/components/Utils/SelectField'
import CardLayout from '@/app/Layout/HOC/CardLayout'
import PageLayout from '@/app/Layout/PageLayout'
import { decryptData } from '@/lib/encryption.server'
import { Image, Pagination } from 'antd'
import moment from 'moment'
import React, { useEffect, useState } from 'react'
import { CiGrid2V, CiGrid2H } from "react-icons/ci";
import ResultLoading from '../test-result/loading'

const sortByOptions = [
  { label: 'Newest', value: 'newest' },
  { label: 'Oldest', value: 'oldest' },
  { label: 'Most Popular', value: 'most_popular' },
  { label: 'Least Popular', value: 'least_popular' },
]
const wpmOptions = [
  { label: '100-150', value: '100-150' },
  { label: '150-200', value: '150-200' },
  { label: '200-250', value: '200-250' },
  { label: '250-300', value: '250-300' },
]
const achivementsOptions = [
  { label: '1-10', value: '1-10' },
]

type PublicUsersResponse = {
  success: boolean;
  data: any[];
  pagination: {
    total: number;
    page: number;
    pages: number;
    limit: number;
  };
};

const UsersFeed = () => {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [pagination, setPagination] = useState<PublicUsersResponse["pagination"] | null>(null)
  const [loading, setLoading] = useState(false)
  const [page, setPage] = useState(1)
  const [limit, setLimit] = useState(16)
  const [search, setSearch] = useState('')
  const [wpm, setWpm] = useState('')
  const [achievements, setAchievements] = useState('')
  const [sort, setSort] = useState('newest')

  useEffect(() => {
    fetchUsers();
    // behaviour smooth
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [page, limit, search, wpm, achievements, sort]);
 
  const [users, setUsers] = useState<any[]>([]);

  const fetchUsers = async () => {
    setLoading(true)
    const params = new URLSearchParams({
      page: page.toString(),
      limit: limit.toString(),
      search,
      wpm,
      achievements,
      sort
    });
  
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}api/user/public-users?${params}`);
      const data = await res.json();
      const dec = await decryptData(data) as PublicUsersResponse;
      // console.log("data", data, dec);
    
      setUsers(dec?.data);
      setPagination(dec?.pagination);
      setLoading(false)
    } catch (error) {
      setLoading(false)
      setUsers([])
      setPagination(null)
    }
   
  };

  console.log("pagination", pagination, users);
  

  return (
    <PageLayout>
      {loading && <ResultLoading />}
      <div className='flex justify-between my-4'>
        <h2 className='text-2xl font-bold'>Find Friends</h2>
        <CardLayout className='flex items-center gap-3 px-2'>
        <CiGrid2H className={`text-xl cursor-pointer ${viewMode === 'grid' ? 'text-primary' : ''}`} onClick={() => setViewMode('grid')}/>
        <CiGrid2V className={`text-xl cursor-pointer ${viewMode === 'list' ? 'text-primary' : ''}`} onClick={() => setViewMode('list')}/>

        </CardLayout>
      </div>
      <div className='flex items-center justify-between my-1'>
        <InputField small className='w-1/4' label='Search by username or email' />
        <div className='flex items-center w-1/2 justify-end gap-5'>
          <SelectField onChange={(e) => setSort(e.target.value)} value={sort} className='w-fit' options={sortByOptions} label='Sort by' />
          <SelectField onChange={(e) => setWpm(e.target.value)} value={wpm} className='w-fit' options={wpmOptions} label='WPM' />
          <SelectField onChange={(e) => setAchievements(e.target.value)} value={achievements} className='w-[20%]' options={achivementsOptions} label='Achivements' />
          <ButtonField small label='Reset' />
        </div>
      </div>
      <div className='flex flex-col my-4 gap-4'>
        <section className='flex flex-wrap gap-4'>
          {
            users?.map((user, index) => (
              <CardLayout className='flex flex-col p-3 w-[24%]' key={index}>
                <div className='flex gap-3'>
                  <div className='w-1/4'>
                    <Image className='rounded-full w-full aspect-square object-cover' preview src={user.image} alt={user.name} />
                  </div>
                  <div className='w-3/4 flex flex-col gap-1'>
                    <div className='mb-2'>
                    { user.name && <h3>{user.name}</h3> }
                    <h3>{user.username}</h3>
                    <p className='text-sm'>{user.totalTests}</p>
                    </div>
                    <p className='text-secondary text-xs'>{moment(user.createdAt).format('DD/MM/YYYY')}</p>
                    <p className='text-secondary text-xs break-all'>{user.email}</p>
                  </div>
                </div>
                <div className='flex border-y border-white/10 my-3 py-3 justify-between'>
                  <div className='flex flex-col items-center flex-1 px-2'>
                    <h2>{user.netWpm}</h2>
                    <p className='text-secondary text-xs'>WPM</p>
                  </div>
                 <div className='flex flex-col border-x border-white/10 items-center flex-1 px-2'>
                    <h2>{user.avgAccuracy?.toFixed(2)}%</h2>
                    <p className='text-secondary text-xs'>Accuracy</p>
                  </div>
                  {/* <div className='flex flex-col border-r border-white/10 items-center flex-1 px-2'>
                    <h2>{user.totalTests}</h2>
                    <p className='text-secondary text-xs'>Tests</p>
                  </div> */}
                  <div className='flex flex-col items-center flex-1 px-2'>
                    <h2>{user.achivements}</h2>
                    <p className='text-secondary break-all text-center text-xs'>Achivements</p>
                  </div>
                </div>
                <div className='flex justify-between gap-3'>
                <ButtonField small outlined className='w-[32%] border-success text-success' label='View' />
                <ButtonField small outlined className='w-[32%] border-warning text-warning' label='Follow' />
                  <ButtonField small outlined className='w-[32%]' label='Add Friend' />
                </div>
              </CardLayout>
            ))
          }
        </section>
        <div className='my-4'>
        <Pagination className="flex justify-end"
          current={page}
          pageSize={limit}
          total={pagination?.total || 0}
          showSizeChanger
          pageSizeOptions={['6', '12', '24', '48']}
          onChange={(newPage, newLimit) => {
            setPage(newPage);
            setLimit(newLimit);
          }}/>
        </div>
        {/* <section className='w-1/4 flex flex-col gap-4'>
          <CardLayout className='p-2'>
            <h2 className='text-2xl font-bold'>Suggested Users</h2>
          </CardLayout>
          <CardLayout className='p-2'>
            <h2 className='text-2xl font-bold'>Similar Skill User</h2>
          </CardLayout>
        </section> */}
      </div>
    </PageLayout>
  )
}

export default UsersFeed