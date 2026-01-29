import { getAllStudents } from '@/slices/organizationSlice';
import { AppDispatch, RootState } from '@/store/store';
import { Empty, GetProp, Table, TableProps } from 'antd'
import { ColumnsType, SorterResult } from 'antd/es/table/interface';
import moment from 'moment';
import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';

interface DataType {
    name: string;
    email: string;
    id: string;
    username: string;
}
const columns: ColumnsType<DataType> = [
    {
        title: 'Name',
        dataIndex: 'name',
        key: 'name',
        sorter: (a, b) => a?.name?.localeCompare(b?.name),
    },
    {
        title: 'Username',
        dataIndex: 'username',
        key: 'username',
        sorter: (a, b) => a.username.localeCompare(b.username),

    },
    {
        title: 'Email',
        dataIndex: 'email',
        key: 'email',
        sorter: (a, b) => a.email.localeCompare(b.email),

    },
    {
        title: 'Created On',
        dataIndex: 'createdAt',
        key: 'createdAt',
        render: (text) => {
            return <span>{moment(text).format('DD MMM YYYY')}</span>
        },
    },
    {
        title: 'Actions',
        dataIndex: 'id',
        key: 'id',
    },
]

type TablePaginationConfig = Exclude<GetProp<TableProps, 'pagination'>, boolean>;

interface TableParams {
    pagination?: TablePaginationConfig;
    sortField?: SorterResult<any>['field'];
    sortOrder?: SorterResult<any>['order'];
    filters?: Parameters<GetProp<TableProps, 'onChange'>>[1];
}

const StudentsTable = () => {
    const [loading, setLoading] = useState(false);

    const [tableParams, setTableParams] = useState<TableParams>({
        pagination: {
            current: 1,
            pageSize: 5,
        },
    });

    const handleTableChange: TableProps<DataType>['onChange'] = (
        pagination,
        filters,
        sorter
    ) => {
        const s = sorter as SorterResult<DataType>;

        setTableParams({
            pagination,
            filters,
            sortField: s.field,
            sortOrder: s.order,
        });
    };
    const dispatch = useDispatch<AppDispatch>();

    const { isStudentsLoading, students } = useSelector((state: RootState) => state.organization);

    useEffect(() => {
        dispatch(getAllStudents())
    }, [])

    console.log('students', students)

    return (
        <div className='min-h-40'>
            {
                students?.length ?
                    <Table<DataType>
                        className="dark-ant-table"
                        columns={columns}
                        rowKey={(record) => record.id}
                        dataSource={students}
                        pagination={tableParams.pagination}
                        loading={loading}
                        onChange={handleTableChange}
                    />
                    : (
                        <Empty description={<span style={{ color: "gray" }}>No students found</span>} />
                    )
            }
        </div>
    )
}

export default StudentsTable