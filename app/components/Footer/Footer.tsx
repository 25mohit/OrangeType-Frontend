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
  flex justify-center h-24 flex-col items-center gap-4
    transition-opacity duration-300 ease-in-out
    ${isRunning ? 'opacity-0 pointer-events-none' : 'opacity-100'}
  `}>
      <div className='flex items-center gap-14 max-sm:gap-7'>
        <Link className='flex text-gray-400 hover:text-gray-200 items-center text-md  max-sm:text-sm gap-1' href="/write-to-us"><MessageIcon /> Write us</Link>
        <Link className='flex text-gray-400 hover:text-gray-200 items-center text-md  max-sm:text-sm gap-1' href="/about-us"><InfoIcon /> About</Link>
        <Link className='flex text-gray-400 hover:text-gray-200 items-center text-md  max-sm:text-sm gap-1' href="/teams"><TeamsIcon /> Team</Link>
      </div>
      <span className='text-sm  max-sm:text-[12px] text-disabled select-none'>© 2025 OrangeType. All rights reserved. | <Link href="/privacy-policy">Privacy & Policy</Link></span>
    </footer>
  )
}

export default Footer