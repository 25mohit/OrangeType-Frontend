import axiosInstance from '@/lib/axios'
import { decryptData } from '@/lib/encryption.server'
import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit'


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
}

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
