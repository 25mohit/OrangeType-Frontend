'use client'

import { AddFriend, SearchIcon } from '@/app/icons'
import { useEffect, useRef, useState } from 'react'
import FriendsTable from './FriendsTable'
import { useDispatch } from 'react-redux'
import { AppDispatch } from '@/store/store'
import { debounce } from 'lodash'
import { getFriendsList } from '@/slices/friendsSlice'

const Friends = () => {
  const existingRef = useRef<HTMLDivElement | null>(null)
  const addFriendRef = useRef<HTMLDivElement | null>(null)

  const dispatch = useDispatch<AppDispatch>()

  const [existingSearch, setExistingSearch] = useState('')
  const [addFriendSearch, setAddFriendSearch] = useState('')

  const isExistingActive = existingSearch.length > 0
  const isAddFriendActive = addFriendSearch.length > 0

  /* 🔹 Debounced search */
  const debouncedSearch = debounce((value: string) => {
    dispatch(
      getFriendsList({
        page: 1,
        limit: 10,
        search: value, // 👈 SAME ACTION
      })
    )
  }, 400)

  /* 🔹 Trigger search */
  useEffect(() => {
    debouncedSearch(existingSearch)
    return () => debouncedSearch.cancel()
  }, [existingSearch])

  /* 🔹 Outside click handler */
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node

      if (
        isExistingActive &&
        existingRef.current &&
        !existingRef.current.contains(target)
      ) {
        setExistingSearch('')
      }

      if (
        isAddFriendActive &&
        addFriendRef.current &&
        !addFriendRef.current.contains(target)
      ) {
        setAddFriendSearch('')
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [isExistingActive, isAddFriendActive])

  return (
    <div className='flex flex-col items-center gap-4'>

      <div className='flex items-center gap-5'>
        <div ref={existingRef} className={`${isExistingActive ? 'p-4 bg-surface rounded-lg' : ''}`}>
          <div
            className={`
          relative
          transition-all duration-300 ease-in-out
          ${isExistingActive ? 'w-[320px]' : 'w-[200px]'}
        `}
          >
            <div
              className={`
            flex items-center gap-2
            px-3 py-2
            rounded-lg
            transition-all duration-300
            ${isExistingActive ? 'bg-[#2B2F2D99] shadow-xl' : 'bg-[#8A441529] shadow'}
          `}
            >
              {/* Icon */}
              <SearchIcon
                className={`
              transition-colors duration-300
              ${isExistingActive ? 'text-white' : 'text-primary'}
            `}
                style={{ fill: isExistingActive ? 'white' : '#B65D1D' }}
              />

              {/* Input */}
              <input
                type="text"
                value={existingSearch}
                onChange={(e) => setExistingSearch(e.target.value)}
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
        <div ref={addFriendRef} className={`${isAddFriendActive ? 'p-4 bg-surface rounded-lg' : ''}`}>
          <div
            className={`
          relative
          transition-all duration-300 ease-in-out
          ${isAddFriendActive ? 'w-[320px]' : 'w-[200px]'}
        `}
          >
            <div
              className={`
            flex items-center gap-2
            px-3 py-2
            rounded-lg
            transition-all duration-300
            ${isAddFriendActive ? 'bg-[#2B2F2D99] shadow-xl' : 'bg-gray-800 shadow'}
          `}
            >
              {/* Icon */}
              <SearchIcon
                className={`
              transition-colors duration-300
              ${isAddFriendActive ? 'text-white' : 'text-primary'}
            `}
                style={{ fill: 'white' }}
              />

              {/* Input */}
              <input
                type="text"
                value={addFriendSearch}
                onChange={(e) => setAddFriendSearch(e.target.value)}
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
            isAddFriendActive && (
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
      <div className={`w-full transition-[filter] duration-500 ease-in-out ${isAddFriendActive ? 'blur-[2px]' : 'blur-0'}`}>
        <FriendsTable />
      </div>
    </div>
  )
}

export default Friends