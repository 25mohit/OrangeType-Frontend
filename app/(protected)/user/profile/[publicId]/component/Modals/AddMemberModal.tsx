"use client";
import React from "react";
import { Modal, Tabs } from "antd";
import { UserAddOutlined, UploadOutlined } from "@ant-design/icons";
import AddNewMemberTab from "./Tabs/AddNewMemberTab";
import BulkUploadTab from "./Tabs/BulkUploadTab";

type AddMemberModalProps = {
    open: boolean;
    onClose: () => void;
    onSuccess?: () => void; // optional: refresh list
};

const AddMemberModal: React.FC<AddMemberModalProps> = ({
    open,
    onClose,
    onSuccess,
}) => {
    return (
        <Modal
            open={open}
            onCancel={onClose}
            footer={null}
            width={720}
            centered
            // destroyOnClose
            title={null}
            rootClassName="org-add-member-modal"
        >
            {/* Header */}
            <div className="flex items-center justify-between pb-4 border-b border-gray-700">
                <div className="flex items-center gap-2">
                    <div className="w-9 h-9 rounded-lg bg-success/70 flex items-center justify-center">
                        <UserAddOutlined className="text-lg" />
                    </div>
                    <div className="flex flex-col leading-tight">
                        <h2 className="text-lg font-semibold text-white">Add New Member</h2>
                        <p className="text-xs text-gray-400">
                            Invite students/teachers and assign roles
                        </p>
                    </div>
                </div>
            </div>

            {/* Tabs */}
            <div className="pt-4">
                <Tabs className="custom-org-tabs" 
                    defaultActiveKey="single"
                    items={[
                        {
                            key: "single",
                            label: (
                                <span className="flex items-center gap-2">
                                    <UserAddOutlined />
                                    Add Member
                                </span>
                            ),
                            children: (
                                <AddNewMemberTab
                                    onCancel={onClose}
                                    onSuccess={() => {
                                        onSuccess?.();
                                        onClose();
                                    }}
                                />
                            ),
                        },
                        {
                            key: "bulk",
                            label: (
                                <span className="flex items-center gap-2">
                                    <UploadOutlined />
                                    Bulk Upload
                                </span>
                            ),
                            children: (
                                <BulkUploadTab
                                    onCancel={onClose}
                                    onSuccess={() => {
                                        onSuccess?.();
                                        onClose();
                                    }}
                                />
                            ),
                        },
                    ]}
                />
            </div>
        </Modal>
    );
};

export default AddMemberModal;
