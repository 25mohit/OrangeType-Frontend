import { startMatch } from '@/slices/challengeSlice'
import { getFriendProfile } from '@/slices/friendsSlice'
import { startTest } from '@/slices/testSlice'
import { AppDispatch, RootState } from '@/store/store'
import { message } from 'antd'
import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'

const ChallengeStats = () => {
    const [messageApi, contextHolder] = message.useMessage();

    const { countdown, matchStarted, challengeActive, matchId, incomingMatch, playerJoined } = useSelector(
        (state: RootState) => state.challenge
    )

    const success = () => {
        messageApi.open({
            type: 'success',
            content: 'Match started',
        });
    };
    const dispatch = useDispatch<AppDispatch>()

    const { friendProfile, isFriendProfileLoading, friendProfileError } = useSelector((state: RootState) => state.friends)
    const { isRunning } = useSelector((state: RootState) => state.test)

    useEffect(() => {
        if (!friendProfile) {

            if (incomingMatch) {
                dispatch(getFriendProfile({ friendId: incomingMatch }))
            } else {
                dispatch(getFriendProfile({ friendId: playerJoined?.fronPlayerId }))
            }
        }
    }, [incomingMatch, friendProfile])

    useEffect(() => {
        if (countdown === 0) {
            success()
            dispatch(startTest())
        }
    }, [countdown])
    // console.log('countdown', countdown, matchStarted, challengeActive);
    return (
        <>
            {contextHolder}
            <div className={`text-white flex w-fit mx-auto items-center gap-7 text-sm border border-white/10 rounded-lg py-4 px-6 bg-gray-800/20 shadow-lg ${isRunning ? 'opacity-40' : ''}`}>
                {/* <p className={`text-white w-fit px-2 shadow-xl py-0.5 rounded-md text-sm ${matchStarted ? 'bg-success' : 'bg-error'}`}>{matchStarted ? 'Started' : 'Not Started'}</p> */}
                <div className='flex items-center gap-2'>
                    <div className='w-3 h-3 rounded-full bg-success' />
                    <p className='font-medium'>{friendProfile?.username}</p>
                </div>
                <span>38%</span>
                <span className='text-success font-semibold'>leading</span>
            </div>
        </>
    )
}

export default ChallengeStats