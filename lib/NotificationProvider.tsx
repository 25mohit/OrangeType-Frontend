"use client";

import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { RootState, AppDispatch } from "@/store/store";
import { notification } from "antd";
import { clearNotification } from "@/slices/notificationSlice";

const NotificationProvider = () => {
    const dispatch = useDispatch<AppDispatch>();
    const { message, description, type, placement, visible, duration } = useSelector(
        (state: RootState) => state.notification
    );

    const [api, contextHolder] = notification.useNotification();

    useEffect(() => {
        if (visible) {
            api[type]({
                title: message,
                description,
                placement,
                duration,
            });
            dispatch(clearNotification());
        }
    }, [visible, message, description, type, placement, api, dispatch]);

    return <>{contextHolder}</>;
};

export default NotificationProvider;
