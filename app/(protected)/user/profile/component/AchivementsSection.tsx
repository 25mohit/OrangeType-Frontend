import ApiWaitLoader from '@/app/components/Loaders/ApiWaitLoader';
import { AchivementBlank, AchivementShield } from '@/app/icons'
import { getUserAchivements } from '@/slices/userSlice';
import { AppDispatch, RootState } from '@/store/store';
import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux';

const TOTAL_SLOTS = 18; // 9 × 2

const AchivementsSection = ({ hasAchivement }: { hasAchivement: number }) => {

    const dispatch = useDispatch<AppDispatch>();
    const { isAchiveLoading, isError, userAchiveError, userAchivements } = useSelector((state: RootState) => state.user);

    useEffect(() => {
        hasAchivement > 0 && dispatch(getUserAchivements('mohit'))
    }, [hasAchivement])

    const achievements = userAchivements ?? [];

    const gridData = [
        ...achievements.map((a: any) => ({ ...a, type: 'filled' })),
        ...Array.from(
            { length: Math.max(TOTAL_SLOTS - achievements.length, 0) },
            () => ({ type: 'empty' })
        ),
    ];
    return (
        <>
            <div className='p-6 py-4 border-b border-gray-500'>
                <h2 className='text-[18px] text-disabled'>Achivements</h2>
            </div>
            {
                isAchiveLoading ?
                    <div className='w-full flex justify-center'>
                        <ApiWaitLoader />
                    </div> :
                    <div className="px-4 py-8">
                        <div className="grid grid-cols-9 gap-y-8 gap-x-4 place-items-center">
                            {gridData.map((item, index) => (
                                <div key={index} className="cursor-pointer">
                                    {item.type === 'filled' ? (
                                        <AchivementShield />
                                    ) : (
                                        <AchivementBlank />
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
            }
        </>
    )
}

export default AchivementsSection