'use client'

import { AddFriend, SearchIcon } from '@/app/icons'
import { useEffect, useRef, useState } from 'react'
import FriendsTable from './FriendsTable'
import { useDispatch, useSelector } from 'react-redux'
import { AppDispatch, RootState } from '@/store/store'
import { debounce } from 'lodash'
import { clearFindFriends, getExistingFriends, searchNewFriends, sendFriendRequest } from '@/slices/friendsSlice'
import { showNotification } from '@/slices/notificationSlice'
import Image from 'next/image'
import moment from 'moment'
import { FaUserCircle } from 'react-icons/fa'
import { PADDING_TOP } from '../statistics/student-leaderboard/page'

const Friends = () => {
  const existingRef = useRef<HTMLDivElement | null>(null)
  const addFriendRef = useRef<HTMLDivElement | null>(null)

  const dispatch = useDispatch<AppDispatch>()

  const [existingSearch, setExistingSearch] = useState('')
  const [addFriendSearch, setAddFriendSearch] = useState('')
  const [loadingFriendId, setLoadingFriendId] = useState<string | null>(null)

  const isExistingActive = existingSearch.length > 0
  const isAddFriendActive = addFriendSearch.length > 0
  const { findFriends, isSearchFriendsLoading, isFriendsLoading, frndRequestLoading, frndRequestRes, frndRequestErr } = useSelector(
    (state: RootState) => state.friends
  );

  /* 🔹 Debounced search */
  // const debouncedSearch = debounce((value: string) => {
  //   dispatch(
  //     getExistingFriends({
  //       page: 1,
  //       limit: 10,
  //       search: value, // 👈 SAME ACTION
  //     })
  //   )
  // }, 400)

  /* 🔹 Debounced NEW FRIEND search */
  const debouncedNewFriendSearch = debounce((value: string) => {
    dispatch(searchNewFriends({ search: value }))
  }, 400)

  useEffect(() => {
    if (frndRequestErr && Object.keys(frndRequestErr).length > 0) {
      dispatch(showNotification({
        message: frndRequestErr,
        type: "error",
        placement: "bottomRight",
      }))
      dispatch(clearFindFriends())
    }

    if (frndRequestRes && Object.keys(frndRequestRes).length > 0 && frndRequestRes.success) {
      dispatch(showNotification({
        message: frndRequestRes.message,
        type: "success",
        placement: "bottomRight",
      }))
      setAddFriendSearch('')
    }

  }, [frndRequestRes, frndRequestErr])


  /* 🔹 Trigger search */
  // useEffect(() => {
  //   console.log('existingSearch', existingSearch);
  //   debouncedSearch(existingSearch)
  //   return () => debouncedSearch.cancel()
  // }, [existingSearch])

  useEffect(() => {
    if (addFriendSearch.trim()) {
      debouncedNewFriendSearch(addFriendSearch)
    } else {
      dispatch(clearFindFriends()) // ✅ clear old data
    }

    return () => debouncedNewFriendSearch.cancel()
  }, [addFriendSearch])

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

  const handleSendRequest = async (friendId: string) => {
    if (frndRequestLoading) return

    setLoadingFriendId(friendId)
    await dispatch(sendFriendRequest({ friendId }))
    setLoadingFriendId(null)
  }

  return (
    <div className={`flex min-h-[calc(100vh-14rem)] flex-col items-center gap-4 ${PADDING_TOP}`}>


      <div className='flex items-center gap-5'>
        {/* <div ref={existingRef} className={`${isExistingActive ? 'p-4 bg-surface rounded-lg' : ''}`}>
          <div
            className={`
          relative
          transition-all duration-300 ease-in-out
          ${isExistingActive ? 'w-[320px]' : 'w-62.5'}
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
              <SearchIcon
                className={`
              transition-colors duration-300
              ${isExistingActive ? 'text-white' : 'text-primary'}
            `}
                style={{ fill: isExistingActive ? 'white' : '#B65D1D' }}
              />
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
        <span className='text-disabled'>|</span> */}
        <div ref={addFriendRef} className={`${isAddFriendActive ? 'p-4 bg-surface rounded-lg' : ''}`}>
          <div
            className={`
          relative
          transition-all duration-300 ease-in-out
          ${isAddFriendActive ? 'w-[320px]' : 'w-62.5'}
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
                placeholder="Search new friend"
                className={`
              w-full
              bg-transparent
              outline-none
              text-sm
              text-white
              placeholder:text-gray-300
            `}
              />
              {isSearchFriendsLoading && <span className="h-4 w-4 absolute right-3 rounded-full border-2 border-gray-700 border-t-primary animate-spin" />}

            </div>
          </div>
          {
            findFriends?.length > 0 && (
              <section className='flex z-10 flex-col gap-4 pt-3 absolute bg-surface w-[320px] p-4 rounded-xl shadow-2xl'>
                {
                  findFriends?.map((friend: any) => (
                    <div
                      key={friend.id}
                      className='flex items-center justify-between text-sm'
                    >
                      <div className='flex items-center gap-2'>
                        {
                          friend.avatar ?
                            <Image className='rounded-full' src={`https://orangetype-avatar.s3.ap-south-1.amazonaws.com/avatars/${friend.avatar}`} width={30} height={30} alt={friend.username} /> :
                            <FaUserCircle className='w-7 h-7 text-secondary' />
                        }
                        <div className='flex flex-col'>
                          <span>{friend.username}</span>
                          <p className='text-[10px] text-disabled select-none'>since {moment(friend.createdAt).format('MMM YYYY')}</p>
                        </div>
                      </div>

                      <div className='flex items-center gap-4'>
                        {friend.status === 'pending' ? (
                          <span className='text-[10px] px-2 py-[2px] border text-disabled cursor-not-allowed border-gray-500 rounded-lg'>
                            Sent
                          </span>
                        ) : loadingFriendId === friend.id && frndRequestLoading ? (
                          <span className="h-4.5 w-4.5 rounded-full border-2 border-gray-600 border-t-white animate-spin" />
                        ) : (
                          <AddFriend
                            onClick={() => handleSendRequest(friend.id)}
                            className='cursor-pointer'
                            style={{ fill: '#ffffff' }}
                          />
                        )}
                      </div>
                    </div>
                  ))
                }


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