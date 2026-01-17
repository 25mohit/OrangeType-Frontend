'use client';

import FeaturesSelector from './FeaturesSelector/FeaturesSelector'
import { useMinBreakpoint } from '@/app/hooks/useScreenSize';
import { useMounted } from '@/app/hooks/useMounted';
import MainLoading from '@/app/Layout/MainLoading';
import Thanos from '../EngineV1/Thanos/Thanos';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '@/store/store';
import { useEffect } from 'react';
import { checkSystemHealth } from '@/slices/systemServices';
import ChallengeStats from './ChallengeStats';

const HomeLayout = () => {
    const mounted = useMounted()
    const dispatch = useDispatch<AppDispatch>();
    const challengeActive = useSelector(
        (state: RootState) => state.challenge.challengeActive
    )
    console.log('challengeActive', challengeActive);
    // const { isHealthRes } = useSelector((state: RootState) => state.system);
    const { isLoggedInUser, user } = useSelector(
        (state: RootState) => state.auth
    );

    const shouldTrackVisit = ({
        isLoggedIn,
        // userId,
    }: {
        isLoggedIn: any;
        // userId?: any;
    }) => {
        const now = Date.now();

        const key = isLoggedIn
            ? `visit_user_${isLoggedIn.id}_at`
            : 'visit_guest_at';

        const last = localStorage.getItem(key);

        if (last && now - Number(last) < 60 * 60 * 1000) {
            return false;
        }

        localStorage.setItem(key, String(now));
        return true;
    };

    useEffect(() => {
        if (
            shouldTrackVisit({
                isLoggedIn: isLoggedInUser,
            })
        ) {
            dispatch(checkSystemHealth());
        }
    }, [isLoggedInUser]);


    const isMedium = useMinBreakpoint('sm')
    if (!mounted) return <MainLoading />


    return (
        <>
            {true ?
                <div className='flex max-w-[90vw] p-1 w-full flex-col'>
                    {isMedium && !challengeActive && <FeaturesSelector />}
                    {challengeActive && <ChallengeStats />}
                    <Thanos />
                </div> :
                <div className='text-disabled flex flex-col text-sm gap-2 h-full items-center justify-center text-center px-10'>
                    <p>Typing practice is not supported on small screens at the moment.</p>
                    <p>Login, registration, and profile viewing are fully supported on mobile devices.</p>
                </div>}
        </>
    )
}

export default HomeLayout