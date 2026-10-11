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
    selection: { time: string, difficulty: string, category: string } | null
}

const initialState: ChallengeResultState = {
    matchId: null,
    players: [],
    timeline: [],
    winnerId: null,
    finalized: false,
    selection: null,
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
            selection: { time: string, difficulty: string, category: string } | null
        }>) {
            state.matchId = action.payload.matchId
            state.players = action.payload.players
            state.timeline = action.payload.timeline
            state.winnerId = action.payload.winnerId
            state.finalized = true
            state.selection = action.payload.selection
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
