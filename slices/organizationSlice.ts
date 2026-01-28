import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import { RootState } from "../store/store";
import axiosInstance from "../lib/axios";
import { decryptData } from "@/lib/encryption.server";
// Types

interface statsState {
    organizationRes: any | null,
    organizationError: any | null,
    isorganizationLoading: boolean
    isCurrentOrgLoading: boolean,
    currentOrganization: any | null,
    isDashboardOverviewLoading: boolean,
    dashboardOverview: any | null,
    dashboardOverviewError: any | null,

    isStudentsLoading: boolean,
    students: any | null,
    studentsError: any | null,

    isTeachersLoading: boolean,
    teachers: any | null,
    teachersError: any | null,
}

const initialState: statsState = {
    isorganizationLoading: false,
    organizationError: null,
    organizationRes: null,
    isCurrentOrgLoading: false,
    currentOrganization: null,
    isDashboardOverviewLoading: false,
    dashboardOverview: null,
    dashboardOverviewError: null,
    isStudentsLoading: false,
    students: null,
    studentsError: null,

    isTeachersLoading: false,
    teachers: null,
    teachersError: null,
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

// Get Organization Detail
export const getOrganizationDetail = createAsyncThunk(
    "organization/getOrganizationDetail",
    async (_, thunkAPI) => {
        try {
            const res = await axiosInstance.get(`/api/org/auth/me`);
            console.log(res)
            return await decryptData(res.data);
        }
        catch (error: any) {
            console.log(error)
            return thunkAPI.rejectWithValue(error.response?.data?.message || "Unable to get organization detail");
        }
    }
);

//Get Dashboard Overview
export const getDashboardOverview = createAsyncThunk(
    "organization/getDashboardOverview",
    async (_, thunkAPI) => {
        try {
            const res = await axiosInstance.get(`/api/org/dashboard/overview`);
            console.log(res)
            return await decryptData(res.data);
        }
        catch (error: any) {
            console.log(error)
            return thunkAPI.rejectWithValue(error.response?.data?.message || "Unable to get dashboard overview");
        }
    }
);

// Get All Students
export const getAllStudents = createAsyncThunk(
    "organization/getAllStudents",
    async (_, thunkAPI) => {
        try {
            const res = await axiosInstance.get(`/api/org/dashboard/students`);
            console.log(decryptData(res.data))
            return await decryptData(res.data);
        }
        catch (error: any) {
            console.log(error)
            return thunkAPI.rejectWithValue(error.response?.data?.message || "Unable to get all students");
        }
    }
);

//Get All Teachers
export const getAllTeachers = createAsyncThunk(
    "organization/getAllTeachers",
    async (_, thunkAPI) => {
        try {
            const res = await axiosInstance.get(`/api/org/dashboard/teachers`);
            console.log(decryptData(res.data))
            return await decryptData(res.data);
        }
        catch (error: any) {
            console.log(error)
            return thunkAPI.rejectWithValue(error.response?.data?.message || "Unable to get all teachers");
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

        // Get Organization Detail
        builder.addCase(getOrganizationDetail.pending, (state) => {
            state.isCurrentOrgLoading = true;
        });
        builder.addCase(getOrganizationDetail.fulfilled, (state, action: PayloadAction<any>) => {
            state.isCurrentOrgLoading = false;
            state.currentOrganization = action.payload.user;
        });
        builder.addCase(getOrganizationDetail.rejected, (state, action) => {
            state.isCurrentOrgLoading = false;
            state.organizationError = action.payload as string;
        });

        // Get Dashboard Overview
        builder.addCase(getDashboardOverview.pending, (state) => {
            state.isDashboardOverviewLoading = true;
        });
        builder.addCase(getDashboardOverview.fulfilled, (state, action: PayloadAction<any>) => {
            state.isDashboardOverviewLoading = false;
            state.dashboardOverview = action.payload.data;
        });
        builder.addCase(getDashboardOverview.rejected, (state, action) => {
            state.isDashboardOverviewLoading = false;
            state.dashboardOverviewError = action.payload as string;
        });

        // Get All Students
        builder.addCase(getAllStudents.pending, (state) => {
            state.isStudentsLoading = true;
        });
        builder.addCase(getAllStudents.fulfilled, (state, action: PayloadAction<any>) => {
            state.isStudentsLoading = false;
            state.students = action.payload.data;
        });
        builder.addCase(getAllStudents.rejected, (state, action) => {
            state.isStudentsLoading = false;
            state.studentsError = action.payload as string;
        });

        // Get All Teachers
        builder.addCase(getAllTeachers.pending, (state) => {
            state.isTeachersLoading = true;
        });
        builder.addCase(getAllTeachers.fulfilled, (state, action: PayloadAction<any>) => {
            state.isTeachersLoading = false;
            state.teachers = action.payload.data;
        });
        builder.addCase(getAllTeachers.rejected, (state, action) => {
            state.isTeachersLoading = false;
            state.teachersError = action.payload as string;
        });

    }
})


export default organizationSlice.reducer;
export const selectorganization = (state: RootState) => state.organization