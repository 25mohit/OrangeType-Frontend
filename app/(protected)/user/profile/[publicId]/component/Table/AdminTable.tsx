import { GetProp, Table, TableProps } from 'antd'
import { ColumnsType, SorterResult } from 'antd/es/table/interface';
import React, { useState } from 'react'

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
        sorter: (a, b) => a.name.localeCompare(b.name),
    },
    {
        title: 'Role',
        dataIndex: 'role',
        key: 'role',
    },
    {
        title: 'Email',
        dataIndex: 'email',
        key: 'email',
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

const data: any = []

const AdminTable = () => {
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

    return (
        <div className='flex justify-center items-center h-full min-h-40'>
            <span className='text-white'>Comming Soon</span>
            {/* <Table<DataType>
                className={`dark-ant-table ${!data.length ? 'pb-4' : ''}`}
                columns={columns}
                rowKey={(record) => record.id}
                dataSource={data.length ? data : []}
                pagination={tableParams.pagination}
                loading={loading}
                onChange={handleTableChange}
            /> */}
        </div>
    )
}

export default AdminTable