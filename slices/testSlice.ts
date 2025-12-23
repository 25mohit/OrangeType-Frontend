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
    /* test run */
    startedAt: number | null
    duration: number
    isRunning: boolean

    totalCharsServed: number
    correctChars: number
    wrongChars: number
    correctWords: number
    totalKeyPresses: number
    isCompleted: boolean

    rawWPM: number
    netWPM: number
    accuracy: number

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
    startedAt: null,
    duration: 30, // ✅ default 30s
    isRunning: false,
    isCompleted: false,

    totalCharsServed: 0,
    correctChars: 0,
    wrongChars: 0,
    correctWords: 0,
    totalKeyPresses: 0,

    rawWPM: 0,
    netWPM: 0,
    accuracy: 0,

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


const testSlice = createSlice({
    name: 'test',
    initialState,
    reducers: {
        startTest(state, action: PayloadAction<number>) {
            state.startedAt = Date.now()
            state.duration = action.payload
            state.isRunning = true
            state.isCompleted = false
            state.totalCharsServed = 0
            state.correctChars = 0
            state.wrongChars = 0
            state.correctWords = 0
        },
        stopTest(state) {
            state.isRunning = false
            // state.isCompleted = false
        },
        recordChar(state, action: PayloadAction<'correct' | 'wrong'>) {
            state.totalCharsServed++
            if (action.payload === 'correct') state.correctChars++
            if (action.payload === 'wrong') state.wrongChars++
        },
        recordWord(state) {
            state.correctWords++
        },
        setDuration(state, action: PayloadAction<number>) {
            state.duration = action.payload
        },
        resetTest(state) {
            state.startedAt = null
            state.isRunning = false
            state.isCompleted = false
            state.totalCharsServed = 0
            state.correctChars = 0
            state.wrongChars = 0
            state.correctWords = 0
            state.totalKeyPresses = 0   // ✅ reset

            state.rawWPM = 0
            state.netWPM = 0
            state.accuracy = 0

            state.testSaveRes = null
            state.saveError = null
            state.isError = false
        },
        completeTest(state) {
            state.isRunning = false
            state.isCompleted = true   // ✅ ONLY when timer ends
        },

        calculateResult(state) {
            const minutes = state.duration / 60

            const rawWPM =
                minutes > 0
                    ? (state.totalCharsServed / 5) / minutes
                    : 0

            const netWPM =
                minutes > 0
                    ? ((state.correctChars - state.wrongChars) / 5) / minutes
                    : 0

            const accuracy =
                state.totalCharsServed > 0
                    ? (state.correctChars / state.totalCharsServed) * 100
                    : 0

            state.rawWPM = Math.max(0, Math.round(rawWPM))
            state.netWPM = Math.max(0, Math.round(netWPM))
            state.accuracy = Math.round(accuracy)
        },
        recordKeyPress(state) {
            state.totalKeyPresses += 1
        },

    },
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

export const {
    startTest,
    stopTest,
    recordChar,
    recordWord,
    setDuration,
    recordKeyPress,
    resetTest,
    calculateResult,
    completeTest
} = testSlice.actions

export default testSlice.reducer
