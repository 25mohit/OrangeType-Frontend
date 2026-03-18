"use client";
import React, { useEffect, useState } from "react";
import { Button, Form, Input, Select } from "antd";
import { LockOutlined, MailOutlined, NumberOutlined, UserOutlined } from "@ant-design/icons";
import ButtonField from "@/app/components/Utils/ButtonField";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/store/store";
import { showNotification } from "@/slices/notificationSlice";
import { createStudent, createTeacher, resetMemberState } from "@/slices/organizationSlice";

type Props = {
    onCancel: () => void;
    onSuccess?: () => void;
};

const roleOptions = [
    { label: "Student", value: "student" },
    { label: "Teacher", value: "teacher" },
    { label: "Admin", value: "admin", disabled: true },
];

const AddNewMemberTab: React.FC<Props> = ({ onCancel, onSuccess }) => {

    const [form] = Form.useForm();
    const role = Form.useWatch("role", form);

    // const role = 'student'

    const dispatch = useDispatch<AppDispatch>();

    const { isMemberLoading, member, memberError } = useSelector((state: RootState) => state.organization);

    // ✅ handle API response
    useEffect(() => {
        if (member && Object.keys(member).length > 0 && member.success) {
            dispatch(
                showNotification({
                    message: member.message || "Member created successfully",
                    type: "success",
                    placement: "bottomRight",
                })
            );

            form.resetFields();
            dispatch(resetMemberState());
            onSuccess?.();
        }

        if (memberError) {
            dispatch(
                showNotification({
                    message: memberError || "Failed to add member",
                    type: "error",
                    placement: "bottomRight",
                })
            );
            dispatch(resetMemberState());
        }
    }, [member, memberError]);

    // ✅ Submit handler
    const onFinish = (values: any) => {
        const payload = {
            name: values.name.trim(),
            email: values.email.trim().toLowerCase(),
            message: values.message?.trim() || "",
            admissionNo: "",
            className: "",
            batch: "",
            password: values.password?.trim(),
        };

        console.log(values)

        // ✅ Optional fields: send only if user filled
        if (values.admissionNo?.trim()) payload.admissionNo = values.admissionNo.trim();
        if (values.className?.trim()) payload.className = values.className.trim();
        if (values.batch?.trim()) payload.batch = values.batch.trim();
        if (values.password?.trim()) payload.password = values.password.trim();

        // if (values.role === "student") {
            dispatch(createStudent(payload));
            return;
        // }

        // if (values.role === "teacher") {
        //     dispatch(createTeacher(payload));
        //     return;
        // }

        // if someday admin enabled
        // dispatch(
        //     showNotification({
        //         message: "Admin creation not enabled yet",
        //         type: "warning",
        //         placement: "bottomRight",
        //     })
        // );
    };
    return (
        <div className="pt-2">
            <Form form={form} layout="vertical" onFinish={onFinish} initialValues={{
                // role: "student",
                name: "",
                email: "",
                message: "",
                admissionNo: "",
                className: "",
                batch: "",
                password: "",
            }}>
                {/* <Form.Item
                    label={<span className="text-gray-300">Select Role</span>}
                    name="role"
                    rules={[{ required: true, message: "Role is required" }]}
                    initialValue="student"
                >
                    <Select
                        size="large"
                        options={roleOptions}
                        className="dark-select"
                        dropdownClassName="dark-select-dropdown"
                    />
                </Form.Item> */}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Form.Item
                        label={<span className="text-gray-300">Name</span>}
                        name="name"
                        rules={[{ required: true, message: "Name is required" }]}
                    >
                        <Input
                            size="large"
                            prefix={<UserOutlined className="text-gray-500" />}
                            placeholder="Student name"
                            className="dark-input"
                        />
                    </Form.Item>

                    <Form.Item
                        label={<span className="text-gray-300">Email</span>}
                        name="email"
                        rules={[
                            { required: true, message: "Email is required" },
                            { type: "email", message: "Please enter a valid email" },
                        ]}
                    >
                        <Input
                            size="large"
                            prefix={<MailOutlined className="text-gray-500" />}
                            placeholder="member@example.com"
                            className="dark-input"
                        />
                    </Form.Item>
                </div>

                {/* ✅ Student optional fields */}
                {/* {role === "student" && ( */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {/* admissionNo */}
                        <Form.Item
                            label={<span className="text-gray-300">Admission No (Optional)</span>}
                            name="admissionNo"
                            rules={[
                                {
                                    validator: (_, value) => {
                                        if (!value) return Promise.resolve();
                                        if (value.trim().length < 2)
                                            return Promise.reject(new Error("Admission No must be at least 2 characters"));
                                        return Promise.resolve();
                                    },
                                },
                            ]}
                        >
                            <Input
                                size="large"
                                prefix={<NumberOutlined className="text-gray-500" />}
                                placeholder="e.g. ADM-1024"
                                className="dark-input"
                            />
                        </Form.Item>

                        {/* className */}
                        <Form.Item
                            label={<span className="text-gray-300">Class (Optional)</span>}
                            name="className"
                            rules={[
                                {
                                    validator: (_, value) => {
                                        if (!value) return Promise.resolve();
                                        if (!value.trim())
                                            return Promise.reject(new Error("Class cannot be empty spaces"));
                                        return Promise.resolve();
                                    },
                                },
                            ]}
                        >
                            <Input
                                size="large"
                                placeholder="e.g. 10th A"
                                className="dark-input"
                            />
                        </Form.Item>

                        {/* batch */}
                        <Form.Item
                            label={<span className="text-gray-300">Batch (Optional)</span>}
                            name="batch"
                            rules={[
                                {
                                    validator: (_, value) => {
                                        if (!value) return Promise.resolve();
                                        if (!value.trim())
                                            return Promise.reject(new Error("Batch cannot be empty spaces"));
                                        return Promise.resolve();
                                    },
                                },
                            ]}
                        >
                            <Input size="large" placeholder="e.g. 2025-26" className="dark-input" />
                        </Form.Item>

                    </div>
                {/* )} */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* password */}
                    <Form.Item
                        label={<span className="text-gray-300">Password</span>}
                        name="password"
                        rules={[
                            { required: true, message: "Password is required" },
                            { min: 6, message: "Password must be at least 6 characters" },
                            {
                                validator: (_, value) => {
                                    if (!value) return Promise.resolve();
                                    if (!value.trim()) return Promise.reject(new Error("Password cannot be empty spaces"));
                                    return Promise.resolve();
                                },
                            },
                        ]}
                    >
                        <Input.Password
                            size="large"
                            prefix={<LockOutlined className="text-gray-500" />}
                            placeholder="Set student password"
                            className="dark-input"
                        />
                    </Form.Item>
                </div>
                <Form.Item
                    label={<span className="text-gray-300">Message (Optional)</span>}
                    name="message"
                >
                    <Input.TextArea
                        rows={4}
                        className="dark-textarea"
                        placeholder={`Include a message (e.g. Welcome to our organization!)`}
                    />
                </Form.Item>

                <div className="flex items-center justify-end gap-3 pt-2">
                    <ButtonField label="Cancel" onClick={onCancel} outlined disabled={isMemberLoading} />
                    <ButtonField label="Add Member" type="submit" loading={isMemberLoading} disabled={isMemberLoading} />
                </div>
            </Form >
        </div >
    );
};

export default AddNewMemberTab;
