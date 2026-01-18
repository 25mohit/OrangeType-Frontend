import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import { RootState } from "../store/store";
import axiosInstance from "../lib/axios";
import { decryptData } from "@/lib/encryption.server";

type DecryptedError = {
    message?: string
}
interface notifyInterface {
    isLoading: boolean;
    isError: boolean;
    errorMessage: string | null;
    notification: any | null;
    markAsReadLoading: boolean;
    markAsReadRes: any | null;
    markAsReadErr: string | null;
}
const initialState: notifyInterface = {
    isLoading: false,
    isError: false,
    errorMessage: null,
    notification: null,
    markAsReadLoading: false,
    markAsReadRes: null,
    markAsReadErr: null,
}

// Get Notification
export const getNotification = createAsyncThunk(
    "notify/getNotification",
    async (_, thunkAPI) => {
        try {
            const res = await axiosInstance.get("/api/notification");
            return await decryptData(res.data);
        } catch (error: any) {
            const decrypt = await decryptData<DecryptedError>(error.response.data)

            return thunkAPI.rejectWithValue(decrypt?.message || "Register failed");
        }
    }
);

// Mark as read
export const markAsRead = createAsyncThunk(
    "notify/markAsRead",
    async (notifyId: string, thunkAPI) => {
        try {
            const res = await axiosInstance.patch(`/api/notification/${notifyId}/read`);
            const decrypt = await decryptData(res.data)
            thunkAPI.dispatch(getNotification());
            return decrypt;
        } catch (error: any) {
            const decrypt = await decryptData<DecryptedError>(error.response.data)

            return thunkAPI.rejectWithValue(decrypt?.message || "Register failed");
        }
    }
);

// Slice
const notificationSlice = createSlice({
    name: "notificationAuth",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        // Register
        builder.addCase(getNotification.pending, (state) => {
            state.isLoading = true;
            state.isError = false;
        });
        builder.addCase(getNotification.fulfilled, (state, action: PayloadAction<any>) => {
            state.isLoading = false;
            state.notification = action.payload.data;
        });
        builder.addCase(getNotification.rejected, (state, action) => {
            state.isLoading = false;
            state.isError = true;
            state.errorMessage = action.payload as string;
        });

        builder.addCase(markAsRead.pending, (state) => {
            state.markAsReadLoading = true;
            state.isError = false;
        });
        builder.addCase(markAsRead.fulfilled, (state, action: PayloadAction<any>) => {
            state.markAsReadLoading = false;
            state.markAsReadRes = action.payload;
        });
        builder.addCase(markAsRead.rejected, (state, action) => {
            state.markAsReadLoading = false;
            state.isError = true;
            state.markAsReadErr = action.payload as string;
        });

    }
})


export default notificationSlice.reducer;
// Selector
export const selectAuth = (state: RootState) => state.notification;
