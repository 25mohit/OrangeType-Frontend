import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import { RootState } from "../store/store";
import axiosInstance from "../lib/axios";
import { decryptData } from "@/lib/encryption.server";
// Types

interface statsState {
    statistics: any | null,
    statisticsError: any | null,
    isStatisticsLoading: boolean
    isAchivementLoading: boolean
    achivementError: any | null
    achivement: any | null

    isOrganizationStatsLoading: boolean
    organizationStats: any | null
    organizationStatsError: any | null

    isOrganizationLeaderboardLoading: boolean
    organizationLeaderboard: any | null
    organizationLeaderboardError: any | null

    isDetailedLeaderboardListLoading: boolean
    detailedLeaderboardList: any | null
    detailedLeaderboardListError: any | null

    detailedLeaderboardListPagination: any | null

    isTypingPerformanceLoading: boolean
    typingPerformance: any | null
    typingPerformanceError: any | null
}

const initialState: statsState = {
    isStatisticsLoading: false,
    statisticsError: null,
    statistics: [],
    isAchivementLoading: false,
    achivementError: null,
    achivement: [],

    isOrganizationStatsLoading: false,
    organizationStats: null,
    organizationStatsError: null,

    isOrganizationLeaderboardLoading: false,
    organizationLeaderboard: null,
    organizationLeaderboardError: null,

    isDetailedLeaderboardListLoading: false,
    detailedLeaderboardList: null,
    detailedLeaderboardListError: null,
    detailedLeaderboardListPagination: null,

    isTypingPerformanceLoading: false,
    typingPerformance: null,
    typingPerformanceError: null,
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

// Get User Typing Performance
export const getUserTypingPerformance = createAsyncThunk(
    "user/getUserTypingPerformance",
    async ({type = 'daily', metrics = 'wpm'}: {type?: string, metrics?: string}, thunkAPI) => {
        try {
            const res = await axiosInstance.get(`/api/stats/typing-performance?type=${type}&metric=${metrics}`);
            return await decryptData(res.data);
        }
        catch (error: any) {
            return thunkAPI.rejectWithValue(error.response?.data?.message || "Unable to fetch typing performance");
        }
    }
);

// Get User Profile
export const getUserAchivements = createAsyncThunk(
    "user/getUserAchivements",
    async (_, thunkAPI) => {
        try {
            const res = await axiosInstance.get(`/api/stats/achievements`);

            return await decryptData(res.data);
        } catch (error: any) {
            return thunkAPI.rejectWithValue(error.response?.data?.message || "Unable to fetch achievements");
        }
    }
);

//Get Organization Stats
export const getOrganizationStats = createAsyncThunk(
    "statistics/getOrganizationStats",
    async (_, thunkAPI) => {
        try {
            const res = await axiosInstance.get(`/api/stats/organization`);
            return await decryptData(res.data);
        }
        catch (error: any) {
            return thunkAPI.rejectWithValue(error.response?.data?.message || "Unable to fetch organization stats");
        }
    }
);

//Get Organization Leaderboard
export const getOrganizationLeaderboard = createAsyncThunk(
    "statistics/getOrganizationLeaderboard",
    async (_, thunkAPI) => {
        try {
            const res = await axiosInstance.get(`/api/stats/leaderboard`);
            return await decryptData(res.data);
        }
        catch (error: any) {
            return thunkAPI.rejectWithValue(error.response?.data?.message || "Unable to fetch organization leaderboard");
        }
    }
);

// Get Detailed Leaderboard List
export const getDetailedLeaderboardList = createAsyncThunk(
    "statistics/getDetailedLeaderboardList",
    async (params: any, thunkAPI) => {
        try {
            const query = new URLSearchParams(
                Object.entries(params || {}).reduce((acc, [key, val]) => {
                    if (val !== undefined && val !== null && val !== "") acc[key] = String(val);
                    return acc;
                }, {} as Record<string, string>)
            ).toString()
            const res = await axiosInstance.get(`/api/stats/leaderboard-detailed?${query}`);
            return await decryptData(res.data);
        }
        catch (error: any) {
            return thunkAPI.rejectWithValue(error.response?.data?.message || "Unable to fetch detailed leaderboard list");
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

        // Get Statistics List
        builder.addCase(getUserAchivements.pending, (state) => {
            state.isAchivementLoading = true;
        });
        builder.addCase(getUserAchivements.fulfilled, (state, action: PayloadAction<any>) => {
            state.isAchivementLoading = false;
            state.achivement = action.payload;
        });
        builder.addCase(getUserAchivements.rejected, (state, action) => {
            state.isAchivementLoading = false;
            state.achivementError = action.payload as string;
        });

        // Get User Typing Performance
        builder.addCase(getUserTypingPerformance.pending, (state) => {
            state.isTypingPerformanceLoading = true;
        });
        builder.addCase(getUserTypingPerformance.fulfilled, (state, action: PayloadAction<any>) => {
            state.isTypingPerformanceLoading = false;
            state.typingPerformance = action.payload;
        });
        builder.addCase(getUserTypingPerformance.rejected, (state, action) => {
            state.isTypingPerformanceLoading = false;
            state.typingPerformanceError = action.payload as string;
        });

        // Get Organization Stats
        builder.addCase(getOrganizationStats.pending, (state) => {
            state.isOrganizationStatsLoading = true;
        });
        builder.addCase(getOrganizationStats.fulfilled, (state, action: PayloadAction<any>) => {
            state.isOrganizationStatsLoading = false;
            state.organizationStats = action.payload.data;
        });
        builder.addCase(getOrganizationStats.rejected, (state, action) => {
            state.isOrganizationStatsLoading = false;
            state.organizationStatsError = action.payload as string;
        });

        // Get Organization Leaderboard
        builder.addCase(getOrganizationLeaderboard.pending, (state) => {
            state.isOrganizationLeaderboardLoading = true;
        });
        builder.addCase(getOrganizationLeaderboard.fulfilled, (state, action: PayloadAction<any>) => {
            state.isOrganizationLeaderboardLoading = false;
            state.organizationLeaderboard = action.payload.data;
        });
        builder.addCase(getOrganizationLeaderboard.rejected, (state, action) => {
            state.isOrganizationLeaderboardLoading = false;
            state.organizationLeaderboardError = action.payload as string;
        });

        // Get Detailed Leaderboard List
        builder.addCase(getDetailedLeaderboardList.pending, (state) => {
            state.isDetailedLeaderboardListLoading = true;
        });
        builder.addCase(getDetailedLeaderboardList.fulfilled, (state, action: PayloadAction<any>) => {
            state.isDetailedLeaderboardListLoading = false;
            state.detailedLeaderboardList = action.payload.data;
            state.detailedLeaderboardListPagination = action.payload.pagination;
        });
        builder.addCase(getDetailedLeaderboardList.rejected, (state, action) => {
            state.isDetailedLeaderboardListLoading = false;
            state.detailedLeaderboardListError = action.payload as string;
        });
    }
})


export default statisticsSlice.reducer;
export const selectStatistics = (state: RootState) => state.statistics