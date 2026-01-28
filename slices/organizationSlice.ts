import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import { RootState } from "../store/store";
import axiosInstance from "../lib/axios";
import { decryptData } from "@/lib/encryption.server";
// Types

interface statsState {
    organizationRes: any | null,
    organizationError: any | null,
    isorganizationLoading: boolean
}

const initialState: statsState = {
    isorganizationLoading: false,
    organizationError: null,
    organizationRes: null,
};

// Register Organization
export const registerOrganization = createAsyncThunk(
    "user/registerOrganization",
    async (data: any, thunkAPI) => {
        try {
            const res = await axiosInstance.post(`/api/org/auth/register`, data);

            console.log(res)
            return await decryptData(res.data);
        } catch (error: any) {
            console.log(error)
            return thunkAPI.rejectWithValue(error.response?.data?.message || "Unable to register organization");
        }
    }
);

// Slice
const organizationSlice = createSlice({
    name: "organization",
    initialState,
    reducers: {},
    extraReducers: (builder) => {

        // Register Organization
        builder.addCase(registerOrganization.pending, (state) => {
            state.isorganizationLoading = true;
        });
        builder.addCase(registerOrganization.fulfilled, (state, action: PayloadAction<any>) => {
            state.isorganizationLoading = false;
            state.organizationRes = action.payload;
        });
        builder.addCase(registerOrganization.rejected, (state, action) => {
            state.isorganizationLoading = false;
            state.organizationError = action.payload as string;
        });


    }
})


export default organizationSlice.reducer;
export const selectorganization = (state: RootState) => state.organization