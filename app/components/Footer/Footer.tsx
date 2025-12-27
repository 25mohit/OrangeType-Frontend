'use client'
import { InfoIcon, MessageIcon, TeamsIcon } from '@/app/icons'
import PageLayout from '@/app/Layout/PageLayout'
import { RootState } from '@/store/store'
import Link from 'next/link'
import React from 'react'
import { useSelector } from 'react-redux'

const Footer = () => {
  const { isRunning } = useSelector((state: RootState) => state.test)

  return (
    <footer className={`
  flex justify-center h-24 flex-col items-center my-10 gap-4 max-md:gap-2
    transition-opacity duration-300 ease-in-out
    ${isRunning ? 'opacity-0 pointer-events-none' : 'opacity-100'}
  `}>
      <h1 className='text-gray-600 whitespace-nowrap text-sm text-center  max-md:text-[10px]'>OrangeType - Typing Practice Platform</h1>
      <p className='text-gray-600 text-sm text-center px-30 max-md:px-5 max-md:text-[10px]'>
        OrangeType is an online typing practice platform designed to help users
        improve typing speed, accuracy, and consistency through timed tests,
        custom content selection, and detailed performance statistics.
      </p>
      <div className='flex items-center gap-14 max-sm:gap-7'>
        <Link className='flex text-gray-400 hover:text-gray-200 items-center text-md  max-md:text-[10px] gap-1' href="/write-to-us"><MessageIcon /> Write us</Link>
        <Link className='flex text-gray-400 hover:text-gray-200 items-center text-md  max-md:text-[10px] gap-1' href="/about-us"><InfoIcon /> About</Link>
        <Link className='flex text-gray-400 hover:text-gray-200 items-center text-md  max-md:text-[10px] gap-1' href="/teams"><TeamsIcon /> Team</Link>
        <Link
          href="/privacy-policy"
          target="_self"
          rel="noopener"
          className='flex text-gray-400 hover:text-gray-200 items-center text-md  max-md:text-[10px] gap-1'
        >
          Privacy Policy
        </Link>
      </div>
      <span className='text-sm mb-5 max-md:text-[10px] text-disabled select-none'>© 2025 OrangeType. All rights reserved.</span>
    </footer>
  )
}

export default Footer