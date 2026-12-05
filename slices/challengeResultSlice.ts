import { createSlice, PayloadAction } from '@reduxjs/toolkit'

export interface PlayerStats {
    userId: string
    netWPM: number
    accuracy: number
    correctChars: number
    wrongChars: number
}

export interface TimelinePoint {
    time: number // seconds since start
    userId: string
    netWPM: number
    accuracy: number
}

export interface ChallengeResult {
    matchId: string
    players: PlayerStats[]
    timeline: TimelinePoint[]
    winnerId: string | null
    selection: { time: string; difficulty: string; category: string }
}

const challengeResultSlice = createSlice({
    name: 'challengeResult',
    initialState: null as ChallengeResult | null,
    reducers: {
        setMatchResult: (_state, action: PayloadAction<ChallengeResult>) => action.payload,
        resetChallengeResult: () => null,
    },
})

export const { setMatchResult, resetChallengeResult } = challengeResultSlice.actions
export default challengeResultSlice.reducer
