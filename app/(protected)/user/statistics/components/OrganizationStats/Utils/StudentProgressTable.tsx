import CardLayout from '@/app/Layout/HOC/CardLayout'
import React, { useEffect, useMemo, useState } from 'react'
import { HEADING_STYLE } from '../OrganizationStats'
import InputField from '@/app/components/Utils/InputField'
import { Table } from 'antd'
import { ColumnsType, TableProps } from 'antd/es/table'
import { useDispatch, useSelector } from 'react-redux'
import { AppDispatch, RootState } from '@/store/store'
import { getStudentsWithProgress } from '@/slices/organizationSlice'
import { formatDuration } from '@/lib/function'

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
        title: 'Username',
        dataIndex: 'username',
        key: 'username',
        sorter: (a, b) => a.username.localeCompare(b.username),
    },
    {
        title: 'Accuracy',
        dataIndex: 'accuracy',
        key: 'progress',
    },
    {
      title: 'WPM',
      dataIndex: 'avgWPM',
      key: 'wpm',
    },
    {
      title: 'Time Played',
      dataIndex: 'timePlayed',
      key: 'timePlayed',
      render: (text) => {
        return <span>{formatDuration(text)}</span>
      },
    },
    {
      title: 'Total Tests',
      dataIndex: 'totalTests',
      key: 'totalTests',
    },
    {
      title: 'Actions',
      dataIndex: 'id',
      key: 'id',
    },
]
const StudentProgressTable = () => {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);

  const dispatch = useDispatch<AppDispatch>();

  const { studentsWithProgress, isStudentsWithProgressLoading, studentsWithProgressError, studentsWithProgressPagination } = useSelector((state: RootState) => state.organization);
  console.log('organizationStats', studentsWithProgress, isStudentsWithProgressLoading, studentsWithProgressError);
  // ✅ initial load + pagination changes
  useEffect(() => {
    dispatch(getStudentsWithProgress({ page, limit, search }));
  }, [page, limit]);

   // ✅ backend search (debounced)
   useEffect(() => {
    const timer = setTimeout(() => {
      setPage(1); // reset to first page after search
      dispatch(getStudentsWithProgress({ page: 1, limit, search }));
    }, 500);

    return () => clearTimeout(timer);
  }, [search]);

  const handleTableChange: TableProps<DataType>["onChange"] = (pagination) => {
    setPage(pagination.current || 1);
    setLimit(pagination.pageSize || 10);
  };

  return (
    <CardLayout className='py-2 px-4 flex flex-col gap-2'>
      <div className='flex justify-between items-center'>
        <h2 className={HEADING_STYLE}>Student Progress</h2>
        <InputField label='Search Student' small value={search} onChange={(e: any) => setSearch(e.target.value)}/>
      </div>
      <Table<DataType>
                        className={`dark-ant-table ${!studentsWithProgress?.length ? 'pb-4' : ''}`}
                        columns={columns}
                        rowKey={(record) => record.id}
                        loading={isStudentsWithProgressLoading}
                        dataSource={studentsWithProgress}
                        pagination={{
                          current: studentsWithProgressPagination?.page || 1,
                          pageSize: studentsWithProgressPagination?.limit || 10,
                          total: studentsWithProgressPagination?.total || 0,
                          showSizeChanger: true,
                          pageSizeOptions: [5, 10, 20, 50],
                          showTotal: (total, range) =>
                            `${range[0]}-${range[1]} of ${total} students`,
                        }}
                        onChange={handleTableChange}
                        />
    </CardLayout>
  )
}

export default StudentProgressTable