'use client'

import { acceptFriendRequest, clearFriendResponse, rejectFriendRequest } from '@/slices/friendsSlice'
import { getNotification, markAsRead } from '@/slices/notificationAuth'
import { showNotification } from '@/slices/notificationSlice'
import { AppDispatch, RootState } from '@/store/store'
import { Tooltip } from 'antd'
import { AnimatePresence, motion } from 'framer-motion'
import moment from 'moment'
import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import lottieLoading from "@/app/assets/lotties/small-loading.json";
import Lottie from 'lottie-react'
import { useMinBreakpoint } from '@/app/hooks/useScreenSize'
import Link from 'next/link'
import { redirect } from 'next/navigation'
import { LiaHandPeace } from 'react-icons/lia'
import { FaArrowLeftLong, FaArrowRightLong } from 'react-icons/fa6'
interface NotificationPanelProps {
    open: boolean
    onClose: () => void
    notification: any
    profileUrl: string
}

const panelVariants = {
    hidden: { x: '100%' },
    visible: { x: 0 },
    exit: { x: '100%' },
}

const overlayVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
    exit: { opacity: 0 },
}


export default function NotificationPanel({
    open,
    onClose,
    notification,
    profileUrl
}: NotificationPanelProps) {
    const dispatch = useDispatch<AppDispatch>();

    const { accpetReqstRes, accpetReqstLoading, accpetReqstErr, rejectReqstRes, rejectReqstLoading, rejectReqstErr } = useSelector((state: RootState) => state.friends);
    const { isLoggedInUser } = useSelector((state: RootState) => state.auth)

    useEffect(() => {
        if (accpetReqstErr && accpetReqstErr?.length && accpetReqstErr !== null) {
            dispatch(showNotification({
                message: accpetReqstErr || 'Error',
                type: "error",
                placement: "bottomRight",
            }))
            onClose()
            dispatch(clearFriendResponse())
        }
        if (accpetReqstRes && Object.keys(accpetReqstRes).length > 0) {
            dispatch(showNotification({
                message: accpetReqstRes.message,
                type: "success",
                placement: "bottomRight",
            }))
            onClose()
            dispatch(clearFriendResponse())
        }
        if (rejectReqstErr && rejectReqstErr?.length && rejectReqstErr !== null) {
            dispatch(showNotification({
                message: rejectReqstErr || 'Error',
                type: "error",
                placement: "bottomRight",
            }))
            onClose()
            dispatch(clearFriendResponse())
        }
        if (rejectReqstRes && Object.keys(rejectReqstRes).length > 0) {
            dispatch(showNotification({
                message: rejectReqstRes.message,
                type: "success",
                placement: "bottomRight",
            }))
            onClose()
            dispatch(clearFriendResponse())
        }

    }, [accpetReqstErr, accpetReqstRes, rejectReqstRes, rejectReqstErr])
    const hasUnreadNotification = notification?.some(
        (n: any) => n.isRead === false
    );
    useEffect(() => {
        if (open) {
            document.body.style.overflowX = 'hidden';
        }
    }, [open]);

    const isMedium = useMinBreakpoint('sm')

    return (
        <AnimatePresence onExitComplete={() => {
            // 🔥 Remove overflow ONLY after exit animation ends
            document.body.style.overflowX = '';
        }}>
            {open && (
                <>
                    {/* Overlay */}
                    <motion.div
                        className={`fixed h-screen inset-0 z-40 bg-black/60`}
                        variants={overlayVariants}
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                        onClick={onClose}
                    />

                    {/* Panel */}
                    <motion.aside
                        className="fixed right-0 top-0 max-sm:top-14 rounded-tl-2xl rounded-bl-2xl !z-1000 max-sm:h-[calc(100vh-64px)] h-screen w-[390px] max-sm:w-[90vw] bg-surface text-white flex flex-col shadow-2xl"
                        variants={panelVariants}
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                        transition={{ type: 'tween', duration: 0.25 }}
                    >
                        {/* Header */}
                        <div className="h-14 px-4 flex items-center justify-between border-b border-white/10">
                            {isLoggedInUser?.username && !isMedium ? <div onClick={() => { onClose(); redirect(profileUrl) }} className="text-sm font-semibold flex flex-col text-orange-400">
                                {isLoggedInUser?.username}
                                <span className="text-xs text-gray-500">{isLoggedInUser?.email}</span>
                            </div> : <span className="text-sm font-semibold text-orange-400">
                                🔔 Notifications
                            </span>}

                            {/* Close button (NO ICON LIB) */}
                            <button
                                onClick={onClose}
                                className="text-white/60 max-sm:hidden hover:text-white text-lg leading-none"
                            >
                                ×
                            </button>
                        </div>

                        {/* Content */}
                        <div className="flex-1 overflow-y-auto px-4 py-4 space-y-6 text-sm">

                            <span className="hidden max-sm:block items-center py-0">
                                <Link className="text-sm flex items-center gap-2" href="/users-feed"><FaArrowRightLong /> Feed</Link>
                            </span>
                            {/* Friend Requests */}
                            <section>
                                <p className="text-white/60 mb-3">Friend requests</p>

                                {
                                    notification?.length ? notification?.map((notify: any, ind: number) => <FriendRequest accpetReqstLoading={accpetReqstLoading} rejectReqstLoading={rejectReqstLoading} key={ind} content={notify} />) :
                                        <p className="text-xs text-white/30">No Friend request</p>
                                }
                                {notification?.length && hasUnreadNotification ? <p className="text-xs text-disabled">click on any notification to mark as read</p> : ''}
                            </section>

                            <Divider />

                            {/* Notifications */}
                            {/* <section>
                                <p className="text-white/60 mb-2">Notifications</p>
                                <p className="text-xs text-white/30">
                                    Nothing to show here
                                </p>
                            </section> */}

                            {/* <Divider /> */}

                            {/* Announcements */}
                            {/* <section>
                                <p className="text-white/60 mb-2">Announcements</p>
                                <p className="text-xs text-white/30">
                                    Nothing to show here
                                </p>
                            </section> */}
                        </div>
                    </motion.aside>
                </>
            )}
        </AnimatePresence>
    )
}

