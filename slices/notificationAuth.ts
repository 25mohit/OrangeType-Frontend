import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import { RootState } from "../store/store";
import axiosInstance from "../lib/axios";
import { decryptData } from "@/lib/encryption.server";

type DecryptedError = {
    message?: string
}
interface notifyInterface{
    isLoading: boolean;
    isError: boolean;
    errorMessage: string | null;
    notification: any | null;
}
const initialState: notifyInterface = {
    isLoading: false,
    isError: false,
    errorMessage: null,
    notification: null,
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
    }
})


export default notificationSlice.reducer;
// Selector
export const selectAuth = (state: RootState) => state.notification;
