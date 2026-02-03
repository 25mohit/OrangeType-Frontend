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
          sorter: (a, b) => a.name.localeCompare(b.name),
      },
      {
          title: 'Email',
          dataIndex: 'email',
          key: 'email',
          sorter: (a, b) => a.email.localeCompare(b.email),
      },
      {
        title: 'Total Tests',
        dataIndex: 'totalTests',
        key: 'totalTests',
      },
      {
        title: 'Time Played',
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
          sorter: (a, b) => a.username.localeCompare(b.username),
      },
      {
          title: 'Avg Accuracy',
          dataIndex: 'avgAccuracy',
          key: 'avgAccuracy',
      },
      {
        title: 'Avg nWPM',
        dataIndex: 'avgNetWpm',
        key: 'avgNetWpm',
      },
      {
        title: 'Avg rWPM',
        dataIndex: 'avgRawWpm',
        key: 'avgRawWpm',
      },
      {
        title: 'Best nWPM',
        dataIndex: 'bestNetWpm',
        key: 'bestNetWpm',
      },
      {
        title: 'Best rWPM',
        dataIndex: 'bestRawWpm',
        key: 'bestRawWpm',
      },
  ]

const LeaderboardUsersTable = ({ data, isLoading, pagination, onPageChange }: { data: DataType[], isLoading: boolean, pagination: any, onPageChange: (page: number, limit: number) => void }) => {
  return (
    <CardLayout className='w-full !p-2'>
        <Table<DataType>
                        className={`dark-ant-table ${!data?.length ? 'pb-4' : ''}`}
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
                        onChange={(pagination) => onPageChange(pagination.current || 1, pagination.pageSize || 10)}
                        />
    </CardLayout>
  )
}

export default LeaderboardUsersTable