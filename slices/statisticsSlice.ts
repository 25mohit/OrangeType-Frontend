import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import { RootState } from "../store/store";
import axiosInstance from "../lib/axios";
import { decryptData } from "@/lib/encryption.server";
// Types

interface statsState {
    statistics: any | null,
    statisticsError: any | null,
    isStatisticsLoading: boolean
}

const initialState: statsState = {
    isStatisticsLoading: false,
    statisticsError: null,
    statistics: []
};

// Get User Profile
export const getStatisticsOverview = createAsyncThunk(
    "user/getStatisticsOverview",
    async (_, thunkAPI) => {
        try {
            const res = await axiosInstance.post(`/api/stats/overview`);

            return await decryptData(res.data);
        } catch (error: any) {
            return thunkAPI.rejectWithValue(error.response?.data?.message || "Unable to fetch statistics");
        }
    }
);

// Slice
const statisticsSlice = createSlice({
    name: "statistics",
    initialState,
    reducers: {},
    extraReducers: (builder) => {

        // Get Statistics List
        builder.addCase(getStatisticsOverview.pending, (state) => {
            state.isStatisticsLoading = true;
        });
        builder.addCase(getStatisticsOverview.fulfilled, (state, action: PayloadAction<any>) => {
            state.isStatisticsLoading = false;
            state.statistics = action.payload.data;
        });
        builder.addCase(getStatisticsOverview.rejected, (state, action) => {
            state.isStatisticsLoading = false;
            state.statisticsError = action.payload as string;
        });

    }
})


export default statisticsSlice.reducer;
export const selectStatistics = (state: RootState) => state.statistics