'use client';

import FeaturesSelector from './FeaturesSelector/FeaturesSelector'
import TypingPractice from '../TypingPractice/TypingPractice'
import { useMinBreakpoint } from '@/app/hooks/useScreenSize';
import { useMounted } from '@/app/hooks/useMounted';
import MainLoading from '@/app/Layout/MainLoading';

const HomeLayout = () => {
    const mounted = useMounted()

    const isMedium = useMinBreakpoint('md')
    if (!mounted) return <MainLoading />

    return (
        <>
            {isMedium ?
                <div className='flex flex-col'>
                    <FeaturesSelector />
                    <TypingPractice />
                </div> :
                <div className='text-disabled flex flex-col text-sm gap-2 h-full items-center justify-center text-center px-10'>
                    <p>Typing practice is not supported on small screens at the moment.</p>
                    <p>Login, registration, and profile viewing are fully supported on mobile devices.</p>
                </div>}
        </>
    )
}

export default HomeLayout