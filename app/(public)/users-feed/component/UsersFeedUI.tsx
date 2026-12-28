'use client'
import ButtonField from '@/app/components/Utils/ButtonField'
import InputField from '@/app/components/Utils/InputField'
import SelectField from '@/app/components/Utils/SelectField'
import CardLayout from '@/app/Layout/HOC/CardLayout'
import PageLayout from '@/app/Layout/PageLayout'
import { decryptData } from '@/lib/encryption.server'
import { Image, message, Pagination, Tooltip } from 'antd'
import moment from 'moment'
import React, { useEffect, useState } from 'react'
import ResultLoading from '../../test-result/loading'
import { FaUserCircle } from 'react-icons/fa'
import { clearFindFriends, clearFollowUserResponse, followUser, sendFriendRequest, unfollowUser } from '@/slices/friendsSlice'
import { useDispatch, useSelector } from 'react-redux'
import { AppDispatch, RootState } from '@/store/store'
import { showNotification } from '@/slices/notificationSlice'
import axiosInstance from '@/lib/axios'
import { checkLoginStatus, LoginStatus } from '@/lib/function'
import { getStoredUser } from '@/lib/authStorage'
import { loadUsersFeed } from './usersFeedRequest'

const sortByOptions = [
  { label: 'Newest', value: 'newest' },
  { label: 'Oldest', value: 'oldest' },
  { label: 'Most Popular', value: 'most_popular' },
  { label: 'Least Popular', value: 'least_popular' },
]
const wpmOptions = [
  { label: 'All', value: 'all' },
  { label: '0-30', value: '0-30' },
  { label: '30-60', value: '30-60' },
  { label: '60-90', value: '60-90' },
  { label: '90-120', value: '90-120' },
  { label: '120-150', value: '120-150' },
  { label: '150-180', value: '150-180' },
]
const achivementsOptions = [
  { label: 'All', value: 'all' },
  { label: '1-10', value: '1-10' },
  { label: '11-20', value: '11-20' },
  { label: '21-30', value: '21-30' },
  { label: '31-40', value: '31-40' },
  { label: '41-50', value: '41-50' },
  { label: '51-60', value: '51-60' },
  { label: '61-70', value: '61-70' },
  { label: '71-80', value: '71-80' },
]

type PublicUsersResponse = {
  success: boolean;
  data: any[];
  pagination: {
    total: number;
    page: number;
    pages: number;
    limit: number;
  };
};

