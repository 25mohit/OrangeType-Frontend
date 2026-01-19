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

    const { userId, words, accuracy, netWPM, users } = useSelector((state: RootState) => state.opponent)
    
    const success = () => {
        messageApi.open({
            type: 'success',
            content: 'Match started',
        });
    };
    const dispatch = useDispatch<AppDispatch>()

    const { friendProfile, isFriendProfileLoading, friendProfileError } = useSelector((state: RootState) => state.friends)
    const { isRunning } = useSelector((state: RootState) => state.test)
    const isTest = process.env.NEXT_PUBLIC_ENV === 'test'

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

    useEffect(() => {
        if(userId && Object.keys(users).length > 0 && !users[userId as string]) {
            message.error('Opponent left the challenge')
        }
    },[users])

    return (
        <>
            {contextHolder}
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