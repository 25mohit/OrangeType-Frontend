import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import { RootState } from "../store/store";
import axiosInstance from "../lib/axios";
import { decryptData } from "@/lib/encryption.server";
// Types

interface DecryptedError {
    message?: string
}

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

    isMemberLoading: boolean,
    member: any | null,
    memberError: any | null,

    studentsPagination: any | null,
    teachersPagination: any | null,

    isBulkUploadLoading: boolean,
    bulkUploadRes: any | null,
    bulkUploadError: any | null,

    isStudentsWithProgressLoading: boolean,
    studentsWithProgress: any | null,
    studentsWithProgressError: any | null,
    studentsWithProgressPagination: any | null,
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

    isMemberLoading: false,
    member: null,
    memberError: null,

    studentsPagination: null,
    teachersPagination: null,

    isBulkUploadLoading: false,
    bulkUploadRes: null,
    bulkUploadError: null,

    isStudentsWithProgressLoading: false,
    studentsWithProgress: null,
    studentsWithProgressError: null,
    studentsWithProgressPagination: null,
};

// Register Organization
export const registerOrganization = createAsyncThunk(
    "user/registerOrganization",
    async (data: any, thunkAPI) => {
        try {
            const res = await axiosInstance.post(`/api/org/auth/register`, data);

            return await decryptData(res.data);
        } catch (error: any) {
            console.log('error', error)
            const decrypt = await decryptData<DecryptedError>(error.response.data)
            console.log('decrypt', decrypt)
            return thunkAPI.rejectWithValue(decrypt?.message || "Unable to register organization");
        }
    }
);

// Get Organization Detail
export const getOrganizationDetail = createAsyncThunk(
    "organization/getOrganizationDetail",
    async (_, thunkAPI) => {
        try {
            const res = await axiosInstance.get(`/api/org/auth/me`);
            return await decryptData(res.data);
        }
        catch (error: any) {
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
            return await decryptData(res.data);
        }
        catch (error: any) {
            return thunkAPI.rejectWithValue(error.response?.data?.message || "Unable to get dashboard overview");
        }
    }
);

// Get All Students
export const getAllStudents = createAsyncThunk(
    "organization/getAllStudents",
    async ({ page = 1, limit = 5 }: { page?: number; limit?: number }, thunkAPI) => {
        try {
            const res = await axiosInstance.get(`/api/org/dashboard/students?page=${page}&limit=${limit}`);
            return await decryptData(res.data);
        }
        catch (error: any) {
            return thunkAPI.rejectWithValue(error.response?.data?.message || "Unable to get all students");
        }
    }
);

//Get All Teachers
export const getAllTeachers = createAsyncThunk(
    "organization/getAllTeachers",
    async ({ page = 1, limit = 5 }: { page?: number; limit?: number }, thunkAPI) => {
        try {
            const res = await axiosInstance.get(`/api/org/dashboard/teachers?page=${page}&limit=${limit}`);
            return await decryptData(res.data);
        }
        catch (error: any) {
            return thunkAPI.rejectWithValue(error.response?.data?.message || "Unable to get all teachers");
        }
    }
);

// Create Student
export const createStudent = createAsyncThunk(
    "organization/createStudent",
    async (data: any, thunkAPI) => {
        try {
            const res = await axiosInstance.post(`/api/org/dashboard/students`, data);

            return await decryptData(res.data);
        }
        catch (error: any) {
            const decrypt = await decryptData<DecryptedError>(error.response.data)
            return thunkAPI.rejectWithValue(decrypt?.message || "Unable to create student");
        }
    }
);

// Create Teacher
export const createTeacher = createAsyncThunk(
    "organization/createTeacher",
    async (data: any, thunkAPI) => {
        try {
            const res = await axiosInstance.post(`/api/org/dashboard/teachers`, data);

            const decrypted = await decryptData(res.data);

            thunkAPI.dispatch(getDashboardOverview());

            return decrypted;
        } catch (error: any) {
            const decrypt = await decryptData<DecryptedError>(error.response.data)
            return thunkAPI.rejectWithValue(decrypt?.message || "Unable to create teacher");
        }
    }
);