const formatMetric = (value: unknown) => {
  const number = Number(value)
  if (!Number.isFinite(number)) return '0'

  return new Intl.NumberFormat('en-IN', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(number)
}

const getAvatarUrl = (user: { avatar?: string; providerAvatar?: string }) => {
  const avatar = user.avatar || user.providerAvatar
  if (!avatar) return null
  if (/^https:\/\//i.test(avatar)) return avatar

  const endpoint = process.env.NEXT_PUBLIC_AWS_S3_ENDPOINT
  if (!endpoint) return null
  return `${endpoint.replace(/\/+$/, '')}/${avatar.replace(/^\/+/, '')}`
}

const UserAvatar = ({ src, alt }: { src: string | null; alt: string }) => {
  const [failed, setFailed] = useState(false)

  useEffect(() => setFailed(false), [src])

  if (!src || failed) return <FaUserCircle className='w-full h-full text-disabled' />

  return (
    <Image
      className='rounded-full w-full aspect-square object-cover'
      preview={false}
      src={src}
      alt={alt}
      onError={() => setFailed(true)}
    />
  )
}

const UsersFeedUI = () => {
  const [pagination, setPagination] = useState<PublicUsersResponse["pagination"] | null>(null)
  const [loading, setLoading] = useState(false)
  const [page, setPage] = useState(1)
  const [limit, setLimit] = useState(16)
  const [searchInput, setSearchInput] = useState('')
  const [search, setSearch] = useState('')
  const [wpm, setWpm] = useState('all')
  const [achievements, setAchievements] = useState('all')
  const [sort, setSort] = useState('newest')
  const [users, setUsers] = useState<any[]>([])
  const [isLoggedIn, setIsLoggedIn] = useState<LoginStatus>({
    user: null,
    isLoggedIn: false,
  })
  // const [searchInput, setSearchInput] = useState('')
  const dispatch = useDispatch<AppDispatch>()

  const { followUserLoading, followUserErr, followUserRes, unfollowUserLoading, unfollowUserErr, unfollowUserRes } = useSelector((state: RootState) => state.friends)

  const { frndRequestLoading, frndRequestRes, frndRequestErr } = useSelector((state: RootState) => state.friends)

  useEffect(() => {
    if (frndRequestRes && Object.keys(frndRequestRes).length > 0 && frndRequestRes.success) {
      dispatch(showNotification({
        message: frndRequestRes.message,
        type: "success",
        placement: "bottomRight",
      }))
    }
    if (frndRequestErr && Object.keys(frndRequestErr).length > 0) {
      dispatch(showNotification({
        message: frndRequestErr,
        type: "error",
        placement: "bottomRight",
      }))
      dispatch(clearFindFriends())
    }

  }, [dispatch, frndRequestRes, frndRequestErr])

  useEffect(() => {
    if (followUserRes && Object.keys(followUserRes).length > 0) {
      // dispatch(showNotification({
      //   message: followUserRes.message,
      //   type: 'success',
      //   placement: 'bottomRight',
      // }))
      if (followUserRes.success) {
        message.success(followUserRes.message)
      } else {
        message.error(followUserRes.message)
      }
      dispatch(clearFollowUserResponse())
    }
    if (followUserErr && followUserErr?.length && followUserErr !== null) {
      message.error(followUserErr)
      dispatch(clearFollowUserResponse())

      // rollback
      setUsers(prev =>
        prev.map(u =>
          u._id === followUserRes?.userId
            ? { ...u, follow: false }
            : u
        )
      )
    }
    if (unfollowUserRes && Object.keys(unfollowUserRes).length > 0) {
      message.error(unfollowUserRes.message)
      dispatch(clearFollowUserResponse())
    }
    if (unfollowUserErr && unfollowUserErr?.length && unfollowUserErr !== null) {
      message.error(unfollowUserErr)
      dispatch(clearFollowUserResponse())
    }
  }, [dispatch, followUserRes, followUserErr, unfollowUserRes, unfollowUserErr])

  useEffect(() => {
    const timer = setTimeout(() => {
      setSearch(searchInput)
      setPage(1)
    }, 1500)

    return () => clearTimeout(timer)
  }, [searchInput])


  useEffect(() => {
    const controller = new AbortController()
    setLoading(true)
    const params = new URLSearchParams({
      page: page.toString(),
      limit: limit.toString(),
      search,
      wpm: wpm === 'all' ? '' : wpm,
      achievements: achievements === 'all' ? '' : achievements,
      sort
    })

    void loadUsersFeed(
      async signal => {
        const res = await axiosInstance.get(`/api/user/public-users?${params}`, { signal })
        return decryptData(res.data) as PublicUsersResponse
      },
      controller.signal,
      result => {
        setUsers(result?.data)
        setPagination(result?.pagination)
        setLoading(false)
      },
      () => {
        setUsers([])
        setPagination(null)
        setLoading(false)
      }
    )

    window.scrollTo({ top: 0, behavior: 'smooth' })
    return () => controller.abort()
  }, [achievements, limit, page, search, sort, wpm])

  const handleFollow = async (userId: string) => {
    if (!isLoggedIn.user?._id) {
      message.error('Please login to follow user')
      return
    }
    dispatch(followUser({ userId }));
    // Optimistic UI
    setUsers(prev =>
      prev.map(u =>
        u._id === userId ? { ...u, follow: true } : u
      )
    );
  }

  const handleUnfollow = async (userId: string) => {
    dispatch(unfollowUser({ userId }));

    setUsers(prev =>
      prev.map(u =>
        u._id === userId ? { ...u, follow: false } : u
      )
    );
  }

  useEffect(() => {
    // Browsing the directory is public. Only validate a server session when
    // this browser already has the non-sensitive user marker created at login.
    // This avoids noisy /me and /refresh 401s for anonymous visitors.
    if (!getStoredUser()) {
      setIsLoggedIn({ user: null, isLoggedIn: false })
      return
    }

    const checkLogin = async () => {
      const loginStatus = await checkLoginStatus()
      setIsLoggedIn(loginStatus || { user: null, isLoggedIn: false })
    }
    checkLogin()
  }, [])

  const handleAddFriend = async (userId: string) => {
    if (!isLoggedIn.user?._id) {
      message.error('Please login to add friend')
      return
    }
    dispatch(sendFriendRequest({ friendId: userId }))
  }
  return (
    <PageLayout>
      {loading && <ResultLoading />}
      <div className='flex px-10 xl:px-0 max-sm:px-5 justify-between my-4'>
        <h2 className='text-2xl font-bold'>find friends</h2>
        {/* <CardLayout className='flex items-center gap-3 px-2'>
          <CiGrid2H className={`text-xl cursor-pointer ${viewMode === 'grid' ? 'text-primary' : ''}`} onClick={() => setViewMode('grid')} />
          <CiGrid2V className={`text-xl cursor-pointer ${viewMode === 'list' ? 'text-primary' : ''}`} onClick={() => setViewMode('list')} />

        </CardLayout> */}
      </div>
      <div className='flex max-sm:border max-sm:mx-4 max-sm:p-2 max-sm:rounded-lg border-white/10 max-lg:flex-col gap-4 px-10 xl:px-0 max-sm:px-5 items-center justify-between my-1'>
        <InputField
          small
          className='w-1/4 max-lg:w-full'
          label='Search by username or email'
          value={searchInput}
          onChange={(e: any) => setSearchInput(e.target.value)}
        />
        <div className='flex max-lg:w-full max-lg:justify-center max-sm:flex-wrap items-center w-1/2 justify-end gap-5'>
          <SelectField small onChange={(e) => setSort(e.target.value)} value={sort} className='w-fit' options={sortByOptions} label='Sort by' />
          <SelectField small onChange={(e) => setWpm(e.target.value)} value={wpm} className='w-fit' options={wpmOptions} label='WPM' />
          <SelectField small onChange={(e) => setAchievements(e.target.value)} value={achievements} className='w-[20%] max-sm:w-1/4' options={achivementsOptions} label='Achivements' />
          <ButtonField small label='Reset' onClick={() => {
            setSearch('')
            setSearchInput('')
            setWpm('all')
            setAchievements('all')
            setSort('newest')
            setPage(1)
          }} />
        </div>
      </div>
      <div className='flex px-10 xl:px-0 max-sm:px-5 flex-col my-4 gap-4'>
        <section className='grid gap-4
    grid-cols-1
    md:grid-cols-2
    lg:grid-cols-3
    xl:grid-cols-4'>
          {
            users?.map((user) => {
              const avatarUrl = getAvatarUrl(user)

              return (
                <CardLayout className='flex flex-col justify-between p-3 h-full ' key={user._id}>
                  <div className='flex gap-3'>
                    <div className='w-1/4'>
                      <UserAvatar src={avatarUrl} alt={user.name || user.username} />
                    </div>
                    <div className='w-3/4 flex flex-col gap-1'>
                      <div className='mb-2'>
                        {user.name && <h3>{user.name}</h3>}
                        <h3>{user.username}</h3>
                        <div className='w-fit'>
                          <Tooltip title="Total Tests">
                            <p className='text-sm'>{user.totalTests}</p>
                          </Tooltip>
                        </div>
                      </div>
                      <p className='text-secondary text-xs'>{moment(user.createdAt).format('DD/MM/YYYY')}</p>
                      {/* <p className='text-secondary text-xs break-all'>{user.email}</p> */}
                    </div>
                  </div>
                  <div className=''>
                    <div className='flex border-y border-white/10 my-3 py-3 justify-between'>
                      <div className='flex flex-col items-center flex-1 px-2'>
                        <h2 className='text-sm'>{formatMetric(user.netWpm)}</h2>
                        <p className='text-secondary text-xs'>WPM</p>
                      </div>
                      <div className='flex flex-col border-x border-white/10 items-center flex-1 px-2'>
                        <h2 className='text-sm'>{formatMetric(user.avgAccuracy)}%</h2>
                        <p className='text-secondary text-xs'>Accuracy</p>
                      </div>
                      {/* <div className='flex flex-col border-r border-white/10 items-center flex-1 px-2'>
                    <h2 className='text-sm'>{user.totalTests}</h2>
                    <p className='text-secondary text-xs'>Tests</p>
                  </div> */}
                      <div className='flex flex-col items-center flex-1 px-2'>
                        <h2 className='text-sm'>{user.achievements}</h2>
                        <p className='text-secondary text-center text-xs'>Achievements</p>
                      </div>
                    </div>
                    {
                      isLoggedIn.user?._id !== user._id ? <div className='flex justify-between gap-3'>
                        {/* <ButtonField small outlined className='w-[32%] border-success text-success' label='View' /> */}
                        {
                          user.follow ? (
                            <ButtonField loading={unfollowUserLoading} disabled={unfollowUserLoading} onClick={() => handleUnfollow(user._id)} className='!text-error !border-error w-1/2' small outlined label='Unfollow' />
                          ) : (
                            <ButtonField loading={followUserLoading} disabled={followUserLoading} onClick={() => handleFollow(user._id)} small outlined className='w-1/2 border-warning text-warning' label='Follow' />
                          )
                        }
                        {
                          user.isFriend ? (
                            <ButtonField small outlined disabled className='w-1/2' label='Friends' />
                          ) : (
                            <ButtonField loading={frndRequestLoading} disabled={frndRequestLoading} onClick={() => handleAddFriend(user._id)} small outlined className='w-1/2' label='Add Friend' />
                          )
                        }
                      </div> : <div className='text-primary text-xs mx-auto text-center'>This is you</div>
                    }

                  </div>
                </CardLayout>
              )
            })
          }
        </section>
        <div className='my-4'>
          <Pagination className="flex max-sm:justify-center justify-end"
            current={page}
            pageSize={limit}
            total={pagination?.total || 0}
            showSizeChanger
            pageSizeOptions={['6', '12', '24', '48']}
            onChange={(newPage, newLimit) => {
              setPage(newPage);
              setLimit(newLimit);
            }} />
        </div>
        {/* <section className='w-1/4 flex flex-col gap-4'>
          <CardLayout className='p-2'>
            <h2 className='text-2xl font-bold'>Suggested Users</h2>
          </CardLayout>
          <CardLayout className='p-2'>
            <h2 className='text-2xl font-bold'>Similar Skill User</h2>
          </CardLayout>
        </section> */}
      </div>
    </PageLayout>
  )
}

export default UsersFeedUI
