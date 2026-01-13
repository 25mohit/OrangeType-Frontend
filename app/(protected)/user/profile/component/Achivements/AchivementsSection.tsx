import ApiWaitLoader from '@/app/components/Loaders/ApiWaitLoader';
import { AchivementBlank, AchivementShield } from '@/app/icons'
import { AppDispatch, RootState } from '@/store/store';
import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { Popover } from 'antd';
import { getUserAchivements } from '@/slices/statisticsSlice';
import { AchivementIcons } from './Icons';
import AchivementInfo from './AchivementInfo';

const AchivementsSection = () => {
    const [isModalOpen, setIsModalOpen] = useState({id: '', earnedHistory: [], description: ''});
    const dispatch = useDispatch<AppDispatch>();

    const { achivement, isAchivementLoading, achivementError } = useSelector((state: RootState) => state.statistics);

    useEffect(() => {
        dispatch(getUserAchivements())
    }, [])

    return (
        <>
            <AchivementInfo
                isModalOpen={isModalOpen}
                setIsModalOpen={setIsModalOpen as React.Dispatch<React.SetStateAction<{ id: string; earnedHistory: any[]; description: string }>>}
            />
            <div className='p-6 py-4 border-b border-gray-500'>
                <h2 className='text-[18px] text-disabled'>Achivements</h2>
            </div>
            {
                isAchivementLoading ?
                    <div className='w-full flex justify-center'>
                        <ApiWaitLoader />
                    </div> :
                    <div className="px-4 py-8">
                        <div className="grid grid-cols-3 
sm:grid-cols-4 
md:grid-cols-6 
lg:grid-cols-9 gap-y-8 gap-x-4 place-items-center">
                            {achivement?.achievements?.map((item: any, index: number) => (
                                <Popover key={index} placement="top" title={item.name} content={<div>
                                    <p>{item.description}</p>
                                </div>}>

                                    <div key={index} className="cursor-pointer w-20 h-20">
                                        {item.earnedHistory.length > 0 ? (() => {
                                            const IconComponent = AchivementIcons[item.id as keyof typeof AchivementIcons];
                                            return IconComponent ? (
                                                <div className='w-full h-full relative'>
                                                    <IconComponent className='w-full h-full' />
                                                    <span onClick={() => setIsModalOpen({id: item.id, earnedHistory: item.earnedHistory, description: item.description})} className='absolute bottom-1 right-1 bg-white text-black px-1.5 py-0.5 text-xs rounded-xl'>{item.earnedHistory.length}</span>
                                                </div>
                                            ) : null;
                                        })() : <AchivementBlank />}
                                        {/* <AchivementBlank /> */}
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