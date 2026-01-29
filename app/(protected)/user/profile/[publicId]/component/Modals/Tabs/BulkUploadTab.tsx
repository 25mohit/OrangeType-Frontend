"use client";
import React, { useState } from "react";
import { Button, Upload, Table, Select, message } from "antd";
import type { UploadProps } from "antd";
import { InboxOutlined } from "@ant-design/icons";

type Props = {
    onCancel: () => void;
    onSuccess?: () => void;
};

type RowType = {
    key: number;
    name: string;
    email: string;
    mobile?: string;
    status: "ready" | "invalid" | "duplicate";
    statusText: string;
};

const roleOptions = [
    { label: "Student", value: "student" },
    { label: "Teacher", value: "teacher" },
];

const BulkUploadTab: React.FC<Props> = ({ onCancel, onSuccess }) => {
    const [role, setRole] = useState<string>("student");
    const [uploading, setUploading] = useState(false);

    // demo preview data (replace by parsed CSV)
    const [preview, setPreview] = useState<RowType[]>([
        {
            key: 1,
            name: "Rahul Kumar",
            email: "rahul.kumar@example.com",
            mobile: "9999999999",
            status: "ready",
            statusText: "Ready",
        },
        {
            key: 2,
            name: "Aman Sharma",
            email: "aman_sharma_invalid_email",
            mobile: "8888888888",
            status: "invalid",
            statusText: "Invalid email",
        },
        {
            key: 3,
            name: "Neha Patel",
            email: "neha.patel@example.com",
            mobile: "7777777777",
            status: "duplicate",
            statusText: "Username already exists",
        },
    ]);

    const columns = [
        { title: "Row", dataIndex: "key", key: "key", width: 60 },
        { title: "Name", dataIndex: "name", key: "name" },
        { title: "Email", dataIndex: "email", key: "email" },
        { title: "Mobile", dataIndex: "mobile", key: "mobile" },
        {
            title: "Status",
            dataIndex: "statusText",
            key: "statusText",
            render: (value: string, row: RowType) => {
                const color =
                    row.status === "ready"
                        ? "text-green-400"
                        : row.status === "invalid"
                            ? "text-red-400"
                            : "text-orange-400";

                return <span className={`font-medium ${color}`}>{value}</span>;
            },
        },
    ];

    const uploadProps: UploadProps = {
        name: "file",
        multiple: false,
        accept: ".csv,.xlsx",
        showUploadList: false,

        beforeUpload(file) {
            const allowed =
                file.type.includes("csv") ||
                file.name.toLowerCase().endsWith(".csv") ||
                file.name.toLowerCase().endsWith(".xlsx");

            if (!allowed) {
                message.error("Only CSV or XLSX file allowed.");
                return Upload.LIST_IGNORE;
            }

            // ✅ Here you can parse file using papaparse/exceljs
            // For now just show success
            message.success(`Loaded file: ${file.name}`);

            // prevent auto upload (we handle manually)
            return false;
        },
    };

    const handleUploadCreate = async () => {
        try {
            setUploading(true);

            // ✅ Call backend bulk create API
            // await dispatch(createBulkMembers({ role, members: parsedRows }))

            message.success("Bulk upload processed successfully!");
            onSuccess?.();
        } finally {
            setUploading(false);
        }
    };

    return (
        <div className="pt-2">
            {/* Role selector */}
            <div className="mb-4">
                <p className="text-gray-300 text-sm mb-2">Select Role</p>
                <Select
                    value={role}
                    size="large"
                    options={roleOptions}
                    className="w-full dark-select"
                    dropdownClassName="dark-select-dropdown"
                    onChange={setRole}
                />
            </div>

            {/* Upload drop area */}
            <Upload.Dragger {...uploadProps} className="dark-dragger">
                <p className="ant-upload-drag-icon">
                    <InboxOutlined className="text-green-400" />
                </p>
                <p className="text-white font-semibold">
                    Drop CSV/XLSX here or <span className="text-primary">Browse</span>
                </p>
                <p className="text-gray-400 text-sm">Max 500 students at a time</p>
                <p className="text-gray-500 text-xs mt-1">Supported: .csv or .xlsx</p>
            </Upload.Dragger>

            {/* Preview Table */}
            <div className="mt-5">
                <p className="text-gray-300 font-semibold mb-2">Preview</p>

                <Table
                    columns={columns as any}
                    dataSource={preview}
                    pagination={false}
                    size="middle"
                    className="dark-ant-table"
                />
            </div>

            {/* Footer Actions */}
            <div className="flex items-center justify-end gap-3 pt-4">
                <Button onClick={onCancel} size="large" className="dark-btn">
                    Cancel
                </Button>

                <Button
                    onClick={handleUploadCreate}
                    loading={uploading}
                    size="large"
                    type="primary"
                    className="!bg-green-600 hover:!bg-green-500"
                >
                    Upload & Create
                </Button>
            </div>
        </div>
    );
};

export default BulkUploadTab;
