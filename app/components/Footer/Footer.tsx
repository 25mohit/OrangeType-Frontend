'use client'
import { RootState } from '@/store/store'
import Link from 'next/link'
import { BsDatabaseFillDash } from 'react-icons/bs'
import { IoMdInformationCircleOutline } from 'react-icons/io'
import { MdLockOutline, MdSpeed } from 'react-icons/md'
import { SiCodeblocks } from 'react-icons/si'
import { TiMessageTyping } from 'react-icons/ti'
import { useSelector } from 'react-redux'

const Footer = () => {
  const { isRunning } = useSelector((state: RootState) => state.test)
  const { isLoggedInUser } = useSelector(
    (state: RootState) => state.auth
  )
  return (
    <footer className={`
  flex h-10 flex-col justify-center items-center gap-1 max-md:gap-2
    transition-opacity duration-300 ease-in-out
    ${isRunning ? 'hidden pointer-events-none' : 'opacity-100'}
  `}>
      {/* <h1 className='text-gray-500 whitespace-nowrap text-[10px] text-center '>OrangeType - Typing Practice Platform</h1> */}
      {/* <p className='text-gray-500 text-[10px] text-center px-30 max-md:px-5'>
        OrangeType is an online typing practice platform designed to help users
        improve typing speed, accuracy, and consistency through timed tests,
        custom content selection, and detailed performance statistics.
      </p> */}
      <div className='flex px-4 max-sm:justify-center flex-wrap items-center gap-6 max-sm:gap-3'>
        {isLoggedInUser?.role !== 'org_student' && <Link className='flex text-gray-600 hover:text-gray-200 items-center text-[10px] gap-1' href="/write-to-us">
          {/* <MessageIcon className='w-4' /> */}
          <TiMessageTyping className='text-[16px]' />

          Write us</Link> }
        <Link className='flex text-gray-600 hover:text-gray-200 items-center text-[10px] gap-1' href="/about-us">
          {/* <InfoIcon className='w-4' /> */}
          <IoMdInformationCircleOutline className='text-[12px]' />

          About</Link>
        <Link className='flex text-gray-600 hover:text-gray-200 items-center text-[10px] gap-1' href="/features">
          {/* <InfoIcon className='w-4' /> */}
          <SiCodeblocks className='text-[12px]' />
          Features</Link>
        {/* <Link className='flex text-gray-600 hover:text-gray-200 items-center text-[10px] gap-1' href="/data-deletion">
          <BsDatabaseFillDash className='text-[12px]'/>
          Data Deletion</Link> */}
        {/* <Link className='flex text-gray-600 hover:text-gray-200 items-center text-[10px] gap-1' href="/teams"><TeamsIcon /> Team</Link> */}
        <Link href="/privacy-policy" target="_self" rel="noopener" className='flex text-gray-600 hover:text-gray-200 items-center text-[10px] gap-1'>
          {/* <PrivacyIcon className='w-4' /> */}
          <MdLockOutline className='text-[12px]' />
          Privacy Policy
        </Link>
        <Link href="/typing-speed-test" target="_self" rel="noopener" className='flex text-gray-600 hover:text-gray-200 items-center text-[10px] gap-1'>
          {/* <PrivacyIcon className='w-4' /> */}
          <MdSpeed className='text-[12px]' />
          Typing Test
        </Link>
      </div>
      <span className='text-[10px] text-gray-600 select-none'>© 2026 OrangeType. All rights reserved.</span>
    </footer>
  )
}

export default Footer