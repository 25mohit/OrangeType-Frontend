import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import { RootState } from "../store/store";
import axiosInstance from "../lib/axios";
import Cookies from "js-cookie";
import { decryptData, encryptData } from "@/lib/encryption.server";
// Types

interface UserState {
    isLoading: boolean;
    isAchiveLoading: boolean;
    isError: boolean;
    userError: string | null;
    userProfile: any | null;
    userAchiveError: string | null;
    userAchivements: any | null;
}

const initialState: UserState = {
    isLoading: false,
    isAchiveLoading: false,
    isError: false,
    userError: null,
    userProfile: null,
    userAchiveError: null,
    userAchivements: null,
};


// Get User Profile
export const getUserProfile = createAsyncThunk(
    "user/getUserProfile",
    async (username: string, thunkAPI) => {
        try {
            const res = await axiosInstance.get(`/api/profile/${username}`);
            console.log('res', res);
            
            return await decryptData(res.data);
        } catch (error: any) {
            return thunkAPI.rejectWithValue(error.response?.data?.message || "Unable to fetch user profile");
        }
    }
);

// Get User Achievements
export const getUserAchivements = createAsyncThunk(
    "user/getUserAchivements",
    async (username: string, thunkAPI) => {
        try {
            const res = await axiosInstance.get(`/api/profile/${username}/achievements`);
            console.log('res', res);
            
            return await decryptData(res.data);
        } catch (error: any) {
            return thunkAPI.rejectWithValue(error.response?.data?.message || "Unable to fetch user profile");
        }
    }
);

// Slice
const userSlice = createSlice({
    name: "user",
    initialState,
    reducers: {},
    extraReducers: (builder) => {

        // User Profile
        builder.addCase(getUserProfile.pending, (state) => {
            state.isLoading = true;
            state.isError = false;
        });
        builder.addCase(getUserProfile.fulfilled, (state, action: PayloadAction<any>) => {
            state.isLoading = false;
            state.userProfile = action.payload.profile;
        });
        builder.addCase(getUserProfile.rejected, (state, action) => {
            state.isLoading = false;
            state.isError = true;
            state.userError = action.payload as string;
        })

        // User Achievements
        builder.addCase(getUserAchivements.pending, (state) => {
            state.isAchiveLoading = true;
            state.isError = false;
        });
        builder.addCase(getUserAchivements.fulfilled, (state, action: PayloadAction<any>) => {
            state.isAchiveLoading = false;
            state.userAchivements = action.payload;
        });
        builder.addCase(getUserAchivements.rejected, (state, action) => {
            state.isAchiveLoading = false;
            state.isError = true;
            state.userAchiveError = action.payload as string;
        })
    }
})

export default userSlice.reducer;
export const selectUser = (state: RootState) => state.user