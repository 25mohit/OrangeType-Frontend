"use client";
import React, { useState } from "react";
import { Button, Upload, Table, Select, message } from "antd";
import type { UploadProps } from "antd";
import { InboxOutlined } from "@ant-design/icons";
import Papa from "papaparse";
import * as XLSX from "xlsx";
import { useDispatch } from "react-redux";
import { AppDispatch } from "@/store/store";
import { bulkUploadMembers } from "@/slices/organizationSlice";
import ButtonField from "@/app/components/Utils/ButtonField";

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

type BulkRow = {
    key: number;
    name: string;
    email: string;
    mobile: string;
    status: "ready" | "invalid";
    statusText: string;
};

const MAX_LIMIT = 100;

const isValidEmail = (email: string) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

const isValidMobile = (mobile: string) => /^\d{10}$/.test(mobile);

const BulkUploadTab: React.FC<Props> = ({ onCancel, onSuccess }) => {
    const [role, setRole] = useState<string>("student");
    const [uploading, setUploading] = useState(false);
    const [preview, setPreview] = useState<BulkRow[]>([]);
    const [rawRows, setRawRows] = useState<any[]>([]);
    const [uploadedFileName, setUploadedFileName] = useState<string>("");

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


    const dispatch = useDispatch<AppDispatch>();

    const validateAndPreparePreview = (rows: any[]) => {
        // ✅ limit 100
        const cleanRows = rows.slice(0, MAX_LIMIT);

        const previewRows: BulkRow[] = cleanRows.map((r, idx) => {
            const name = String(r.name || r.Name || "").trim();
            const email = String(r.email || r.Email || "").trim().toLowerCase();
            const mobile = String(r.mobile || r.Mobile || "")
                .trim()
                .replace(/\D/g, "");

            // ✅ frontend validation
            let status: BulkRow["status"] = "ready";
            let statusText = "Ready";

            if (!name) {
                status = "invalid";
                statusText = "Name required";
            } else if (!email || !isValidEmail(email)) {
                status = "invalid";
                statusText = "Invalid email";
            } else if (!mobile || !isValidMobile(mobile)) {
                status = "invalid";
                statusText = "Invalid mobile";
            }

            return {
                key: idx + 1,
                name,
                email,
                mobile,
                status,
                statusText,
            };
        });

        setRawRows(cleanRows);
        setPreview(previewRows);

        const invalidCount = previewRows.filter((x) => x.status === "invalid").length;

        message.success(
            `Loaded ${previewRows.length} records (${invalidCount} invalid)`
        );
    };

    const parseCSV = async (file: File) => {
        return new Promise<any[]>((resolve, reject) => {
            Papa.parse(file, {
                header: true,
                skipEmptyLines: true,
                complete: (results) => resolve(results.data as any[]),
                error: (err) => reject(err),
            });
        });
    };

    const parseXLSX = async (file: File) => {
        const data = await file.arrayBuffer();
        const workbook = XLSX.read(data);
        const sheet = workbook.Sheets[workbook.SheetNames[0]];
        return XLSX.utils.sheet_to_json(sheet);
    };

    const uploadProps: UploadProps = {
        multiple: false,
        accept: ".csv,.xlsx",
        showUploadList: false,

        async beforeUpload(file) {
            setUploadedFileName(file.name);

            const fileName = file.name.toLowerCase();
            const isCSV = fileName.endsWith(".csv");
            const isXLSX = fileName.endsWith(".xlsx");

            if (!isCSV && !isXLSX) {
                message.error("Only CSV or XLSX file allowed.");
                return Upload.LIST_IGNORE;
            }

            try {
                const rows = isCSV ? await parseCSV(file as any) : await parseXLSX(file as any);

                if (!rows.length) {
                    message.error("File is empty.");
                    return Upload.LIST_IGNORE;
                }

                validateAndPreparePreview(rows);
            } catch (err) {
                message.error("Unable to parse file.");
            }

            // ✅ prevent auto upload
            return false;
        },
    };

    const handleUploadCreate = async () => {
        if (!preview.length) {
            message.warning("Please upload file first.");
            return;
        }

        const validRows = preview.filter((x) => x.status === "ready");

        if (!validRows.length) {
            message.error("No valid records found.");
            return;
        }

        try {
            setUploading(true);

            const members = validRows.map((r) => ({
                name: r.name,
                email: r.email,
                mobile: r.mobile,
            }));

            // ✅ call API
            const res = await dispatch(
                bulkUploadMembers({ role: role as "student" | "teacher", members })
            ).unwrap();

            // res should contain duplicates if any
            // if (res?.duplicates?.length) {
            //     message.warning(
            //         `Created ${res.createdCount}. Duplicates: ${res.duplicates.length}`
            //     );
            // } else {
            //     message.success(`Created ${res.createdCount} ${role}s successfully`);
            // }

            onSuccess?.();
        } catch (err: any) {
            message.error(err || "Bulk upload failed");
        } finally {
            setUploading(false);
        }
    };

    const handleClear = () => {
        setPreview([]);
        setRawRows([]);
        setUploadedFileName("");
        message.info("Cleared preview");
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
                    onChange={(val) => setRole(val)}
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
                <p className="text-gray-400 text-sm">Max 100 {role}s at a time</p>
                <p className="text-gray-500 text-xs mt-1">Supported: .csv or .xlsx</p>
            </Upload.Dragger>

            {/* Preview Table */}
            {preview?.length && <div className="mt-5">
                <div className="flex items-center justify-between">
                    <p className="text-gray-300 font-semibold mb-2">Preview</p>
                    <div className="flex gap-3">
                        <span className="text-primary font-bold cursor-pointer" onClick={handleClear}>Clear</span>
                        <span className="text-gray-400 text-sm">
                            {uploadedFileName ? uploadedFileName : "No file selected"}
                        </span>
                    </div>
                </div>

                <Table
                    rowKey="key"
                    columns={columns as any}
                    dataSource={preview}
                    size="middle"
                    pagination={{
                        pageSize: 10,
                        showSizeChanger: false, // optional (hide pageSize dropdown)
                    }}
                    className="dark-ant-table"
                />
            </div>}

            {/* Footer Actions */}
            <div className="flex items-center justify-end gap-3 pt-4">
                <ButtonField onClick={onCancel} outlined label="Cancel" />
                <ButtonField
                    onClick={handleUploadCreate}
                    loading={uploading}
                    // className="!bg-green-600 hover:!bg-green-500"
                    label="Upload & Create"
                />
            </div>
        </div>
    );
};

export default BulkUploadTab;
