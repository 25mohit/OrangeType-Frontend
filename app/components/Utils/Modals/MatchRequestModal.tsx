'use client'

import { getSocket } from '@/lib/socket'
import { Image, Modal } from 'antd'
import ButtonField from '../ButtonField'
import { useDispatch, useSelector } from 'react-redux'
import { AppDispatch, RootState } from '@/store/store'
import { useEffect, useState } from 'react'
import { getFriendProfile } from '@/slices/friendsSlice'
import moment from 'moment'
import { clearIncomingMatch, setIncomingMatch } from '@/slices/challengeSlice'

export default function MatchRequestModal() {
    // const { incomingMatch, setIncomingMatch } = useMatch()
    const [incomingMatchId, setIncomingMatchId] = useState('')

    // console.log('incomingMatch', incomingMatch)
    const dispatch = useDispatch<AppDispatch>()
    const socket = getSocket()

    const incomingMatch = useSelector(
        (state: RootState) => state.challenge.incomingMatch
    )
    // if (!incomingMatch) return null

    const { friendProfile, isFriendProfileLoading, friendProfileError } = useSelector((state: RootState) => state.friends)
    const { selected } = useSelector((state: RootState) => state.features)
    console.log('selected', selected, incomingMatch, incomingMatchId)

    useEffect(() => {
        if (incomingMatch) {
            setIncomingMatchId(incomingMatch)
            dispatch(getFriendProfile({ friendId: incomingMatch }))
        }
    }, [incomingMatch])

    // console.log('friendProfile', friendProfile, incomingMatch)

    const onCancel = () => {
        socket.emit("match:reject", { fromUserId: incomingMatch }, (res: any) => {
            console.log("reject ack", res);
        });
        dispatch(clearIncomingMatch())
        setIncomingMatchId('')
    }
    return (
        <Modal title="Friend wants to challenge you!" footer={null} open={!!incomingMatchId} onCancel={onCancel}>
            {/* <h2 className='text-primary text-2xl'>Friend wants to challenge you!</h2> */}
            <div className='flex my-5 items-center gap-3'>
                <Image src={`https://orangetype-avatar.s3.ap-south-1.amazonaws.com/avatars/${friendProfile?.avatar}`} alt={friendProfile?.name} width={70} height={70} className='rounded-2xl shadow-xl' />
                <div className='flex flex-col gap-1'>
                    <h3 className='text-primary text-2xl font-semibold gap-2 flex items-center'>
                        {friendProfile?.username}
                        <span className='text-gray-300 text-xs'>Friend since {moment(friendProfile?.createdAt).format('MMM D, YYYY')}</span>
                    </h3>
                    {/* <span className='text-disabled text-sm'>{friendProfile?.email}</span> */}
                    <div className='flex gap-4'>
                        <span>{selected.time}</span>
                        <span>Difficulty: {selected.difficulty}</span>
                        <span>Category: {selected.category}</span>
                    </div>
                </div>
            </div>
            <div className='flex w-full justify-center gap-3'>
                <ButtonField small className='bg-success' label='Accept' onClick={() => {
                    socket.emit('match:accept', { fromUserId: incomingMatch })
                    setIncomingMatchId('')
                    dispatch(clearIncomingMatch())
                }} />
                <ButtonField small danger label='Reject' onClick={onCancel} />
            </div>
        </Modal>
    )
}
