'use client'
import { AchivementBlank, AchivementShield, AddFriend, EditPencilIcon, FacebookIcon, InstagramIcon, SearchIcon, ShareIcon, XIcon } from '@/app/icons'
import CardLayout from '@/app/Layout/HOC/CardLayout'
import PageLayout from '@/app/Layout/PageLayout'
import Image from 'next/image'
import Link from 'next/link'
import React, { useEffect, useRef, useState } from 'react'
import ProfileFriendsTable from './component/ProfileFriendsTable'
import LockIcon from '@/app/icons/LockIcon'

const Profile = () => {
  const [value, setValue] = useState('')

  const isActive = value.length > 0
  const containerRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        isActive &&
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setValue('') // 👈 closes search
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [isActive])

  return (
    <div className='flex flex-col gap-[20]'>
      <section className='flex w-full gap-[20]'>
        <CardLayout className='px-[42px] relative py-[31px] flex flex-col items-center gap-5 pb-6 w-1/2'>
          {/* Logo */}
          <div className="relative w-[122px] h-[122px] cursor-pointer group">

            {/* ANIMATED GRADIENT RING */}
            <div
              className="
      absolute inset-0 rounded-full
      blur-[10px]
    "
              style={{
                background:
                  'conic-gradient(from 0deg, #22c55e, #fb923c, #ffffff, #22c55e)',
                animation: 'spinGradient 6s linear infinite',
              }}
            />

            {/* INNER CONTAINER */}
            <div className="relative z-10 w-full h-full rounded-full bg-black">
              <img
                src="https://plus.unsplash.com/premium_photo-1739538279172-9bd4d900e60e?q=80&w=1074&auto=format&fit=crop"
                alt="User Profile Logo"
                className="w-full h-full object-cover rounded-full"
              />
            </div>

            {/* EDIT ICON */}
            <EditPencilIcon
              style={{ fill: '#ffffff' }}
              className="
      h-5.5 w-3 px-[3px]
      rounded-lg rotate-45
      absolute bottom-1 right-4
      bg-primary z-20
    "
            />

           
          </div>


          <ShareIcon className='absolute right-4 top-4 cursor-pointer' style={{ fill: '#ffffff' }} />
          <div className='flex flex-col items-center'>
            <h3 className='text-[16px] font-bold'>Prince-123</h3>
            <span className='text-tertiary text-sm'>since Dec 2025</span>
          </div>
          <div className='flex item-center justify-between my-[20px] gap-[18px] w-full'>
            <div className='flex w-full rounded-lg px-[13px] py-[12px] bg-background-black flex-col justify-center items-center'>
              <p className='text-[16.5px] font-bold'>100</p>
              <span className='text-[14.7px] text-tertiary'>Friends</span>
            </div>
            <div className='flex w-full rounded-lg px-[13px] py-[12px] bg-background-black flex-col justify-center items-center'>
              <p className='text-[16.5px] font-bold'>100</p>
              <span className='text-[14.7px] text-tertiary'>Followers</span>
            </div>
            <div className='flex w-full rounded-lg px-[13px] py-[12px] bg-background-black flex-col justify-center items-center'>
              <p className='text-[16.5px] font-bold'>100</p>
              <span className='text-[14.7px] text-tertiary'>Following</span>
            </div>
            <div className='flex w-full rounded-lg px-[13px] py-[12px] bg-background-black flex-col justify-center items-center'>
              <p className='text-[16.5px] font-bold'>100</p>
              <span className='text-[14.7px] text-tertiary'>Tests</span>
            </div>
          </div>
          <div className='flex justify-center items-center gap-[32px] mb-2'>
            <Link className='bg-background-black hover:bg-primary w-[43px] h-[43px] flex items-center justify-center rounded-lg cursor-pointer' href=''><XIcon /></Link>
            <Link className='bg-background-black hover:bg-primary w-[43px] h-[43px] flex items-center justify-center rounded-lg cursor-pointer' href=''><FacebookIcon /></Link>
            <Link className='bg-background-black hover:bg-primary w-[43px] h-[43px] flex items-center justify-center rounded-lg cursor-pointer' href=''><InstagramIcon /></Link>
          </div>
        </CardLayout>
        <CardLayout className='py-2.5 flex flex-col pb-6 w-1/2'>
          <div className='flex px-6 pb-2.5 items-center justify-between border-b border-gray-500'>
            <h2 className='text-[18px] text-disabled'>Friends</h2>
            <div ref={containerRef} className={`${isActive ? 'px-4 bg-surface rounded-lg' : ''}`}>
              <div
                className={`relative transition-all duration-300 ease-in-out ${isActive ? 'w-[320px]' : 'w-[200px]'}`}>
                <div
                  className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-all duration-300 ${isActive ? 'bg-[#2B2F2D99] shadow-xl' : 'bg-[#8A441529] shadow'}`}>
                  {/* Icon */}
                  <SearchIcon
                    className={`transition-colors duration-300${isActive ? 'text-white' : 'text-primary'}`}
                    style={{ fill: isActive ? 'white' : '#B65D1D' }} />

                  {/* Input */}
                  <input
                    type="text"
                    value={value}
                    onChange={(e) => setValue(e.target.value)}
                    placeholder="Search Friends"
                    className="w-full bg-transparent outline-none text-sm text-white placeholder:text-primary " />
                </div>
              </div>
              {
                isActive && (
                  <section className='flex z-10 flex-col gap-4 pt-3 absolute bg-surface w-[320px] p-4 rounded-xl shadow-2xl'>
                    <div className='flex items-center justify-between text-sm'>
                      <span>mohit123</span>
                    </div>
                    <div className='flex items-center justify-between text-sm'>
                      <span>mohit123</span>
                    </div>
                  </section>
                )
              }

            </div>
          </div>
          <ProfileFriendsTable />
        </CardLayout>
      </section>
      <section>
        <CardLayout className=' flex flex-col pb-6 w-full'>
          <div className='p-6 py-4 border-b border-gray-500'>
            <h2 className='text-[18px] text-disabled'>Achivements</h2>
          </div>
          <div className='flex flex-col px-4 py-8 gap-10'>
            <div className='flex items-center justify-between px-3'>
              <AchivementShield className='cursor-pointer' />
              <AchivementBlank className='cursor-pointer' />
              <AchivementBlank className='cursor-pointer' />
              <AchivementBlank className='cursor-pointer' />
              <AchivementBlank className='cursor-pointer' />
              <AchivementBlank className='cursor-pointer' />
              <AchivementBlank className='cursor-pointer' />
              <AchivementBlank className='cursor-pointer' />
              <AchivementBlank className='cursor-pointer' />
            </div>
            <div className='flex items-center justify-between px-3'>
              <AchivementShield className='cursor-pointer' />
              <AchivementBlank className='cursor-pointer' />
              <AchivementBlank className='cursor-pointer' />
              <AchivementBlank className='cursor-pointer' />
              <AchivementBlank className='cursor-pointer' />
              <AchivementBlank className='cursor-pointer' />
              <AchivementBlank className='cursor-pointer' />
              <AchivementBlank className='cursor-pointer' />
              <AchivementBlank className='cursor-pointer' />
            </div>
          </div>
        </CardLayout>
      </section>
    </div>
  )
}

export default Profile