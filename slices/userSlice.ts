import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import { RootState } from "../store/store";
import axiosInstance from "../lib/axios";
import Cookies from "js-cookie";
import { decryptData, encryptData } from "@/lib/encryption.server";
// Types

interface AuthState {
    isLoading: boolean;
    isError: boolean;
    errorMessage: string | null;
    userProfile: any | null;
}

const initialState: AuthState = {
    isLoading: false,
    isError: false,
    errorMessage: null,
    userProfile: null,
};


// Async Thunks
export const getUserProfile = createAsyncThunk(
    "auth/user",
    async (username: string, thunkAPI) => {
        try {
            const res = await axiosInstance.get(`/api/profile/${username}`);
            return await decryptData(res.data);
        } catch (error: any) {
            return thunkAPI.rejectWithValue(error.response?.data?.message || "Register failed");
        }
    }
);


// Slice
const userSlice = createSlice({
    name: "user",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        // Register
        builder.addCase(getUserProfile.pending, (state) => {
            state.isLoading = true;
            state.isError = false;
        });
        builder.addCase(getUserProfile.fulfilled, (state, action: PayloadAction<any>) => {
            state.isLoading = false;
            state.userProfile = action.payload;
        });
        builder.addCase(getUserProfile.rejected, (state, action) => {
            state.isLoading = false;
            state.isError = true;
            state.errorMessage = action.payload as string;
        })
    }
})

export default userSlice.reducer;
export const selectUser = (state: RootState) => state.user