// Bulk Upload Members
export const bulkUploadMembers = createAsyncThunk(
    "organization/bulkUploadMembers",
    async (
        data: { role: "student" | "teacher"; members: any[] },
        thunkAPI
    ) => {
        try {
            const res = await axiosInstance.post(
                `/api/org/dashboard/bulk-upload`,
                data
            );

            const decrypted = await decryptData(res.data);

            thunkAPI.dispatch(getDashboardOverview());

            return decrypted;
        } catch (error: any) {
            const decrypt = await decryptData<DecryptedError>(error.response.data);
            return thunkAPI.rejectWithValue(
                decrypt?.message || "Unable to bulk upload members"
            );
        }
    }
);

//Get Students with Progress / Stats
export const getStudentsWithProgress = createAsyncThunk(
    "organization/getStudentsWithProgress",
    async ({ page = 1, limit = 5, search = "" }: { page?: number; limit?: number; search?: string }, thunkAPI) => {
        try {
            const res = await axiosInstance.get(`/api/student/list-with-stats?page=${page}&limit=${limit}&search=${search}`);

            return await decryptData(res.data);
        }
        catch (error: any) {
            return thunkAPI.rejectWithValue(error.response?.data?.message || "Unable to get students with progress");
        }
    }
);

// Slice
const organizationSlice = createSlice({
    name: "organization",
    initialState,
    reducers: {
        resetMemberState: (state) => {
            state.member = null;
            state.memberError = null;
            state.isMemberLoading = false;
            state.bulkUploadRes = null;
        },
        resetOrganizationState: (state) => {
            state.organizationError = null;
            state.organizationRes = null;
            state.isorganizationLoading = false;
        },
    },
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
            state.studentsPagination = action.payload?.pagination || state.studentsPagination;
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
            state.teachersPagination = action.payload?.pagination || state.teachersPagination;
        });
        builder.addCase(getAllTeachers.rejected, (state, action) => {
            state.isTeachersLoading = false;
            state.teachersError = action.payload as string;
        });

        // Create Student
        builder.addCase(createStudent.pending, (state) => {
            state.isMemberLoading = true;
        });
        builder.addCase(createStudent.fulfilled, (state, action: PayloadAction<any>) => {
            state.isMemberLoading = false;
            state.member = action.payload;
        });
        builder.addCase(createStudent.rejected, (state, action) => {
            state.isMemberLoading = false;
            state.memberError = action.payload as string;
        });

        // Create Teacher
        builder.addCase(createTeacher.pending, (state) => {
            state.isMemberLoading = true;
        });
        builder.addCase(createTeacher.fulfilled, (state, action: PayloadAction<any>) => {
            state.isMemberLoading = false;
            state.member = action.payload;
        });
        builder.addCase(createTeacher.rejected, (state, action) => {
            state.isMemberLoading = false;
            state.memberError = action.payload as string;
        });

        // Bulk Upload Members
        builder.addCase(bulkUploadMembers.pending, (state) => {
            state.isBulkUploadLoading = true;
        });
        builder.addCase(bulkUploadMembers.fulfilled, (state, action: PayloadAction<any>) => {
            state.isBulkUploadLoading = false;
            state.bulkUploadRes = action.payload;
        });
        builder.addCase(bulkUploadMembers.rejected, (state, action) => {
            state.isBulkUploadLoading = false;
            state.memberError = action.payload as string;
        });

        // Get Students with Progress
        builder.addCase(getStudentsWithProgress.pending, (state) => {
            state.isStudentsWithProgressLoading = true;
        });
        builder.addCase(getStudentsWithProgress.fulfilled, (state, action: PayloadAction<any>) => {
            state.isStudentsWithProgressLoading = false;
            state.studentsWithProgress = action.payload.data;
            state.studentsWithProgressPagination = action.payload?.pagination || state.studentsWithProgressPagination;
        });
        builder.addCase(getStudentsWithProgress.rejected, (state, action) => {
            state.isStudentsWithProgressLoading = false;
            state.studentsWithProgressError = action.payload as string;
        });

    }
})

export const { resetMemberState, resetOrganizationState } = organizationSlice.actions;
export default organizationSlice.reducer;
export const selectorganization = (state: RootState) => state.organization