import CardLayout from '@/app/Layout/HOC/CardLayout'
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
          title: 'Username',
          dataIndex: 'username',
          key: 'username',
      },
      {
          title: 'Accuracy',
          dataIndex: 'accuracy',
          key: 'progress',
      },
      {
        title: 'WPM',
        dataIndex: 'wpm',
        key: 'wpm',
      },
      {
        title: 'Time Played',
        dataIndex: 'timePlayed',
        key: 'timePlayed',
      },
      {
        title: 'Actions',
        dataIndex: 'id',
        key: 'id',
      },
  ]

  const data: DataType[] = [
      {
          id: '1',
          name: 'John Doe',
          email: 'john.doe@example.com',
          username: 'john.doe',
          accuracy: 90,
          wpm: 100,
          timePlayed: '10:00',
      },
      {
          id: '2',
          name: 'Jane Doe',
          email: 'jane.doe@example.com',
          username: 'jane.doe',
          accuracy: 90,
          wpm: 100,
          timePlayed: '10:00',
      },
      {
          id: '3',
          name: 'Jim Doe',
          email: 'jim.doe@example.com',
          username: 'jim.doe',
          accuracy: 90,
          wpm: 100,
          timePlayed: '10:00',
      },
      {
          id: '4',
          name: 'Jill Doe',
          email: 'jill.doe@example.com',
          username: 'jill.doe',
          accuracy: 90,
          wpm: 100,
          timePlayed: '10:00',
      },
      {
          id: '5',
          name: 'Jack Doe',
          email: 'jack.doe@example.com',
          username: 'jack.doe',
          accuracy: 90,
          wpm: 100,
          timePlayed: '10:00',
      },
      {
          id: '6',
          name: 'Jill Doe',
          email: 'jill.doe@example.com',
          username: 'jill.doe',
          accuracy: 90,
          wpm: 100,
          timePlayed: '10:00',
      },
      {
          id: '7',
          name: 'Jill Doe',
          email: 'jill.doe@example.com',
          username: 'jill.doe',
          accuracy: 90,
          wpm: 100,
          timePlayed: '10:00',
      },
      {
          id: '8',
          name: 'Jill Doe',
          email: 'jill.doe@example.com',
          username: 'jill.doe',
          accuracy: 90,
          wpm: 100,
          timePlayed: '10:00',
      },
      {
          id: '9',
          name: 'Jill Doe',
          email: 'jill.doe@example.com',
          username: 'jill.doe',
          accuracy: 90,
          wpm: 100,
          timePlayed: '10:00',
      },
      {
          id: '10',
          name: 'Jill Doe',
          email: 'jill.doe@example.com',
          username: 'jill.doe',
          accuracy: 90,
          wpm: 100,
          timePlayed: '10:00',
      },
      {
          id: '11',
          name: 'Jill Doe',
          email: 'jill.doe@example.com',
          username: 'jill.doe',
          accuracy: 90,
          wpm: 100,
          timePlayed: '10:00',
      },
      {
          id: '12',
          name: 'Jill Doe',
          email: 'jill.doe@example.com',
          username: 'jill.doe',
          accuracy: 90,
          wpm: 100,
          timePlayed: '10:00',
      },
  ]
  
const LeaderboardUsersTable = () => {
  return (
    <CardLayout className='w-full !p-2'>
        <Table<DataType>
                        className={`dark-ant-table ${!data.length ? 'pb-4' : ''}`}
                        columns={columns}
                        rowKey={(record) => record.id}
                        dataSource={data}
                        size='small'
                        pagination={{
                          current: 1,
                          pageSize: 10,
                          total: data.length,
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