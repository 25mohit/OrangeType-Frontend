// src/slices/notificationSlice.ts
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface NotificationState {
  message: string;
  description?: string;
  type: "success" | "error" | "info" | "warning";
  placement: "topLeft" | "topRight" | "bottomLeft" | "bottomRight";
  visible: boolean;
  duration: number;
}

const initialState: NotificationState = {
  message: "",
  description: "",
  type: "info",
  placement: "topRight",
  visible: false,
  duration: 3,
};

const notificationSlice = createSlice({
  name: "notification",
  initialState,
  reducers: {
    showNotification: (
      state,
      action: PayloadAction<{
        message: string;
        description?: string;
        type?: NotificationState["type"];
        placement?: NotificationState["placement"];
        duration?: NotificationState["duration"];
      }>
    ) => {
      state.message = action.payload.message;
      state.description = action.payload.description || "";
      state.type = action.payload.type || "info";
      state.placement = action.payload.placement || "topRight";
      state.visible = true;
      state.duration = action.payload.duration || 3;
    },
    clearNotification: (state) => {
      state.visible = false;
      state.message = "";
      state.description = "";
    },
  },
});

export const { showNotification, clearNotification } = notificationSlice.actions;
export default notificationSlice.reducer;
