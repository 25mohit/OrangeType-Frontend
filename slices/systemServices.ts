import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import { RootState } from "../store/store";
import axiosInstance from "../lib/axios";
import { decryptData } from "@/lib/encryption.server";

interface systemServicesState {
}

const initialState: systemServicesState = {
};

// System Info
export const checkSystemHealth = createAsyncThunk(
    "system/save-health-check",
    async (_,
        thunkAPI
    ) => {
        try {
            const res = await axiosInstance.post(`/api/health-check/v1`, {});

            return await decryptData(res.data);
        } catch (error: any) {
            return thunkAPI.rejectWithValue(error.response?.data?.message || "Unable to check health");
        }
    }
);

// Slice
const systemServiceSlice = createSlice({
    name: "systemServices",
    initialState,
    reducers: {},
    extraReducers: (builder) => {}
})

export default systemServiceSlice.reducer;
export const selectSystemServices = (state: RootState) => state.system