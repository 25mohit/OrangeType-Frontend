'use client'
import CardLayout from '@/app/Layout/HOC/CardLayout'
import Image from 'next/image'
import React, { useState } from 'react'
import TypingPerformanceChart from './Utils/Chart'
import { SplitToggleIcon } from '@/app/icons'
import HistoryTable from './Utils/HistoryTable'

const ProfileStatistics = () => {
  const [isSplit, setIsSplit] = useState(false)
  const [activeTimeStamp, setActiveTimeStamp] = useState('daily')

  const CommingSoon = () => {
    return (
      <span className='text-white bg-primary z-10 text-[10px] text-center rounded px-1'>Comming Soon</span>
    )
  }
  return (
    <div className='flex w-full gap-[20px]'>
      <div className={`
          transition-all duration-500 ease-in-out flex flex-col gap-[20px]
          ${isSplit ? 'w-1/2' : 'w-[70%]'}
        `}>
        <div className='grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-[20px]'>
          <CardLayout
            className="h-[128px]"
          >
            <div className='h-full flex flex-col items-center justify-center gap-1 relative'>
              <img src="/images/assets/graph.svg" className='w-full h-full absolute object-cover top-0 left-0' alt='' />
              <h2 className='z-10 text-[32px] font-bold italic'>50</h2>
              <p className='z-10 text-[24px]'>WPM</p>
              {CommingSoon()}
            </div>
          </CardLayout>
          <CardLayout
            className="
                basis-1/3
                transition-all
              "
          >
            <div className='h-full relative flex flex-col items-center justify-center gap-3'>
              <div className="w-16 h-16 progress-high">
                <svg viewBox="0 0 100 100" className="-rotate-90">
                  <circle
                    cx="50"
                    cy="50"
                    r="45"
                    fill="none"
                    stroke="#1f2937"
                    strokeWidth="10"
                  />

                  <circle
                    className="progress transition-all duration-500"
                    cx="50"
                    cy="50"
                    r="45"
                    fill="none"
                    strokeWidth="10"
                    strokeLinecap="round"
                    strokeDasharray="283"
                    stroke-dashoffset="70"
                  />
                </svg>

              </div>
              <span className='absolute top-[23%] italic'>80%</span>
              <p className='text-[24px]'>Accuracy</p>
            </div>
          </CardLayout>
          <CardLayout
            className="
                basis-1/3
                transition-all
              "
          >
            <div className='h-full flex flex-col items-center justify-center gap-1 relative'>
              <img src="/images/assets/keyboard.svg" className='opacity-50 w-full h-full absolute object-cover top-0 left-0' alt='' />
              <h1 className='z-10 text-[40px] italic font-bold'>100</h1>
              <span className='z-10 text-[24px]'>Total Tests</span>
{CommingSoon()}
            </div>
          </CardLayout>

        </div>
        <div>
          <CardLayout>
            <div className='flex items-center justify-between p-[12px]'>
              <h1 className='text-[20px] font-bold'>Typing Performance</h1>
              {CommingSoon()}
              <div className='flex items-center gap-[24px]'>
                <span className={`font-[500] cursor-pointer text-sm ${activeTimeStamp === 'daily' ? 'text-primary' : 'text-secondary'}`} onClick={() => setActiveTimeStamp('daily')}>Daily</span>
                <span className={`font-[500] cursor-pointer text-sm ${activeTimeStamp === 'weekly' ? 'text-primary' : 'text-secondary'}`} onClick={() => setActiveTimeStamp('weekly')}>Weekly</span>
                <span className={`font-[500] cursor-pointer text-sm ${activeTimeStamp === 'monthly' ? 'text-primary' : 'text-secondary'}`} onClick={() => setActiveTimeStamp('monthly')}>Monthly</span>
              </div>
            </div>
            <div className='pb-1'>
              <TypingPerformanceChart />
            </div>
          </CardLayout>
        </div>
        <div className='grid grid-cols-3 gap-[20px]'>
          <CardLayout className='h-[128px]'>
            <div className='flex h-full items-center pl-[17px] gap-[16px]'>
              <div className='bg-[#121715] w-[56px] h-[56px] flex items-center justify-center text-[20px] font-bold italic rounded-lg shadow-lg'>12</div>
              <div className='flex flex-col text-[17px] '>
                <p>Highest</p>
                <p> WPM</p>
              </div>
              {CommingSoon()}
            </div>
          </CardLayout>
          <CardLayout className='h-[128px]'>
            <div className='flex h-full items-center pl-[17px] gap-[16px]'>
              <div className='bg-[#121715] w-[56px] h-[56px] flex items-center justify-center text-[20px] font-bold italic rounded-lg shadow-lg'>100%</div>
              <div className='flex flex-col text-[17px] '>
                <p>Best</p>
                <p>Accuracy</p>
              </div>
              {CommingSoon()}
            </div>
          </CardLayout>
          <CardLayout className='h-[128px]'>
            <div className='flex h-full items-center pl-[17px] gap-[16px]'>
              <div className='bg-[#121715] w-[56px] h-[56px] flex items-center justify-center text-[20px] font-bold italic rounded-lg shadow-lg'>100</div>
              <div className='flex flex-col text-[17px] '>
                <p>Average</p>
                <p>Keystrokes</p>
              </div>
              {CommingSoon()}
            </div>
          </CardLayout>
        </div>
        <div className='grid grid-cols-3 gap-[20px]'>
          <CardLayout className='h-[128px]'>
            <div className='flex h-full items-center pl-[17px] gap-[16px]'>
              <div className='bg-[#121715] w-[56px] h-[56px] flex items-center justify-center text-[20px] font-bold italic rounded-lg shadow-lg'>50%</div>
              <div className='flex flex-col text-[17px] '>
                <p>Backspace</p>
                <p>Rate</p>
              </div>
              {CommingSoon()}
            </div>
          </CardLayout>
          <CardLayout className='h-[128px]'>
            <div className='flex h-full items-center pl-[17px] gap-[16px]'>
              <div className='bg-[#121715] w-[56px] h-[56px] flex items-center justify-center text-[20px] font-bold italic rounded-lg shadow-lg'>12<span className='text-[13px] font-normal'>d</span>4<span className='text-[13px] font-normal'>h</span></div>
              <div className='flex flex-col text-[17px] '>
                <p>Time</p>
                <p>Played</p>
              </div>
              {CommingSoon()}
            </div>
          </CardLayout>
          <CardLayout className='h-[128px]'>
            <div className='flex h-full items-center pl-[17px] gap-[16px]'>
              <div className='bg-[#121715] w-[56px] h-[56px] flex items-center justify-center text-[20px] font-bold italic rounded-lg shadow-lg'>100%</div>
              <div className='flex flex-col'>
                <p>Consistency</p>
                <p>Score</p>
              </div>
              {CommingSoon()}
            </div>
          </CardLayout>
        </div>
      </div>
      <div className={`
          transition-all duration-500 ease-in-out rounded-lg
          ${isSplit ? 'w-1/2' : 'w-[30%]'}
        `}>
        <CardLayout className='p-4 flex flex-col gap-4'>
          <div className='flex items-center gap-[12px]'>
            <SplitToggleIcon className='cursor-pointer' onClick={() => setIsSplit(!isSplit)} />
            <h1 className='text-[24px]'>Test History</h1>
            
          </div>
          <HistoryTable isSplit={isSplit}/>
        </CardLayout>
      </div>
    </div>
  )
}

export default ProfileStatistics