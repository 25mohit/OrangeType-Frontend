import { getAllTeachers } from '@/slices/organizationSlice';
import { AppDispatch, RootState } from '@/store/store';
import { Empty, GetProp, Table, TableProps, Tag } from 'antd'
import { ColumnsType, SorterResult } from 'antd/es/table/interface';
import moment from 'moment';
import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';

interface DataType {
    name: string;
    gender: string;
    email: string;
    id: string;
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
    },
    {
        title: 'Email',
        dataIndex: 'email',
        key: 'email',
    },
    {
        title: 'Status',
        dataIndex: 'isActive',
        key: 'isActive',
        render: (text) => {
            return <Tag variant='solid' color={text ? 'green' : 'red'}>{text ? 'Active' : 'Inactive'}</Tag>
        },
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

const TeachersTable = () => {

    const [tableParams, setTableParams] = useState<TableParams>({
        pagination: {
            current: 1,
            pageSize: 5,
        },
    });

    const dispatch = useDispatch<AppDispatch>();

    const { isTeachersLoading, teachers , teachersPagination} = useSelector((state: RootState) => state.organization);

    useEffect(() => {
        dispatch(getAllTeachers({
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
                teachers?.length ?
                    <Table<DataType>
                        className={`dark-ant-table ${!teachers.length ? 'pb-4' : ''}`}
                        columns={columns}
                        rowKey={(record) => record.id}
                        dataSource={teachers}
                        loading={isTeachersLoading}
                        onChange={handleTableChange}
                        size="small"
                        pagination={{
                            current: tableParams.pagination?.current,
                            pageSize: tableParams.pagination?.pageSize,
                            total: teachersPagination?.total || 0,
                            showSizeChanger: true,
                            pageSizeOptions: [5, 10, 20, 50],
                            showTotal: (total, range) =>
                                `${range[0]}-${range[1]} of ${total} teachers`,
                        }}
                    />
                    : (
                        <Empty description={<span style={{ color: "gray" }}>No teachers found</span>} />
                    )
            }
        </div>
    )
}

export default TeachersTable