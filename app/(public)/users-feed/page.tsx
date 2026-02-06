'use client'
import ButtonField from '@/app/components/Utils/ButtonField'
import InputField from '@/app/components/Utils/InputField'
import SelectField from '@/app/components/Utils/SelectField'
import CardLayout from '@/app/Layout/HOC/CardLayout'
import PageLayout from '@/app/Layout/PageLayout'
import { Image } from 'antd'
import moment from 'moment'
import React from 'react'

const UsersFeed = () => {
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
        <div>Grid</div>
      </div>
      <CardLayout className='flex items-center justify-between  px-3 py-2'>
        <InputField small className='w-1/4' label='Search by username or email' />
        <div className='flex items-center w-1/2 justify-between gap-5'>
          <SelectField className='w-full' options={[]} label='Sort by' value="" />
          <SelectField className='w-full' options={[]} label='WPM' />
          <SelectField className='w-full' options={[]} label='Achivements' />
          <ButtonField small label='Reset' />
        </div>
      </CardLayout>
      <div className='flex my-4 gap-4'>
        <section className='flex flex-wrap gap-4'>
          {
            users.map((user, index) => (
              <CardLayout className='flex flex-col p-2 w-[24%]' key={index}>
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
                <div className='flex border-y border-white/10 my-2 py-3 justify-between'>
                  <div className='flex flex-col items-center flex-1'>
                    <h2>{user.netWpm}</h2>
                    <p className='text-secondary text-xs'>WPM</p>
                  </div>
                  <div className='flex flex-col border-x border-white/10 items-center flex-1'>
                    <h2>{user.avgAccuracy}%</h2>
                    <p className='text-secondary text-xs'>Accuracy</p>
                  </div>
                  <div className='flex flex-col border-r border-white/10 items-center flex-1'>
                    <h2>{user.totalTests}</h2>
                    <p className='text-secondary text-xs'>Tests</p>
                  </div>
                  <div className='flex flex-col items-center flex-1'>
                    <h2>{user.achivements}</h2>
                    <p className='text-secondary break-words text-center text-xs'>Achivements</p>
                  </div>
                </div>
                <div className='flex justify-end'>
                  <ButtonField small outlined label='Add Friend' />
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