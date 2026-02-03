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

const data = [
    {
        name: 'John Doe',
        gender: 'Male',
        email: 'john.doe@example.com',
        id: '1',
    },
    {
        name: 'Jane Doe',
        gender: 'Female',
        email: 'jane.doe@example.com',
        id: '2',
    },
    {
        name: 'Jim Doe',
        gender: 'Male',
        email: 'jim.doe@example.com',
        id: '3',
    },
    {
        name: 'Jill Doe',
        gender: 'Female',
        email: 'jill.doe@example.com',
        id: '4',
    },
    {
        name: 'Jack Doe',
        gender: 'Male',
        email: 'jack.doe@example.com',
        id: '5',
    },
    {
        name: 'Jill Doe',
        gender: 'Female',
        email: 'jill.doe@example.com',
        id: '6',
    },
    {
        name: 'Jack Doe',
        gender: 'Male',
        email: 'jack.doe@example.com',
        id: '7',
    },
]

const AllMemberTable = () => {
    const [loading, setLoading] = useState(false);

    const [tableParams, setTableParams] = useState<TableParams>({
        pagination: {
            current: 1,
            pageSize: 5,
            total: data.length, // ✅ total records
            showSizeChanger: false,
            showTotal: (total, range) => `${range[0]}-${range[1]} of ${total} items`,
        },
    });

    const handleTableChange: TableProps<DataType>['onChange'] = (
        pagination,
        filters,
        sorter
    ) => {
        const s = sorter as SorterResult<DataType>;

        setTableParams({
            pagination: {
                ...pagination,
                total: data.length, // ✅ keep total always
                showTotal: (total, range) => `${range[0]}-${range[1]} of ${total} items`,
            },
            filters,
            sortField: s.field,
            sortOrder: s.order,
        });
    };

    return (
        <div>
            <Table<DataType>
                className="dark-ant-table"
                columns={columns}
                rowKey={(record) => record.id}
                dataSource={data}
                pagination={tableParams.pagination}
                loading={loading}
                onChange={handleTableChange}
            />
        </div>
    )
}

export default AllMemberTable