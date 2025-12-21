import { createSlice, PayloadAction } from '@reduxjs/toolkit'

interface TypingMetricsState {
    keystrokes: number
    errors: number
    correctChars: number
    startTime: number | null
}

const initialState: TypingMetricsState = {
    keystrokes: 0,
    errors: 0,
    correctChars: 0,
    startTime: null,
}

const typingMetricsSlice = createSlice({
    name: 'typingMetrics',
    initialState,
    reducers: {
        startTest(state) {
            state.startTime = Date.now()
        },
        registerKeystroke(state, action: PayloadAction<{ correct: boolean }>) {
            state.keystrokes++
            action.payload.correct
                ? state.correctChars++
                : state.errors++
        },
        resetMetrics: () => initialState,
    },
})

export const {
    startTest,
    registerKeystroke,
    resetMetrics,
} = typingMetricsSlice.actions

export default typingMetricsSlice.reducer
