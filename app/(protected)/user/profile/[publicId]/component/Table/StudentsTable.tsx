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

    const [tableParams, setTableParams] = useState<TableParams>({
        pagination: {
            current: 1,
            pageSize: 5,
        },
    });

    const dispatch = useDispatch<AppDispatch>();

    const { isStudentsLoading, students, studentsPagination } = useSelector((state: RootState) => state.organization);

    useEffect(() => {
        dispatch(getAllStudents({
            page: tableParams.pagination?.current || 1,
            limit: tableParams.pagination?.pageSize || 5,
        }))
    }, [tableParams.pagination?.current, tableParams.pagination?.pageSize])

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

    return (
        <div className='min-h-40'>
            {
                students?.length ?
                    <Table<DataType>
                        className={`dark-ant-table ${!students.length ? 'pb-4' : ''}`}
                        columns={columns}
                        rowKey={(record) => record.id}
                        dataSource={students}
                        loading={isStudentsLoading}
                        size="small"
                        pagination={{
                            current: tableParams.pagination?.current,
                            pageSize: tableParams.pagination?.pageSize,
                            total: studentsPagination?.total || 0,
                            showSizeChanger: true,
                            pageSizeOptions: [5, 10, 20, 50],
                            showTotal: (total, range) =>
                                `${range[0]}-${range[1]} of ${total} students`,
                        }}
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