import { Modal, Table, TableProps } from 'antd'
import React from 'react'
import { AchivementIcons } from './Icons';
import moment from 'moment';

interface DataType {
    key: string;
    earnedAt: string;
    description: string;
    meta: {
        accuracy: number;
        wpm: number;
    };
}

const AchivementInfo = ({ isModalOpen, setIsModalOpen }: { isModalOpen: { id: string, earnedHistory: any[], description: string }, setIsModalOpen: React.Dispatch<React.SetStateAction<{ id: string, earnedHistory: any[], description: string }>> }) => {
    const handleCancel = () => {
        setIsModalOpen({ id: '', earnedHistory: [], description: '' });
    };
    const columns: TableProps<DataType>['columns'] = [
        {
          title: 'Date & Time',
          dataIndex: 'earnedAt',
          key: 'earnedAt',
          width: '40%',
          render: (text) => moment(text).format('DD/MM/YYYY hh:mm A'),
        },
        {
          title: 'Accuracy',
          dataIndex: 'accuracy',
          key: 'accuracy',
          render: (_, record) => `${record.meta.accuracy}%`,
        },
        {
          title: 'WPM',
          dataIndex: 'wpm',
          key: 'wpm',
          render: (_, record) => `${record.meta.wpm || '-'}`,
        },
    ]

    const IconComponent = AchivementIcons[isModalOpen.id as keyof typeof AchivementIcons];
    return (
        <>
            <Modal
                // title={`Achivement`}
                closable={{ 'aria-label': 'Custom Close Button' }}
                open={isModalOpen.id !== '' ? true : false}
                onCancel={handleCancel}
                width={800}
                footer={null}
                // height={600}
            >
                <div className='flex w-full gap-4'>
                    <div className='w-[40%]'>
                        <IconComponent className='mb-3.5 w-full h-full' />
                    </div>
                    <div className='w-[60%] flex flex-col gap-2 justify-center'>
                        <h3 className='capitalize font-bold text-lg'>{isModalOpen.id.split('_').join(' ')} {isModalOpen.earnedHistory.length > 0 ? `[${isModalOpen.earnedHistory.length}]` : ''}</h3>
                        <p className='text-sm text-gray-500'>{isModalOpen.description}</p>
                        <div className='mt-3'>
                            <Table<DataType> scroll={{ y: '50vh' }} columns={columns} dataSource={isModalOpen.earnedHistory} pagination={false} />
                        </div>
                    </div>
                </div>
            </Modal></>
    )
}

export default AchivementInfo