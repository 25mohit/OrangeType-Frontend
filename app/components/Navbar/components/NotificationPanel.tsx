'use client'

import { acceptFriendRequest } from '@/slices/friendsSlice'
import { AppDispatch, RootState } from '@/store/store'
import { Tooltip } from 'antd'
import { AnimatePresence, motion } from 'framer-motion'
import moment from 'moment'
import { useDispatch, useSelector } from 'react-redux'

interface NotificationPanelProps {
    open: boolean
    onClose: () => void
    notification: any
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
}: NotificationPanelProps) {
    const { accpetReqstRes, accpetReqstLoading, accpetReqstErr } = useSelector((state: RootState) => state.friends);
    
    console.log('a4sdas5d4', accpetReqstRes, accpetReqstLoading, accpetReqstErr)
    return (
        <AnimatePresence>
            {open && (
                <>
                    {/* Overlay */}
                    <motion.div
                        className="fixed h-screen inset-0 z-40 bg-black/60"
                        variants={overlayVariants}
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                        onClick={onClose}
                    />

                    {/* Panel */}
                    <motion.aside
                        className="fixed right-0 top-0 z-50 !h-screen w-[360px] bg-surface text-white flex flex-col shadow-2xl"
                        variants={panelVariants}
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                        transition={{ type: 'tween', duration: 0.25 }}
                    >
                        {/* Header */}
                        <div className="h-14 px-4 flex items-center justify-between border-b border-white/10">
                            <span className="text-sm font-semibold text-orange-400">
                                🔔 Notifications
                            </span>

                            {/* Close button (NO ICON LIB) */}
                            <button
                                onClick={onClose}
                                className="text-white/60 hover:text-white text-lg leading-none"
                            >
                                ×
                            </button>
                        </div>

                        {/* Content */}
                        <div className="flex-1 overflow-y-auto px-4 py-4 space-y-6 text-sm">

                            {/* Friend Requests */}
                            <section>
                                <p className="text-white/60 mb-3">Friend Requests</p>

                                {
                                    notification?.map((notify: any, ind: number) => <FriendRequest key={ind} content={notify} />)
                                }

                            </section>

                            <Divider />

                            {/* Notifications */}
                            <section>
                                <p className="text-white/60 mb-2">Notifications</p>
                                <p className="text-xs text-white/30">
                                    Nothing to show here
                                </p>
                            </section>

                            <Divider />

                            {/* Announcements */}
                            <section>
                                <p className="text-white/60 mb-2">Announcements</p>
                                <p className="text-xs text-white/30">
                                    Nothing to show here
                                </p>
                            </section>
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

const FriendRequest = ({ content }: { content: any }) => {
    const dispatch = useDispatch<AppDispatch>();

    return (
        <div className="flex items-center justify-between mb-2">
            <div className='flex flex-col gap-1'>
                <div className='flex gap-1 items-center gap-2'>
                    <span className="text-sm">{content?.sender?.username}</span>
                    <span className='text-xs text-gray-500'>{moment(content?.createdAt).startOf('hour').fromNow()}</span>
                </div>
                <p className="text-xs text-gray-400">{content?.message}</p>
            </div>

            <div className="flex gap-3 text-xs">
                <Tooltip title="Accept Friend Request" placement='left'>
                    <button onClick={() => dispatch(acceptFriendRequest(content?.id))} className="text-green-400 cursor-pointer hover:scale-130">✔</button>
                </Tooltip>
                <Tooltip title="Decline Friend Request" placement='left'>
                    <button className="text-error cursor-pointer hover:scale-130">✖</button>
                </Tooltip>
            </div>
        </div>
    )
}
