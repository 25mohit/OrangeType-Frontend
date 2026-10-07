"use client";
import React, { useEffect, useState } from "react";
import { Button, Upload, Table, Select, message } from "antd";
import type { UploadProps } from "antd";
import { InboxOutlined } from "@ant-design/icons";
import Papa from "papaparse";
import readXlsxFile from 'read-excel-file'
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/store/store";
import { bulkUploadMembers } from "@/slices/organizationSlice";
import ButtonField from "@/app/components/Utils/ButtonField";
import { showNotification } from "@/slices/notificationSlice";
import Link from "next/link";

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

// const roleOptions = [
//     { label: "Student", value: "student" },
//     { label: "Teacher", value: "teacher" },
// ];

type BulkRow = {
    key: number;
    name: string;
    email: string;
    mobile: string;
    status: "ready" | "invalid" | "duplicate";
    statusText: string;
    reason?: string;
};

const MAX_LIMIT = 100;

const isValidEmail = (email: string) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

const isValidMobile = (mobile: string) => /^\d{10}$/.test(mobile);

const BulkUploadTab: React.FC<Props> = ({ onCancel, onSuccess }) => {
    const [role, setRole] = useState<string>("student");
    const [preview, setPreview] = useState<BulkRow[]>([]);
    const [rawRows, setRawRows] = useState<any[]>([]);
    const [uploadedFileName, setUploadedFileName] = useState<string>("");

    const columns = [
        { title: "Row", dataIndex: "key", key: "key", width: 60 },
        { title: "Name", dataIndex: "name", key: "name" },
        { title: "Email", dataIndex: "email", key: "email" },
        { title: "Admission No", dataIndex: "admissionNo", key: "admissionNo" },
        { title: "Class", dataIndex: "className", key: "className" },
        { title: "Batch", dataIndex: "batch", key: "batch" },
        { title: "Mobile", dataIndex: "mobile", key: "mobile" },
        // ✅ Reason column (only visible for duplicates)
        {
            title: "Reason",
            dataIndex: "reason",
            key: "reason",
            render: (value: string, row: BulkRow) => {
                if (row.status !== "duplicate") return "-";
                return <span className="text-error font-semibold">{value}</span>;
            },
        },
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
    const { bulkUploadRes, isBulkUploadLoading, bulkUploadError } = useSelector((state: RootState) => state.organization);

    useEffect(() => {
        if (!bulkUploadRes || !bulkUploadRes.success) return;

        dispatch(
            showNotification({
                message: bulkUploadRes.message || "Bulk upload completed",
                type: "success",
                placement: "bottomRight",
            })
        );

        const createdCount = bulkUploadRes?.createdCount || 0;
        const duplicates = bulkUploadRes?.duplicates || [];

        // ✅ CASE 1: duplicates exist → show in preview table
        if (duplicates.length > 0) {
            message.destroy();

            message.warning({
                content: (
                    <div
                        onClick={() => message.destroy()}
                        className="flex items-center cursor-pointer justify-between gap-4"
                    >
                        <span>{duplicates.length} duplicates found</span>
                    </div>
                ),
                duration: 0,
            });

            const duplicateRows: BulkRow[] = duplicates.map((d: any, idx: number) => ({
                key: idx + 1,
                name: d.name,
                email: d.email,
                mobile: d.mobile,
                reason: d.reason,
                status: "duplicate",
                statusText: "Duplicate",
            }));

            setPreview(duplicateRows);
            return;
        }

        // ✅ CASE 2: createdCount > 0 and duplicates empty → close modal + clear preview
        if (createdCount > 0 && duplicates.length === 0) {
            message.destroy();

            message.success({
                content: (
                    <div className="flex items-center justify-between gap-4">
                        <span>{createdCount} {role}s created successfully</span>
                    </div>
                ),
                duration: 2,
            });

            setPreview([]);
            setRawRows([]);
            setUploadedFileName("");

            onSuccess?.(); // ✅ will close modal (since you already pass onSuccess to close)
            return;
        }

        // ✅ CASE 3: nothing created & no duplicates
        message.destroy();
        message.error({
            content: (
                <div className="flex items-center justify-between gap-4">
                    <span>Failed to create {role}s</span>
                </div>
            ),
            duration: 0,
        });
    }, [bulkUploadRes]);

    const validateAndPreparePreview = (rows: any[]) => {
        // ✅ limit 100
        const cleanRows = rows.slice(0, MAX_LIMIT);

        const previewRows: BulkRow[] = cleanRows.map((r, idx) => {
            const name = String(r.name || r.Name || "").trim();
            const email = String(r.email || r.Email || "").trim().toLowerCase();
            const mobile = String(r.mobile || r.Mobile || "")
                .trim()
                .replace(/\D/g, "");

            // ✅ NEW FIELDS
            const admissionNo = String(r.admissionNo || r.AdmissionNo || r["Admission No"] || "").trim();
            const className = String(r.className || r.ClassName || r["Class"] || "").trim();
            const batch = String(r.batch || r.Batch || "").trim();

            // ✅ frontend validation
            let status: BulkRow["status"] = "ready";
            let statusText = "Ready";

            if (!name) {
                status = "invalid";
                statusText = "Name required";
            } else if (!email || !isValidEmail(email)) {
                status = "invalid";
                statusText = "Invalid email";
            } else if ( mobile && !isValidMobile(mobile)) {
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

                admissionNo,
                className,
                batch,
                password: r.password,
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
                // One extra row lets us reject over-limit files without parsing
                // an unbounded dataset into application state.
                complete: (results) => resolve((results.data as any[]).slice(0, 101)),
                error: (err) => reject(err),
            });
        });
    };

    const parseXLSX = async (file: File) => {
        const [headerRow, ...dataRows] = await readXlsxFile(file)
        if (!headerRow) return []
        const headers = headerRow.map((value) => String(value || '').trim())
        return dataRows.slice(0, 101).map((row) => Object.fromEntries(
            headers.map((header, index) => [header, row[index] ?? ''])
        ))
    };

    const uploadProps: UploadProps = {
        multiple: false,
        accept: ".csv,.xlsx",
        showUploadList: false,

        async beforeUpload(file) {
            if (file.size > 2 * 1024 * 1024) {
                message.error("File must be 2 MB or smaller.");
                return Upload.LIST_IGNORE;
            }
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
                if (rows.length > 100) {
                    message.error("A maximum of 100 records is allowed.");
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


        const members = validRows.map((r: any) => ({
            name: r.name,
            email: r.email,
            mobile: r.mobile,
            admissionNo: r.admissionNo,
            className: r.className,

            password: r.password,  
        }));
        // // ✅ call API
        dispatch(
            bulkUploadMembers({ role: role as "student", members })
        )

        onSuccess?.();
    };

    const handleClear = () => {
        setPreview([]);
        setRawRows([]);
        setUploadedFileName("");
        message.info("Cleared preview");
    };

    return (
        <div className="pt-2 flex flex-col gap-1">
            {/* Role selector */}
            {/* <div className="mb-4">
                <p className="text-gray-300 text-sm mb-2">Select Role</p>
                <Select
                    value={role}
                    size="large"
                    options={roleOptions}
                    className="w-full dark-select"
                    dropdownClassName="dark-select-dropdown"
                    onChange={(val) => setRole(val)}
                />
            </div> */}
            <Link className="cursor-pointer capitalize" download href={`/templates/student-sample-template.xlsx`}>Download Student sample template</Link>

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
                        <span className="text-gray-400 text-sm">
                            {uploadedFileName ? uploadedFileName : "No file selected"}
                        </span>
                        <span className="text-primary font-bold cursor-pointer" onClick={handleClear}>Clear</span>
                    </div>
                </div>

                <Table
                    rowKey="key"
                    columns={columns as any}
                    dataSource={preview}
                    size="middle"
                    pagination={{
                        pageSize: 7,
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
                    loading={isBulkUploadLoading}
                    disabled={isBulkUploadLoading}
                    // className="!bg-green-600 hover:!bg-green-500"
                    label={`Upload & Create ${role.charAt(0).toUpperCase() + role.slice(1)}s`}
                />
            </div>
        </div>
    );
};

export default BulkUploadTab;
