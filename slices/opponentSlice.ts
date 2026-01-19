import { createSlice, PayloadAction } from '@reduxjs/toolkit'

type OpponentProgress = {
    userId: string | null
    words: number
    accuracy: number
    netWPM: number
    users: Record<string, boolean> // userId -> available
}

const initialState: OpponentProgress = {
    userId: null,
    words: 0,
    accuracy: 0,
    netWPM: 0,
    users: {},
}

const opponentSlice = createSlice({
    name: 'opponent',
    initialState,
    reducers: {
        updateOpponentProgress(
            state,
            action: PayloadAction<{
                userId: string
                progress: {
                    words: number
                    accuracy: number
                    netWPM: number
                }
            }>
        ) {
            state.userId = action.payload.userId
            state.words = action.payload.progress.words
            state.accuracy = action.payload.progress.accuracy
            state.netWPM = action.payload.progress.netWPM
        },
        resetOpponent() {
            return initialState
        },
        updateAvailability(
            state,
            action: PayloadAction<{ userId: string; available: boolean }>
        ) {
            state.users[action.payload.userId] = action.payload.available
        },
    },
})

export const { updateOpponentProgress, resetOpponent, updateAvailability } =
    opponentSlice.actions

export default opponentSlice.reducer
