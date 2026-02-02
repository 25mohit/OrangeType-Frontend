import CardLayout from '@/app/Layout/HOC/CardLayout'
import { formatDuration } from '@/lib/function';
import { Table } from 'antd';
import { ColumnsType } from 'antd/es/table';
import React from 'react'

interface DataType {
    name: string;
    email: string;
    id: string;
    accuracy: number;
    wpm: number;
    timePlayed: string;
    username: string;
  }

  const columns: ColumnsType<DataType> = [
      {
          title: 'Name',
          dataIndex: 'name',
          key: 'name',
      },
      {
          title: 'Email',
          dataIndex: 'email',
          key: 'email',
      },
      {
        title: 'Total Tests',
        dataIndex: 'totalTests',
        key: 'totalTests',
      },
      {
        title: 'Total Time Played',
        dataIndex: 'totalPlayedSeconds',
        key: 'totalPlayedSeconds',
        render: (text) => {
          return <span>{formatDuration(text)}</span>
        },
      },
      {
          title: 'Username',
          dataIndex: 'username',
          key: 'username',
      },
      {
          title: 'Avg Accuracy',
          dataIndex: 'avgAccuracy',
          key: 'avgAccuracy',
      },
      {
        title: 'Avg Net WPM',
        dataIndex: 'avgNetWpm',
        key: 'avgNetWpm',
      },
      {
        title: 'Avg Raw WPM',
        dataIndex: 'avgRawWpm',
        key: 'avgRawWpm',
      },
      {
        title: 'Best Net WPM',
        dataIndex: 'bestNetWpm',
        key: 'bestNetWpm',
      },
      {
        title: 'Best Raw WPM',
        dataIndex: 'bestRawWpm',
        key: 'bestRawWpm',
      },
  ]

const LeaderboardUsersTable = ({ data, isLoading, pagination }: { data: DataType[], isLoading: boolean, pagination: any }) => {
  return (
    <CardLayout className='w-full !p-2'>
        <Table<DataType>
                        className={`dark-ant-table ${!data.length ? 'pb-4' : ''}`}
                        columns={columns}
                        rowKey={(record) => record.id}
                        dataSource={data}
                        loading={isLoading}
                        size='small'
                        pagination={{
                          current: pagination?.page || 1,
                          pageSize: pagination?.limit || 10,
                          total: pagination?.total || 0,
                          showSizeChanger: true,
                          pageSizeOptions: [5, 10, 20, 50],
                          showTotal: (total, range) =>
                            `${range[0]}-${range[1]} of ${total} students`,
                        }}
                        />
    </CardLayout>
  )
}

export default LeaderboardUsersTable