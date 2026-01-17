import { getFriendProfile } from '@/slices/friendsSlice'
import { AppDispatch, RootState } from '@/store/store'
import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'

const ChallengeStats = () => {
    const { countdown, matchStarted, challengeActive, matchId, incomingMatch } = useSelector(
        (state: RootState) => state.challenge
    )

    const dispatch = useDispatch<AppDispatch>()

    const { friendProfile, isFriendProfileLoading, friendProfileError } = useSelector((state: RootState) => state.friends)
    const { isRunning } = useSelector((state: RootState) => state.test)

    useEffect(() => {
        if (incomingMatch && !friendProfile) {
            dispatch(getFriendProfile({ friendId: incomingMatch }))
        }
    }, [incomingMatch, friendProfile])
    console.log('countdown', countdown, matchStarted, challengeActive, matchId, incomingMatch, friendProfile);
  return (
    <div className={`text-white flex w-fit mx-auto items-center gap-7 text-sm border border-white/10 rounded-lg py-4 px-6 bg-gray-800/20 shadow-lg ${isRunning ? 'opacity-40' : ''}`}>
        {/* <p className={`text-white w-fit px-2 shadow-xl py-0.5 rounded-md text-sm ${matchStarted ? 'bg-success' : 'bg-error'}`}>{matchStarted ? 'Started' : 'Not Started'}</p> */}
        <div className='flex items-center gap-2'>
            <div className='w-3 h-3 rounded-full bg-success'/>
            <p className='font-medium'>{friendProfile?.username}</p>
        </div>
        <span>38%</span>
        <span className='text-success font-semibold'>leading</span>
    </div>
  )
}

export default ChallengeStats