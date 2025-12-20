'use client'

import { AddFriend, SearchIcon } from '@/app/icons'
import { useEffect, useRef, useState } from 'react'
import FriendsTable from './FriendsTable'

const Friends = () => {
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
    <div className='flex flex-col items-center gap-4'>

      <div className='flex items-center gap-5'>
        <div ref={containerRef} className={`${isActive ? 'p-4 bg-surface rounded-lg' : ''}`}>
          <div
            className={`
          relative
          transition-all duration-300 ease-in-out
          ${isActive ? 'w-[320px]' : 'w-[200px]'}
        `}
          >
            <div
              className={`
            flex items-center gap-2
            px-3 py-2
            rounded-lg
            transition-all duration-300
            ${isActive ? 'bg-[#2B2F2D99] shadow-xl' : 'bg-[#8A441529] shadow'}
          `}
            >
              {/* Icon */}
              <SearchIcon
                className={`
              transition-colors duration-300
              ${isActive ? 'text-white' : 'text-primary'}
            `}
                style={{ fill: isActive ? 'white' : '#B65D1D' }}
              />

              {/* Input */}
              <input
                type="text"
                value={value}
                onChange={(e) => setValue(e.target.value)}
                placeholder="Search existing friends"
                className={`
              w-full
              bg-transparent
              outline-none
              text-sm
              text-white
              placeholder:text-primary
            `}
              />
            </div>
          </div>

        </div>
        <span className='text-disabled'>|</span>
        <div ref={containerRef} className={`${isActive ? 'p-4 bg-surface rounded-lg' : ''}`}>
          <div
            className={`
          relative
          transition-all duration-300 ease-in-out
          ${isActive ? 'w-[320px]' : 'w-[200px]'}
        `}
          >
            <div
              className={`
            flex items-center gap-2
            px-3 py-2
            rounded-lg
            transition-all duration-300
            ${isActive ? 'bg-[#2B2F2D99] shadow-xl' : 'bg-gray-800 shadow'}
          `}
            >
              {/* Icon */}
              <SearchIcon
                className={`
              transition-colors duration-300
              ${isActive ? 'text-white' : 'text-primary'}
            `}
                style={{ fill: 'white' }}
              />

              {/* Input */}
              <input
                type="text"
                value={value}
                onChange={(e) => setValue(e.target.value)}
                placeholder="Add new friend"
                className={`
              w-full
              bg-transparent
              outline-none
              text-sm
              text-white
              placeholder:text-gray-300
            `}
              />
            </div>
          </div>
          {
            isActive && (
              <section className='flex z-10 flex-col gap-4 pt-3 absolute bg-surface w-[320px] p-4 rounded-xl shadow-2xl'>
                <div className='flex items-center justify-between text-sm'>
                  <span>mohit123</span>
                  <div className='flex items-center gap-4'>
                    <span className='border border-[#C4C2BD] rounded-lg text-[12px] px-2 py-1 cursor-pointer'>Follow</span>
                    <AddFriend className='cursor-pointer' style={{ fill: '#ffffff' }} />
                  </div>
                </div>
                <div className='flex items-center justify-between text-sm'>
                  <span>mohit123</span>
                  <div className='flex items-center gap-4'>
                    <span className='border border-disabled text-disabled rounded-lg text-[12px] px-2 py-1 cursor-pointer'>Following</span>
                    <AddFriend className='cursor-pointer' style={{ fill: '#ffffff' }} />
                  </div>
                </div>
              </section>
            )
          }

        </div>
      </div>
      <div className={`w-full transition-[filter] duration-500 ease-in-out ${isActive ? 'blur-[2px]' : 'blur-0'}`}>
        <FriendsTable />
      </div>
    </div>
  )
}

export default Friends