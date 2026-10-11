import { EditPencilIcon, FacebookIcon, InstagramIcon, ShareIcon, XIcon } from '@/app/icons'
import CardLayout from '@/app/Layout/HOC/CardLayout'
import { Avatar, Dropdown, MenuProps, message, Modal, Pagination, Skeleton, Spin, Tooltip, Image as ANTDImage } from 'antd'
import Link from 'next/link'
import React, { useEffect, useRef, useState } from 'react'
import { GiAmericanFootballPlayer } from 'react-icons/gi'
import ProfileFriendsTable from '../../component/ProfileFriendsTable'
import AchivementsSection from '../../component/Achivements/AchivementsSection'
import { useParams } from 'next/navigation'
import { useDispatch, useSelector } from 'react-redux'
import { AppDispatch, RootState } from '@/store/store'
import moment from 'moment'
import { decryptData, encryptData } from '@/lib/encryption.server'
import { getUserProfile } from '@/slices/userSlice'
import axiosInstance from '@/lib/axios'
import { FaUserCircle } from 'react-icons/fa'

type ConnectionKind = 'followers' | 'following'

type ProfileConnection = {
    id: string
    publicId: string
    username: string
    avatar: string | null
}

type ConnectionsResponse = {
    success: boolean
    type: ConnectionKind
    data: ProfileConnection[]
    pagination: {
        page: number
        limit: number
        totalRecords: number
        totalPages: number
    }
}

