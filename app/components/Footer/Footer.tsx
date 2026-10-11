'use client'
import { RootState } from '@/store/store'
import Link from 'next/link'
import { IoMdInformationCircleOutline } from 'react-icons/io'
import { MdLockOutline, MdSpeed } from 'react-icons/md'
import { TiMessageTyping } from 'react-icons/ti'
import { useSelector } from 'react-redux'
import { FiTool } from "react-icons/fi";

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
      <div className='flex px-4 max-[419px]:px-2 max-sm:justify-center flex-wrap items-center gap-6 max-[493px]:gap-3'>
        {isLoggedInUser?.role !== 'org_student' && <Link className='flex items-center gap-1 text-[10px] text-disabled transition-colors hover:text-secondary' href="/write-to-us">
          {/* <MessageIcon className='w-4' /> */}
          <TiMessageTyping className='text-[16px] max-[440px]:hidden' />

          write us</Link>}
        <Link className='flex items-center gap-1 text-[10px] text-disabled transition-colors hover:text-secondary' href="/about-us">
          {/* <InfoIcon className='w-4' /> */}
          <IoMdInformationCircleOutline className='text-[12px] max-[440px]:hidden' />

          about</Link>
        <Link className='flex items-center gap-1 text-[10px] text-disabled transition-colors hover:text-secondary' href="/features">
          {/* <InfoIcon className='w-4' /> */}
          <FiTool className='text-[12px] max-[440px]:hidden' />
          {/* <SiCodeblocks className='text-[12px] max-[440px]:hidden' /> */}
          features</Link>
        {/* <Link className='flex text-gray-600 hover:text-gray-200 items-center text-[10px] gap-1' href="/data-deletion">
          <BsDatabaseFillDash className='text-[12px] max-[440px]:hidden'/>
          Data Deletion</Link> */}
        {/* <Link className='flex text-gray-600 hover:text-gray-200 items-center text-[10px] gap-1' href="/teams"><TeamsIcon /> Team</Link> */}
        <Link href="/privacy-policy" target="_self" rel="noopener" className='flex items-center gap-1 text-[10px] text-disabled transition-colors hover:text-secondary'>
          {/* <PrivacyIcon className='w-4' /> */}
          <MdLockOutline className='text-[12px] max-[440px]:hidden' />
          privacy policy
        </Link>
        <Link href="/typing-speed-test" target="_self" rel="noopener" className='flex items-center gap-1 text-[10px] text-disabled transition-colors hover:text-secondary'>
          {/* <PrivacyIcon className='w-4' /> */}
          <MdSpeed className='text-[12px] max-[440px]:hidden' />
          typing test
        </Link>
      </div>
      <div className='flex select-none flex-wrap justify-center px-2 text-[10px] text-disabled'>
        <span >© 2026 OrangeType. all rights reserved&nbsp;</span>
        <span>Developed by <Link href="https://whiteunicorn.in/" target="_blank" rel="noopener" className='transition-colors hover:text-secondary'>WhiteUnicorn</Link></span>
      </div>
    </footer>
  )
}

export default Footer
