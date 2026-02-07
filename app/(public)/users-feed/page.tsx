'use client'
import ButtonField from '@/app/components/Utils/ButtonField'
import InputField from '@/app/components/Utils/InputField'
import SelectField from '@/app/components/Utils/SelectField'
import CardLayout from '@/app/Layout/HOC/CardLayout'
import PageLayout from '@/app/Layout/PageLayout'
import { Image } from 'antd'
import moment from 'moment'
import React, { useState } from 'react'
import { CiGrid2V, CiGrid2H } from "react-icons/ci";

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
const UsersFeed = () => {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const users = [
    {
      name: 'John Doe',
      email: 'john.doe@example.com',
      image: 'https://images.unsplash.com/photo-1761839259494-71caddcdd6b3?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDF8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      username: 'john_doe',
      bio: 'I am a software engineer',
      location: 'New York, NY',
      createdAt: '2021-01-01',
      netWpm: 100,
      avgAccuracy: 90,
      totalTests: 20,
      achivements: 4
    },
    {
      name: 'Jane Doe',
      email: 'jane.doe@example.com',
      image: 'https://images.unsplash.com/photo-1761839259494-71caddcdd6b3?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDF8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      username: 'jane_doe',
      bio: 'I am a software engineer',
      location: 'New York, NY',
      createdAt: '2021-01-01',
      netWpm: 100,
      avgAccuracy: 90,
      totalTests: 20,
      achivements: 4
    },
    {
      name: 'Jim Doe',
      email: 'jim.doe@example.com',
      image: 'https://images.unsplash.com/photo-1761839259494-71caddcdd6b3?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDF8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      username: 'jim_doe',
      bio: 'I am a software engineer',
      location: 'New York, NY',
      createdAt: '2021-01-01',
      netWpm: 100,
      avgAccuracy: 90,
      totalTests: 20,
      achivements: 4
    },
    {
      name: 'Jill Doe',
      email: 'jill.doe@example.com',
      image: 'https://images.unsplash.com/photo-1761839259494-71caddcdd6b3?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDF8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      username: 'jill_doe',
      bio: 'I am a software engineer',
      location: 'New York, NY',
      createdAt: '2021-01-01',
      netWpm: 100,
      avgAccuracy: 90,
      totalTests: 20,
      achivements: 4
    },
    {
      name: 'Jack Doe',
      email: 'jack.doe@example.com',
      image: 'https://images.unsplash.com/photo-1761839259494-71caddcdd6b3?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDF8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      username: 'jack_doe',
      bio: 'I am a software engineer',
      location: 'New York, NY',
      createdAt: '2021-01-01',
      netWpm: 100,
      avgAccuracy: 90,
      totalTests: 20,
      achivements: 4
    },
  ]
  return (
    <PageLayout>
      <div className='flex justify-between my-4'>
        <h2 className='text-2xl font-bold'>Find Friends</h2>
        <CardLayout className='flex items-center gap-3 px-2'>
        <CiGrid2H className={`text-xl cursor-pointer ${viewMode === 'grid' ? 'text-primary' : ''}`} onClick={() => setViewMode('grid')}/>
        <CiGrid2V className={`text-xl cursor-pointer ${viewMode === 'list' ? 'text-primary' : ''}`} onClick={() => setViewMode('list')}/>

        </CardLayout>
      </div>
      <CardLayout className='flex items-center justify-between  p-3'>
        <InputField small className='w-1/4' label='Search by username or email' />
        <div className='flex items-center w-1/2 justify-between gap-5'>
          <SelectField className='w-full' options={sortByOptions} label='Sort by' value="newest" />
          <SelectField className='w-full' options={wpmOptions} label='WPM' value="100-150" />
          <SelectField className='w-full' options={achivementsOptions} label='Achivements' value="1-10" />
          <ButtonField small label='Reset' />
        </div>
      </CardLayout>
      <div className='flex my-4 gap-4'>
        <section className='flex flex-wrap gap-4'>
          {
            users.map((user, index) => (
              <CardLayout className='flex flex-col p-3 w-[24%]' key={index}>
                <div className='flex gap-3'>
                  <div className='w-1/4'>
                    <Image className='rounded-full w-full aspect-square object-cover' preview src={user.image} alt={user.name} />
                  </div>
                  <div className='w-3/4 flex flex-col gap-1'>
                    <h3>{user.name}</h3>
                    <p className='text-secondary text-xs'>{moment(user.createdAt).format('DD/MM/YYYY')}</p>
                    <p className='text-secondary text-xs'>{user.email}</p>
                  </div>
                </div>
                <div className='flex border-y border-white/10 my-3 py-3 justify-between'>
                  <div className='flex flex-col items-center flex-1 px-2'>
                    <h2>{user.netWpm}</h2>
                    <p className='text-secondary text-xs'>WPM</p>
                  </div>
                  <div className='flex flex-col border-x border-white/10 items-center flex-1 px-2'>
                    <h2>{user.avgAccuracy}%</h2>
                    <p className='text-secondary text-xs'>Accuracy</p>
                  </div>
                  <div className='flex flex-col border-r border-white/10 items-center flex-1 px-2'>
                    <h2>{user.totalTests}</h2>
                    <p className='text-secondary text-xs'>Tests</p>
                  </div>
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