const resolveAvatarUrl = (avatar: string | null) => {
    if (!avatar) return undefined
    if (/^https:\/\//i.test(avatar)) return avatar

    const endpoint = process.env.NEXT_PUBLIC_AWS_S3_ENDPOINT
    if (!endpoint) return undefined
    return `${endpoint.replace(/\/+$/, '')}/${avatar.replace(/^\/+/, '')}`
}

const IndividualUserUI = ({ setProfileUpdateView, setProfieImg, profieImg }: { setProfileUpdateView: (value: boolean) => void, setProfieImg: (value: string) => void, profieImg: string }) => {
    const [value, setValue] = useState('')
    const [connectionView, setConnectionView] = useState<{ open: boolean; type: ConnectionKind; page: number }>({
        open: false,
        type: 'followers',
        page: 1,
    })
    const [connections, setConnections] = useState<ProfileConnection[]>([])
    const [connectionsLoading, setConnectionsLoading] = useState(false)
    const [connectionsError, setConnectionsError] = useState('')
    const [connectionsPagination, setConnectionsPagination] = useState({
        page: 1,
        limit: 12,
        totalRecords: 0,
        totalPages: 0,
    })

    const params = useParams();
    const publicId = params.publicId as string;
    const isActive = value.length > 0
    const containerRef = useRef<HTMLDivElement | null>(null)

    const dispatch = useDispatch<AppDispatch>();

    // const isLoading = true
    const { isLoading, userProfile } = useSelector((state: RootState) => state.user);

    const profileUrl = `${process.env.NEXT_PUBLIC_SITE_URL}/user/profile/${publicId}`
    const shareText = `Check out my typing profile on OrangeType 🚀`

    const handleCopyLink = async () => {
        await navigator.clipboard.writeText(profileUrl)
    }

    const socialLinks = {
        twitter: `https://twitter.com/intent/tweet?url=${encodeURIComponent(profileUrl)}&text=${encodeURIComponent(shareText)}`,
        facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(profileUrl)}`,
        whatsapp: `https://api.whatsapp.com/send?text=${encodeURIComponent(shareText + ' ' + profileUrl)}`,
        linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(profileUrl)}`,

    }
    const shareItems: MenuProps['items'] = [
        {
            key: 'twitter',
            // icon: <XIcon />,
            label: (
                <a href={socialLinks.twitter} target="_blank" rel="noopener noreferrer">
                    Share on X
                </a>
            ),
        },
        {
            key: 'facebook',
            // icon: <FacebookIcon />,
            label: (
                <a href={socialLinks.facebook} target="_blank" rel="noopener noreferrer">
                    Share on Facebook
                </a>
            ),
        },
        {
            key: 'whatsapp',
            label: (
                <a href={socialLinks.whatsapp} target="_blank" rel="noopener noreferrer">
                    Share on WhatsApp
                </a>
            ),
        },
        {
            key: 'linkedin',
            label: (
                <a href={socialLinks.linkedin} target="_blank" rel="noopener noreferrer">
                    Share on LinkedIn
                </a>
            ),
            // icon: <LinkedinIcon />,
        },
        {
            key: 'copy',
            label: 'Copy Profile Link',
            // icon: <CopyOutlined />,
            onClick: async () => {
                await handleCopyLink()
                message.success('Profile link copied!')
            },
        },
    ]

    useEffect(() => {
        dispatch(getUserProfile(publicId))
    }, [dispatch, publicId])

    useEffect(() => {
        if (!connectionView.open || !publicId) return

        let cancelled = false
        setConnectionsLoading(true)
        setConnectionsError('')

        const loadConnections = async () => {
            try {
                const response = await axiosInstance.get(`/api/profile/${encodeURIComponent(publicId)}/connections`, {
                    params: { type: connectionView.type, page: connectionView.page, limit: 12 },
                })
                const result = await decryptData<ConnectionsResponse>(response.data)
                if (cancelled) return
                if (!result?.success || !result.pagination) {
                    throw new Error('Invalid connections response')
                }

                setConnections(result.data || [])
                setConnectionsPagination(result.pagination)
            } catch {
                if (cancelled) return
                setConnections([])
                setConnectionsError(`Unable to load ${connectionView.type}`)
            } finally {
                if (!cancelled) setConnectionsLoading(false)
            }
        }

        void loadConnections()
        return () => {
            cancelled = true
        }
    }, [connectionView.open, connectionView.page, connectionView.type, publicId])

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

    useEffect(() => {
        if (userProfile && Object.keys(userProfile).length > 0) {
            sessionStorage.setItem('v', JSON.stringify(encryptData(userProfile.socialLinks)));
            sessionStorage.setItem('m', JSON.stringify(encryptData(userProfile.mobile)));
            setProfieImg(userProfile?.avatar)
            if (publicId) {
                sessionStorage.setItem('u', JSON.stringify(encryptData({ publicId, username: userProfile?.username })));
            }
        }
    }, [publicId, setProfieImg, userProfile])

    return (
        <div className='flex flex-col gap-[20]'>
            <Modal
                open={connectionView.open}
                onCancel={() => setConnectionView((current) => ({ ...current, open: false }))}
                footer={null}
                centered
                title={`${connectionView.type === 'followers' ? 'Followers' : 'Following'} (${connectionsPagination.totalRecords})`}
            >
                <div className='min-h-64 flex flex-col'>
                    {connectionsLoading ? (
                        <div className='flex flex-1 items-center justify-center py-16'>
                            <Spin />
                        </div>
                    ) : connectionsError ? (
                        <p className='flex flex-1 items-center justify-center text-sm text-red-500'>{connectionsError}</p>
                    ) : connections.length === 0 ? (
                        <p className='flex flex-1 items-center justify-center text-sm text-gray-500'>
                            No {connectionView.type} yet
                        </p>
                    ) : (
                        <div className='divide-y divide-[#3A3F3C]'>
                            {connections.map((connection) => (
                                <Link
                                    key={connection.id}
                                    href={`/user/profile/${connection.publicId}`}
                                    onClick={() => setConnectionView((current) => ({ ...current, open: false }))}
                                    className='flex items-center gap-3 px-2 py-3 text-inherit transition-colors hover:bg-[#1c1f1d]'
                                >
                                    <Avatar
                                        size={42}
                                        src={resolveAvatarUrl(connection.avatar)}
                                        icon={<FaUserCircle />}
                                    />
                                    <span className='font-medium'>{connection.username}</span>
                                </Link>
                            ))}
                        </div>
                    )}

                    {connectionsPagination.totalPages > 1 && !connectionsLoading && (
                        <Pagination
                            className='mt-5 self-center'
                            current={connectionsPagination.page}
                            pageSize={connectionsPagination.limit}
                            total={connectionsPagination.totalRecords}
                            showSizeChanger={false}
                            onChange={(page) => setConnectionView((current) => ({ ...current, page }))}
                        />
                    )}
                </div>
            </Modal>
            <section className='flex max-md:flex-col w-full gap-[20]'>
                <CardLayout className='px-10.5 max-md:px-5 max-md:w-full relative py-7.75 flex flex-col justify-between items-center gap-5 pb-6 w-1/2'>
                    {/* Logo */}
                    <div className='flex max-h-full flex-col items-center gap-5'>
                        <div className="relative w-30.5 h-30.5 cursor-pointer group">

                            {/* ANIMATED GRADIENT RING */}
                            <div
                                className=" absolute inset-0 rounded-full blur-lg"
                                style={{
                                    background:
                                        'conic-gradient(from 0deg, #22c55e,#4292c6, #fb923c, #ffffff, #22c55e)',
                                    animation: 'spinGradient 4s linear infinite',
                                }}
                            />

                            {/* INNER CONTAINER */}
                            <div className="relative z-10 w-full h-full rounded-full ">
                                {!isLoading && (profieImg !== null && profieImg !== undefined) ? <ANTDImage
                                    src={`${process.env.NEXT_PUBLIC_AWS_S3_ENDPOINT}${profieImg}`}
                                    alt="User Profile Logo"
                                    className="object-cover rounded-full"
                                    height="100%"

                                /> : <div title='Update Profile Avatar' className='h-full flex items-center justify-center'>
                                    <GiAmericanFootballPlayer className='text-7xl opacity-75' />
                                </div>}
                            </div>

                            {/* EDIT ICON */}
                            <Tooltip title="Edit Avatar" placement='right'>

                                <EditPencilIcon onClick={() => setProfileUpdateView(true)}
                                    style={{ fill: '#ffffff' }}
                                    className="h-6.5 w-3.5 px-0.75 transition-transform duration-200 ease-in-out hover:scale-130 rounded-lg rotate-45 absolute bottom-0.5 right-4 bg-primary z-20" />
                            </Tooltip>
                        </div>
                        <Dropdown menu={{ items: shareItems }} placement="bottomRight">
                            <ShareIcon
                                className="absolute right-4 top-4 cursor-pointer hover:scale-110 transition"
                                style={{ fill: '#ffffff' }}
                            />
                        </Dropdown>
                        <div className='flex flex-col gap-1 items-center'>
                            {
                                userProfile?.username &&
                                <div className='flex items-center gap-2'>
                                    <h3 title={userProfile?.email} className='text-lg leading-none font-bold'>{userProfile?.username}</h3>
                                    <span className='text-tertiary text-[10px]'>Since {moment(userProfile?.since).format('MMM YYYY')}</span>
                                </div>

                            }
                            <span className='text-tertiary text-[12px]'>{userProfile?.email}</span>
                        </div>
                    </div>
                    <div className='flex max-h-full flex-col gap-8'>
                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4.5 w-full">

                            <Link href={`${userProfile?.counts.friends > 0 ? '/user/friends' : ''}`} className='flex rounded-lg px-3.25 py-3 bg-background-black flex-col justify-center items-center'>
                                {
                                    !isLoading ?
                                        <p className='text-[16.5px] font-bold'>{userProfile?.counts.friends}</p>
                                        : <span className='p-2 '>
                                            <Skeleton.Avatar active
                                                size="default"
                                                style={{ width: 'fit', height: 'fit' }}
                                                className='' />
                                        </span>
                                }
                                <span className='text-[14.7px] max-lg:text-sm text-tertiary'>Friends</span>
                            </Link>
                            <button
                                type='button'
                                disabled={isLoading}
                                onClick={() => setConnectionView({ open: true, type: 'followers', page: 1 })}
                                className='flex rounded-lg px-3.25 py-3 bg-background-black flex-col justify-center items-center transition-colors hover:bg-[#2a2f2c] disabled:cursor-wait'
                            >
                                {
                                    !isLoading ?
                                        <p className='text-[16.5px] font-bold'>{userProfile?.counts.followers}</p>
                                        : <span className='p-2 '>
                                            <Skeleton.Avatar active
                                                size="default"
                                                style={{ width: 'fit', height: 'fit' }}
                                                className='' />
                                        </span>
                                }
                                <span className='text-[14.7px] max-lg:text-sm text-tertiary'>Followers</span>
                            </button>
                            <button
                                type='button'
                                disabled={isLoading}
                                onClick={() => setConnectionView({ open: true, type: 'following', page: 1 })}
                                className='flex rounded-lg px-3.25 py-3 bg-background-black flex-col justify-center items-center transition-colors hover:bg-[#2a2f2c] disabled:cursor-wait'
                            >
                                {
                                    !isLoading ?
                                        <p className='text-[16.5px] font-bold'>{userProfile?.counts.following}</p>
                                        : <span className='p-2 '>
                                            <Skeleton.Avatar active
                                                size="default"
                                                style={{ width: 'fit', height: 'fit' }}
                                                className='' />
                                        </span>
                                }
                                <span className='text-[14.7px] max-lg:text-sm text-tertiary'>Following</span>
                            </button>
                            <Link href={`${userProfile?.counts.tests > 0 ? '/user/statistics/view-all' : ''}`} className='flex rounded-lg px-3.25 py-3 bg-background-black flex-col justify-center items-center'>
                                {
                                    !isLoading ?
                                        <p className='text-[16.5px] font-bold'>{userProfile?.counts.tests}</p>
                                        : <span className='p-2 '>
                                            <Skeleton.Avatar active
                                                size="default"
                                                style={{ width: 'fit', height: 'fit' }}
                                                className='' />
                                        </span>
                                }
                                <span className='text-[14.7px] max-lg:text-sm text-tertiary'>Tests</span>
                            </Link>
                        </div>
                        {
                            userProfile && Object.keys(userProfile?.socialLinks).length > 0 ?
                                <div className='flex justify-center items-center gap-8'>
                                    <>
                                        {userProfile?.socialLinks?.twitter && <Link target="_blank" rel="noopener noreferrer" className='bg-background-black hover:bg-primary w-10.75 h-10.75 flex items-center justify-center rounded-lg cursor-pointer' href={userProfile?.socialLinks?.twitter || ""}><XIcon /></Link>}
                                        {userProfile?.socialLinks?.facebook && <Link target="_blank" rel="noopener noreferrer" className='bg-background-black hover:bg-primary w-10.75 h-10.75 flex items-center justify-center rounded-lg cursor-pointer' href={userProfile?.socialLinks?.facebook || ""}><FacebookIcon /></Link>}
                                        {userProfile?.socialLinks?.instagram && <Link target="_blank" rel="noopener noreferrer" className='bg-background-black hover:bg-primary w-10.75 h-10.75 flex items-center justify-center rounded-lg cursor-pointer' href={userProfile?.socialLinks?.instagram || ""}><InstagramIcon /></Link>}
                                    </>
                                </div>
                                :
                                isLoading ? <div className='flex justify-center items-center gap-8 '>
                                    <span className='bg-background-black w-10.75 h-10.75 rounded-lg'></span>
                                </div> : <></>
                        }
                    </div>
                </CardLayout>
                <CardLayout className='py-2.5 max-md:w-full flex flex-col pb-6 w-1/2'>
                    <div className='flex px-6 pb-2.5 items-center justify-between border-b border-gray-500'>
                        <h2 className='text-[18px] text-disabled'>Friends</h2>
                    </div>
                    <ProfileFriendsTable isFriends={userProfile?.counts.friends} />
                </CardLayout>
            </section>
            <section>
                <CardLayout className=' flex flex-col pb-6 w-full'>
                    <AchivementsSection />
                </CardLayout>
            </section>
        </div>
    )
}

export default IndividualUserUI
