import ApiWaitLoader from '@/app/components/Loaders/ApiWaitLoader';
import { AchivementBlank, AchivementShield } from '@/app/icons'
import { getUserAchivements } from '@/slices/userSlice';
import { AppDispatch, RootState } from '@/store/store';
import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { AchiveList } from './AchivementsInfo';
import { Popover } from 'antd';

const TOTAL_SLOTS = 18; // 9 × 2

const AchivementsSection = ({ hasAchivement }: { hasAchivement: number }) => {

    const dispatch = useDispatch<AppDispatch>();
    const { isAchiveLoading, isError, userAchiveError, userAchivements } = useSelector((state: RootState) => state.user);

    useEffect(() => {
        hasAchivement > 0 && dispatch(getUserAchivements('mohit'))
    }, [hasAchivement])


    console.log('AchiveList', AchiveList)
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
                            {AchiveList.map((item, index) => (
                                <Popover placement="top" title={item.name} content={<div>
                                    {/* <h3>{item.name}</h3> */}
                                    <p>{item.description}</p>
                                </div>}>

                                <div key={index} className="cursor-pointer">
                                    <AchivementBlank />
                                </div>
                                </Popover>
                            ))}
                        </div>
                    </div>
            }
        </>
    )
}

export default AchivementsSection