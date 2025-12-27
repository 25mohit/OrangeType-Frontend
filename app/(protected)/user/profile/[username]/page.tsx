'use client'
import { AchivementBlank, AchivementShield, AddFriend, EditPencilIcon, FacebookIcon, InstagramIcon, SearchIcon, ShareIcon, XIcon } from '@/app/icons'
import CardLayout from '@/app/Layout/HOC/CardLayout'
import PageLayout from '@/app/Layout/PageLayout'
import Image from 'next/image'
import Link from 'next/link'
import React, { useEffect, useRef, useState } from 'react'
import ProfileFriendsTable from '../component/ProfileFriendsTable'
import LockIcon from '@/app/icons/LockIcon'
import { useDispatch, useSelector } from 'react-redux'
import { AppDispatch, RootState } from '@/store/store'
import { getUserProfile } from '@/slices/userSlice'
import moment from 'moment'
import AchivementsSection from '../component/AchivementsSection'
import Skeleton from '@/app/components/Utils/SkeltonLoader'
import { encryptData } from '@/lib/encryption.server'
import { useParams } from 'next/navigation'
import { Image as ANTDImage, Tooltip } from 'antd';
import ProfileUpdate from './component/ProfileUpdate'

const Profile = () => {
  const params = useParams();
  const username = params.username as string;

  const [value, setValue] = useState('')
  const [profieImg, setProfieImg] = useState<string>('')
  const [profileUpdateView, setProfileUpdateView] = useState(false)

  const isActive = value.length > 0
  const containerRef = useRef<HTMLDivElement | null>(null)

  const dispatch = useDispatch<AppDispatch>();
  const { isLoading, isError, userError, userProfile } = useSelector((state: RootState) => state.user);

  useEffect(() => {
    dispatch(getUserProfile(username))
  }, [])

  useEffect(() => {
    if (userProfile && Object.keys(userProfile).length > 0) {
      sessionStorage.setItem('v', JSON.stringify(encryptData(userProfile.socialLinks)));
      sessionStorage.setItem('m', JSON.stringify(encryptData(userProfile.mobile)));
      setProfieImg(userProfile?.avatar)
      if (username) {
        sessionStorage.setItem('u', JSON.stringify(encryptData({ username })));
      }
    }
  }, [userProfile])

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
    <>
      <ProfileUpdate isOpen={profileUpdateView} setIsOpen={setProfileUpdateView} profieImg={profieImg} setProfieImg={setProfieImg} />
      <div className='flex flex-col gap-[20]'>
        <section className='flex max-md:flex-col w-full gap-[20]'>
          <CardLayout className='px-10.5 max-md:px-5 max-md:w-full relative py-7.75 flex flex-col items-center gap-5 pb-6 w-1/2'>
            {/* Logo */}
            <div className="relative w-30.5 h-30.5 cursor-pointer group">

              {/* ANIMATED GRADIENT RING */}
              <div
                className=" absolute inset-0 rounded-full blur-lg"
                style={{
                  background:
                    'conic-gradient(from 0deg, #22c55e,#4292c6, #fb923c, #ffffff, #22c55e)',
                  animation: 'spinGradient 4s linear infinite',
                }}
              />

              {/* INNER CONTAINER */}
              <div className="relative z-10 w-full h-full rounded-full ">
                {profieImg !== '' ? <ANTDImage
                  src={`https://orangetype-avatar.s3.ap-south-1.amazonaws.com/avatars/${profieImg}`}
                  alt="User Profile Logo"
                  className="object-cover rounded-full"
                  height="100%"

                /> : <div></div>}
              </div>

              {/* EDIT ICON */}
              <Tooltip title="Edit Image" placement='right'>

                <EditPencilIcon onClick={() => setProfileUpdateView(true)}
                  style={{ fill: '#ffffff' }}
                  className="h-5.5 w-3 px-0.75 rounded-lg rotate-45 absolute bottom-1 right-4 bg-primary z-20" />
              </Tooltip>
            </div>
            <Tooltip title="Share Profile" placement='left'>
              <ShareIcon className='absolute right-4 top-4 cursor-pointer' style={{ fill: '#ffffff' }} />
            </Tooltip>
            <div className='flex flex-col items-center'>
              {
                userProfile?.username ?
                  <h3 className='text-lg font-bold'>{userProfile?.username}</h3>
                  : <Skeleton className='h-5 w-25 mb-2' />
              }
              <span className='text-tertiary text-[12px]'>Since {moment(userProfile?.since).format('MMM YYYY')}</span>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 my-5 gap-4.5 w-full">

              <div className='flex rounded-lg px-3.25 py-3 bg-background-black flex-col justify-center items-center'>
                {
                  !isLoading ?
                    <p className='text-[16.5px] font-bold'>{userProfile?.counts.friends}</p>
                    : <Skeleton className='h-5 w-10 mb-1' />
                }
                <span className='text-[14.7px] max-lg:text-sm text-tertiary'>Friends</span>
              </div>
              <div className='flex rounded-lg px-3.25 py-3 bg-background-black flex-col justify-center items-center'>
                {
                  !isLoading ?
                    <p className='text-[16.5px] font-bold'>{userProfile?.counts.followers}</p>
                    : <Skeleton className='h-5 w-10 mb-1' />
                }
                <span className='text-[14.7px] max-lg:text-sm text-tertiary'>Followers</span>
              </div>
              <div className='flex rounded-lg px-3.25 py-3 bg-background-black flex-col justify-center items-center'>
                {
                  !isLoading ?
                    <p className='text-[16.5px] font-bold'>{userProfile?.counts.following}</p>
                    : <Skeleton className='h-5 w-10 mb-1' />
                }
                <span className='text-[14.7px] max-lg:text-sm text-tertiary'>Following</span>
              </div>
              <div className='flex rounded-lg px-3.25 py-3 bg-background-black flex-col justify-center items-center'>
                {
                  !isLoading ?
                    <p className='text-[16.5px] font-bold'>{userProfile?.counts.tests}</p>
                    : <Skeleton className='h-5 w-10 mb-1' />
                }
                <span className='text-[14.7px] max-lg:text-sm text-tertiary'>Tests</span>
              </div>
            </div>
            <div className='flex justify-center items-center gap-8 mb-2'>
              {
                userProfile && Object.keys(userProfile?.socialLinks).length > 0 ?
                  <>
                    {userProfile?.socialLinks?.twitter && <Link target="_blank" className='bg-background-black hover:bg-primary w-10.75 h-10.75 flex items-center justify-center rounded-lg cursor-pointer' href={userProfile?.socialLinks?.twitter || ""}><XIcon /></Link>}
                    {userProfile?.socialLinks?.facebook && <Link target="_blank" className='bg-background-black hover:bg-primary w-10.75 h-10.75 flex items-center justify-center rounded-lg cursor-pointer' href={userProfile?.socialLinks?.facebook || ""}><FacebookIcon /></Link>}
                    {userProfile?.socialLinks?.instagram && <Link target="_blank" className='bg-background-black hover:bg-primary w-10.75 h-10.75 flex items-center justify-center rounded-lg cursor-pointer' href={userProfile?.socialLinks?.instagram || ""}><InstagramIcon /></Link>}
                  </>
                  :
                  isLoading ? <>
                    <Skeleton className='h-10.75 w-10.75' />
                    <Skeleton className='h-10.75 w-10.75' />
                    <Skeleton className='h-10.75 w-10.75' />
                  </> : <></>
              }
            </div>
          </CardLayout>
          <CardLayout className='py-2.5 max-md:w-full flex flex-col pb-6 w-1/2'>
            <div className='flex px-6 pb-2.5 items-center justify-between border-b border-gray-500'>
              <h2 className='text-[18px] text-disabled'>Friends</h2>
              <div ref={containerRef} className={`${isActive ? 'px-4 bg-surface rounded-lg' : ''}`}>
                <div
                  className={`relative transition-all duration-300 ease-in-out ${isActive ? 'w-[320px]' : 'w-50'}`}>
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
            <ProfileFriendsTable isFriends={userProfile?.counts.friends} />
          </CardLayout>
        </section>
        <section>
          <CardLayout className=' flex flex-col pb-6 w-full'>
            <AchivementsSection hasAchivement={userProfile?.counts?.achievements} />
          </CardLayout>
        </section>
      </div>
    </>
  )
}

export default Profile