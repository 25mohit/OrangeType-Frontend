import CardLayout from '@/app/Layout/HOC/CardLayout';
import { getStatisticsOverview, getUserTypingPerformance } from '@/slices/statisticsSlice';
import { AppDispatch, RootState } from '@/store/store';
import Lottie from 'lottie-react';
import moment from 'moment';
import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import TypingPerformanceChart from './Utils/Chart';
import { SplitToggleIcon } from '@/app/icons';
import HistoryTable from './Utils/HistoryTable';
import lottieLoading from "@/app/assets/lotties/small-loading.json";
import { formatDuration } from '@/lib/function';

const MySelf = () => {
  const [isSplit, setIsSplit] = useState(false)
  const [activeTimeStamp, setActiveTimeStamp] = useState('daily')
  const [activeMetrics, setActiveMetrics] = useState('wpm')

  const dispatch = useDispatch<AppDispatch>();
  const { statistics, isStatisticsLoading, statisticsError, isTypingPerformanceLoading, typingPerformance, typingPerformanceError } = useSelector((state: RootState) => state.statistics);

  useEffect(() => {
    dispatch(getStatisticsOverview())
  }, [])

  useEffect(() => {
    dispatch(getUserTypingPerformance({ type: activeTimeStamp, metrics: activeMetrics }))
  }, [activeTimeStamp, activeMetrics])


  const radius = 45
  const circumference = 2 * Math.PI * radius
  const accuracy = statistics?.avgAccuracy ?? 0

  const offset = circumference * (1 - accuracy / 100)

  return (
    <div className={`flex text-white max-lg:flex-col w-full gap-5`}>
      <div className={`max-lg:w-full 
          transition-all relative duration-500 ease-in-out flex flex-col gap-5
          ${isSplit ? 'w-1/2' : 'w-[70%]'}
        `}>
        <div className='grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-5'>
          <CardLayout
            className="h-32 overflow-hidden"
          >
            <div className='h-full flex flex-col items-center justify-center gap-1 relative'>
              {isStatisticsLoading ? <Lottie
                animationData={lottieLoading}
                loop
                autoplay
                className="w-20 h-20 absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
              /> : <>
                <img src="/images/assets/graph.svg" className='w-full h-full absolute object-cover top-0 left-0' alt='' />
                <h2 className='z-10 text-[32px] font-bold italic'>{statistics?.avgWpm || 0}</h2>
                <p className='z-10 text-6'>WPM</p> </>}
            </div>
          </CardLayout>
          <CardLayout
            className=" h-32
                basis-1/3
                transition-all
              "
          >
            <div className='h-full relative flex flex-col items-center justify-center gap-3'>
              {isStatisticsLoading ? <Lottie
                animationData={lottieLoading}
                loop
                autoplay
                className="w-20 h-20 absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
              /> : <>
                <div className="w-16 h-16 relative">
                  <svg viewBox="0 0 100 100" className="-rotate-90">
                    {/* Background */}
                    <circle
                      cx="50"
                      cy="50"
                      r={radius}
                      fill="none"
                      stroke="#1f2937"
                      strokeWidth="10"
                    />

                    {/* Progress */}
                    <circle
                      cx="50"
                      cy="50"
                      r={radius}
                      fill="none"
                      strokeWidth="10"
                      strokeLinecap="round"
                      stroke="#22c55e" // green
                      strokeDasharray={circumference}
                      strokeDashoffset={offset}
                      className="transition-all duration-700 ease-out"
                    />
                  </svg>

                </div>
                <span className='absolute top-[30%] text-[10px] italic'>{statistics?.avgAccuracy || 0}%</span>
                <p className='text-6'>Accuracy</p>
              </>}
            </div>
          </CardLayout>
          <CardLayout
            className=" h-32
                basis-1/3
                transition-all overflow-hidden
              "
          >
            <div className='h-32 flex flex-col items-center justify-center gap-1 relative'>
              {isStatisticsLoading ? <Lottie
                animationData={lottieLoading}
                loop
                autoplay
                className="w-20 h-20 absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
              /> : <><img src="/images/assets/keyboard.svg" className='opacity-50 w-full h-full absolute object-cover top-0 left-0' alt='' />
                <h1 className='z-10 text-[40px] italic font-bold'>{statistics?.totalTests || 0}</h1>
                <span className='z-10 text-6'>Total Tests</span></>}
            </div>
          </CardLayout>

        </div>
        <div>
          <CardLayout className='relative'>
            {/* <span className='absolute backdrop-blur-xs rounded-lg w-full h-full flex items-center justify-center text-white text-xs'>Comming Soon</span> */}
            <div className='flex items-center justify-between p-3'>
              <h1 className='text-[20px] font-bold'>Typing Performance</h1>
              <div className='flex items-center gap-8 max-sm:flex-col max-sm:items-end max-sm:gap-2'>
                <div className='text-xs flex gap-4 max-sm:gap-3'>
                  <span className={`cursor-pointer ${activeMetrics === 'wpm' ? 'text-primary' : 'text-secondary'}`} onClick={() => setActiveMetrics('wpm')}>WPM</span>
                  <span className={`cursor-pointer ${activeMetrics === 'accuracy' ? 'text-primary' : 'text-secondary'}`} onClick={() => setActiveMetrics('accuracy')}>Accuracy</span>
                </div>
                <div className='flex items-center gap-4 max-sm:gap-3 text-xs'>
                  <span className={`cursor-pointer ${activeTimeStamp === 'daily' ? 'text-primary' : 'text-secondary'}`} onClick={() => setActiveTimeStamp('daily')}>Daily</span>
                  <span className={`cursor-pointer ${activeTimeStamp === 'weekly' ? 'text-primary' : 'text-secondary'}`} onClick={() => setActiveTimeStamp('weekly')}>Weekly</span>
                  <span className={`cursor-pointer ${activeTimeStamp === 'monthly' ? 'text-primary' : 'text-secondary'}`} onClick={() => setActiveTimeStamp('monthly')}>Monthly</span>
                </div>
              </div>
            </div>
            <div className='pb-1'>
              {isTypingPerformanceLoading ? <div className="h-[350px] flex items-center justify-center">
                <Lottie
                  animationData={lottieLoading}
                  loop
                  autoplay
                  className="w-20 h-20"
                />
              </div> :
                <TypingPerformanceChart timeStamp={activeTimeStamp} metrics={activeMetrics} typingPerformance={typingPerformance} />
              }
            </div>
          </CardLayout>
        </div>
        <div className='grid grid-cols-3 max-md:grid-cols-2 max-sm:grid-cols-1 gap-5'>
          <CardLayout className='h-32 max-sm:h-26 ov'>
            <div className='flex h-full items-center pl-4.25 gap-4'>
              <div className='bg-background-black h-14 px-4.5 flex items-center justify-center text-[20px] font-bold italic rounded-lg shadow-lg'>
                {!isStatisticsLoading ? statistics?.maxWpm || 0 : <Lottie animationData={lottieLoading} loop autoplay className="w-20 h-20" />}
              </div>
              <div className='flex flex-col text-[17px] max-sm:flex-row gap-2'>
                <p>Highest</p>
                <p> WPM</p>
              </div>
            </div>
          </CardLayout>
          <CardLayout className='h-32 max-sm:h-26 ov'>
            <div className='flex h-full items-center pl-4.25 gap-4'>
              <div className='bg-background-black h-14 px-4.5 flex items-center justify-center text-[20px] font-bold italic rounded-lg shadow-lg'>
                {!isStatisticsLoading ? `${statistics?.bestAccuracy}%` || 0 : <Lottie animationData={lottieLoading} loop autoplay className="w-20 h-20" />}
              </div>
              <div className='flex flex-col text-[17px] max-sm:flex-row gap-2'>
                <p>Best</p>
                <p>Accuracy</p>
              </div>
            </div>
          </CardLayout>
          <CardLayout className='h-32 max-sm:h-26 ov'>
            <div className='flex h-full items-center pl-4.25 gap-4'>
              <div className='bg-background-black h-14 px-4.5 flex items-center justify-center text-[20px] font-bold italic rounded-lg shadow-lg'>
                {!isStatisticsLoading ? statistics?.avgKeystrokes || 0 : <Lottie animationData={lottieLoading} loop autoplay className="w-20 h-20" />}
              </div>
              <div className='flex flex-col text-[17px] max-sm:flex-row gap-2'>
                <p>Average</p>
                <p>Keystrokes</p>
              </div>
            </div>
          </CardLayout>
        </div>
        <div className='grid grid-cols-3 max-md:grid-cols-2 max-sm:grid-cols-1 gap-5'>
          {/* <CardLayout className='h-32 max-sm:h-26 ov'>
            <div className='flex h-full items-center pl-4.25 gap-4'>
              <div className='bg-background-black h-14 px-4.5 flex items-center justify-center text-[20px] font-bold italic rounded-lg shadow-lg'>
                {!isStatisticsLoading ? statistics?.totalTests : <Lottie animationData={lottieLoading} loop autoplay className="w-20 h-20" />}
              </div>
              <div className='flex flex-col text-[17px] max-sm:flex-row gap-2'>
                <p>Backspace</p>
                <p>Rate</p>
              </div>
            </div>
          </CardLayout> */}
          <CardLayout className='h-32 max-sm:h-26 ov'>
            <div className='flex h-full items-center pl-4.25 gap-4'>
              <div title={`${statistics?.totalTimePlayed} seconds`} className='bg-background-black h-14 px-4.5 flex items-center justify-center text-[20px] font-bold italic rounded-lg shadow-lg'>
                {!isStatisticsLoading ? formatDuration(statistics?.totalTimePlayed || 0) : <Lottie animationData={lottieLoading} loop autoplay className="w-20 h-20" />}
              </div>
              <div className='flex flex-col text-[17px] max-sm:flex-row gap-2'>
                <p>Time</p>
                <p>Played</p>
              </div>
            </div>
          </CardLayout>
          <CardLayout className='h-32 max-sm:h-26 overflow-hidden'>
            <div className='flex h-full items-center pl-4.25 gap-4'>
              <div className='bg-background-black h-14 px-4.5 flex items-center justify-center text-[20px] font-bold italic rounded-lg shadow-lg'>
                {!isStatisticsLoading ? `${statistics?.consistencyScore || 0}%` : <Lottie animationData={lottieLoading} loop autoplay className="w-20 h-20" />}
              </div>
              <div className='flex flex-col'>
                <p>Consistency</p>
                <p>Score</p>
              </div>
            </div>
          </CardLayout>
        </div>
      </div>
      <div className={`max-lg:w-full
          transition-all duration-500 ease-in-out rounded-lg
          ${isSplit ? 'w-1/2' : 'w-[30%]'}
        `}>
        <CardLayout className='p-4 flex flex-col gap-4'>
          <div className='flex items-center gap-3'>
            <SplitToggleIcon className='cursor-pointer max-md:hidden' onClick={() => setIsSplit(!isSplit)} />
            <h1 className='text-6'>Test History</h1>

          </div>
          <HistoryTable isSplit={isSplit} />
        </CardLayout>
      </div>
    </div>
  )
}

export default MySelf