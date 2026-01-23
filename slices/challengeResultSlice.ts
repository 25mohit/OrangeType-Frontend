import { createSlice, PayloadAction } from '@reduxjs/toolkit'

export interface PlayerStats {
    userId: string
    name: string
    netWPM: number
    accuracy: number
    correctChars: number
    wrongChars: number
}

export interface TimelinePoint {
    time: number // ms since start
    userId: string
    netWPM: number
    accuracy: number
}

interface ChallengeResultState {
    matchId: string | null
    players: PlayerStats[]
    timeline: TimelinePoint[]
    winnerId: string | null
    finalized: boolean
}

const initialState: ChallengeResultState = {
    matchId: null,
    players: [],
    timeline: [],
    winnerId: null,
    finalized: false,
}

const challengeResultSlice = createSlice({
    name: 'challengeResult',
    initialState,
    reducers: {
        setMatchResult(state, action: PayloadAction<{
            matchId: string
            players: PlayerStats[]
            winnerId: string
            timeline: TimelinePoint[]
        }>) {
            state.matchId = action.payload.matchId
            state.players = action.payload.players
            state.winnerId = action.payload.winnerId
            state.finalized = true
        },

        addTimelinePoint(state, action: PayloadAction<TimelinePoint>) {
            state.timeline.push(action.payload)
        },

        resetChallengeResult() {
            return initialState
        },
    },
})

export const {
    setMatchResult,
    addTimelinePoint,
    resetChallengeResult,
} = challengeResultSlice.actions

export default challengeResultSlice.reducer