/* ---------- Small UI Parts ---------- */
const Divider = () => (
    <div className="border-t border-dashed border-white/10" />
)

const FriendRequest = ({ content, accpetReqstLoading, rejectReqstLoading }: { content: any, rejectReqstLoading: boolean, accpetReqstLoading: boolean }) => {

    const [loadingId, setLoadingId] = useState<string | null>(null);

    const dispatch = useDispatch<AppDispatch>();
    const { markAsReadLoading, markAsReadRes, markAsReadErr } = useSelector((state: RootState) => state.notifyAuth);

    useEffect(() => {
        if (markAsReadRes && Object.keys(markAsReadRes).length > 0) {
            setLoadingId(null);
            // dispatch(getNotification());
        }

        if (markAsReadErr) {
            setLoadingId(null);
        }
    }, [markAsReadRes, markAsReadErr]);

    return (
        <div className='relative'>
            {markAsReadLoading && loadingId === content._id && <Lottie
                animationData={lottieLoading}
                loop
                autoplay
                className="w-20 h-20 absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
            />}
            <div onClick={() => {
                if (content.isRead) return;
                setLoadingId(content._id);
                dispatch(markAsRead(content._id));
            }}
                className={`flex items-center gap-3 mb-2 ${!content.isRead ? 'cursor-pointer' : ''} ${markAsReadLoading && loadingId === content._id ? 'blur-[1px]' : ''}`}>
                <span className={`w-2 h-2 rounded-full ${content.isRead ? 'bg-secondary' : 'bg-success'}`} />
                <div className="flex items-center w-full justify-between mb-2">
                    <div className='flex flex-col gap-1'>
                        <div className='flex gap-1.5 items-center'>
                            <span className="text-sm">{content?.sender?.username}</span>
                            <span className='text-xs text-gray-500'>{moment(content?.createdAt).fromNow()}</span>
                        </div>
                        <p className="text-xs text-gray-400">{content?.message}</p>
                    </div>

                    {
                        content.type === "FRIEND_REQUEST" &&
                        <div className="flex gap-3 text-xs">
                            {
                                accpetReqstLoading ? <span className="h-4 w-4 rounded-full border-2 border-gray-600 border-t-white animate-spin" /> :
                                    <Tooltip title="Accept Friend Request" placement='left'>
                                        <button onClick={() => !accpetReqstLoading && (dispatch(acceptFriendRequest({ friendId: content?.sender._id })), dispatch(getNotification()))} className="text-green-400 cursor-pointer hover:scale-130">✔</button>
                                    </Tooltip>
                            }
                            {
                                rejectReqstLoading ? <span className="h-4 w-4 rounded-full border-2 border-gray-600 border-t-white animate-spin" /> :
                                    <Tooltip title="Decline Friend Request" placement='left'>
                                        <button onClick={() => !rejectReqstLoading && (dispatch(rejectFriendRequest({ friendId: content?.sender._id })), dispatch(getNotification()))} className="text-error cursor-pointer hover:scale-130">✖</button>
                                    </Tooltip>
                            }
                        </div>
                    }
                </div>
            </div>
        </div>
    )
}
