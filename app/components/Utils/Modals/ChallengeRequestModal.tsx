'use client'

import { getSocket } from '@/lib/socket'
import { Image, Modal, message } from 'antd'
import ButtonField from '../ButtonField'
import { useDispatch, useSelector } from 'react-redux'
import { AppDispatch, RootState } from '@/store/store'
import { useEffect } from 'react'
import { getFriendProfile } from '@/slices/friendsSlice'
import moment from 'moment'
import { clearIncomingMatch } from '@/slices/challengeSlice'

export default function ChallengeRequestModal() {
    // const { incomingMatch, setIncomingMatch } = useMatch()


    const dispatch = useDispatch<AppDispatch>()
    const socket = getSocket()

    const incomingMatch = useSelector(
        (state: RootState) => state.challenge.incomingMatch
    )
    // if (!incomingMatch) return null

    const { friendProfile, isFriendProfileLoading, friendProfileError } = useSelector((state: RootState) => state.friends)
    const options = useSelector((state: RootState) => state.challenge.challengeSelectionData)
    const { selected } = useSelector((state: RootState) => state.features)

    useEffect(() => {
        if (incomingMatch) {
            dispatch(getFriendProfile({ friendId: incomingMatch }))
        }
    }, [incomingMatch])

    const onCancel = () => {
        socket.emit("match:reject", { fromUserId: incomingMatch }, (res: any) => {
            console.log("reject ack", res);
        });
        dispatch(clearIncomingMatch())
    }
    return (
        <Modal title="Friend wants to challenge you!" footer={null} open={!!incomingMatch} onCancel={onCancel}>
            {/* <h2 className='text-primary text-2xl'>Friend wants to challenge you!</h2> */}
            <div className='flex my-5 items-center gap-3'>
                <Image src={`${process.env.NEXT_PUBLIC_AWS_S3_ENDPOINT}${friendProfile?.avatar}`} alt={friendProfile?.name} width={70} height={70} className='rounded-2xl shadow-xl' />
                <div className='flex flex-col gap-1'>
                    <h3 className='text-primary text-2xl font-semibold gap-2 flex items-center'>
                        {friendProfile?.username}
                        <span className='text-gray-300 text-xs'>Friend since {moment(friendProfile?.createdAt).format('MMM D, YYYY')}</span>
                    </h3>
                    {/* <span className='text-disabled text-sm'>{friendProfile?.email}</span> */}
                    <div className='flex gap-4'>
                        <span>{options?.time}</span>
                        <span>Language: {selected.language === 'hi' ? 'Hindi' : 'English'}</span>
                        <span>Difficulty: {options?.difficulty}</span>
                        <span>Category: {options?.category}</span>
                    </div>
                </div>
            </div>
            <div className='flex w-full justify-center gap-3'>
                <ButtonField small className='bg-success' label='Accept' onClick={() => {
                    socket.emit('match:accept', { fromUserId: incomingMatch }, (reply: { ok: boolean; message?: string }) => {
                        if (!reply.ok) {
                            dispatch(clearIncomingMatch())
                            message.error(reply.message || 'Challenge could not be accepted')
                        }
                    })
                }} />
                <ButtonField small danger label='Reject' onClick={onCancel} />
            </div>
        </Modal>
    )
}
