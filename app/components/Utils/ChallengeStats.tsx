import { getFriendProfile } from '@/slices/friendsSlice'
import { AppDispatch, RootState } from '@/store/store'
import { message } from 'antd'
import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'

const ChallengeStats = () => {


    const { playerJoined } = useSelector(
        (state: RootState) => state.challenge
    )

    const { userId, accuracy, netWPM, users } = useSelector((state: RootState) => state.opponent)
    
    const dispatch = useDispatch<AppDispatch>()

    const viewerId = useSelector((state: RootState) => state.auth.isLoggedInUser?._id)
    const opponentId = playerJoined?.fronPlayerId === viewerId ? playerJoined?.toPlayerId : playerJoined?.fronPlayerId
    const { friendProfile } = useSelector((state: RootState) => state.friends)
    const { isRunning } = useSelector((state: RootState) => state.test)
    const isTest = process.env.NEXT_PUBLIC_ENV === 'test'

    useEffect(() => {
        if (opponentId && viewerId) dispatch(getFriendProfile({ friendId: opponentId }))
    }, [opponentId, viewerId, dispatch])

    useEffect(() => {
        if(userId && Object.keys(users).length > 0 && !users[userId as string]) {
            message.error('Opponent left the challenge')
        }
    },[users])

    return (
        <>
            <div className={`text-white flex w-fit mx-auto items-center gap-7 text-sm border border-white/10 rounded-lg py-4 px-6 bg-gray-800/20 shadow-lg ${isRunning && !isTest ? 'opacity-40' : 'opacity-100'}`}>
                {/* <p className={`text-white w-fit px-2 shadow-xl py-0.5 rounded-md text-sm ${matchStarted ? 'bg-success' : 'bg-error'}`}>{matchStarted ? 'Started' : 'Not Started'}</p> */}
                <div className='flex items-center gap-2' title={`Opponent Available Status`}>
                    <div className={`w-3 h-3 rounded-full ${users[userId as string] ? 'bg-success' : 'bg-error'}`} />
                    <p className='font-medium'>{friendProfile?.username}</p>
                </div>
                <span title={`Accuracy %`}>{accuracy}%</span>
                <span title={`Net WPM`}>{netWPM} WPM</span>
                <span className='text-success font-semibold'>leading</span>
            </div>
        </>
    )
}

export default ChallengeStats