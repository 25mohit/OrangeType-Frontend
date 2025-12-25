import axiosInstance from '@/lib/axios'
import { decryptData } from '@/lib/encryption.server'
import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit'


interface TestResultsResponse {
    data: any[];
    pagination: {
        total: number;
        page: number;
        limit: number;
        totalPages: number;
    };
}
interface TestState {


    /* save API */
    saveLoading: boolean
    isError: boolean
    saveError: string | null
    testSaveRes: any | null

    /* 🔹 get test results */
    resultsLoading: boolean
    resultsError: string | null
    testResults: any | null
    pagination: any | null
}

const initialState: TestState = {
    saveLoading: false,
    isError: false,
    saveError: null,
    testSaveRes: null,


    /* 🔹 get results */
    resultsLoading: false,
    resultsError: null,
    testResults: [],
    pagination: null,

}


// Save Test
export const saveTestResult = createAsyncThunk(
    "auth/test-save",
    async (data: any, thunkAPI) => {
        try {
            const res = await axiosInstance.post("/api/test", data);
            return await decryptData(res.data);
        } catch (error: any) {
            return thunkAPI.rejectWithValue(error.response?.data?.message || "Register failed");
        }
    }
);

// Get Paginated Test Results
export const getTestResults = createAsyncThunk<TestResultsResponse, { page?: number; limit?: number }>(
    'test/get-results',
    async (params, thunkAPI) => {
        try {
            const { page = 1, limit = 10 } = params || {}

            const res = await axiosInstance.get('/api/test', {
                params: { page, limit },
            })


            const data = decryptData<TestResultsResponse>(res.data)

            // ✅ IMPORTANT GUARD
            if (!data) {
                return thunkAPI.rejectWithValue('Invalid response from server')
            }

            return data
        } catch (error: any) {
            return thunkAPI.rejectWithValue(
                error.response?.data?.message || 'Failed to fetch test results'
            )
        }
    }
)


const testThunk = createSlice({
    name: 'test-thunk',
    initialState,
    reducers: {},

    extraReducers: (builder) => {
        // Register
        builder.addCase(saveTestResult.pending, (state) => {
            state.saveLoading = true;
            state.isError = false;
        });
        builder.addCase(saveTestResult.fulfilled, (state, action: PayloadAction<any>) => {
            state.saveLoading = false;
            state.testSaveRes = action.payload;
        });
        builder.addCase(saveTestResult.rejected, (state, action) => {
            state.saveLoading = false;
            state.isError = true;
            state.saveError = action.payload as string;
        });


        /* ================= GET TEST RESULTS ================= */
        builder
            .addCase(getTestResults.pending, (state) => {
                state.resultsLoading = true
                state.resultsError = null
            })
            .addCase(getTestResults.fulfilled, (state, action) => {
                state.resultsLoading = false
                state.testResults = action.payload?.data || []
                state.pagination = action.payload?.pagination || null
            })
            .addCase(getTestResults.rejected, (state, action) => {
                state.resultsLoading = false
                state.resultsError = action.payload as string
            })
    }
})

export default testThunk.reducer