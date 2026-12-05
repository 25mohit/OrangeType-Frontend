import { createSlice, PayloadAction } from '@reduxjs/toolkit'

type ChallengeState = {
  incomingMatch: string | null
  matchId: string | null
  lines: string[]
  countdown: number | null
  matchStarted: boolean
  challengeActive: boolean
  playerJoined: { fronPlayerId: string; toPlayerId: string } | null
  challengeSelectionData: { time: string, difficulty: string, category: string } | null
  challengeRequestActive: boolean
}

const initialState: ChallengeState = {
  incomingMatch: null,
  matchId: null,
  lines: [],
  countdown: null,
  matchStarted: false,
  challengeActive: false,
  playerJoined: null,
  challengeSelectionData: null,
  challengeRequestActive: false
}

const matchSlice = createSlice({
  name: 'match',
  initialState,
  reducers: {
    setIncomingMatch(state, action: PayloadAction<string | null>) {
      state.incomingMatch = action.payload
    },
    clearIncomingMatch(state) {
      state.incomingMatch = null
    },
    setChallengeSelectionData(state, action: PayloadAction<{ time: string, difficulty: string, category: string }>) {
      state.challengeSelectionData = action.payload
    },
    matchAccepted(
      state,
      action: PayloadAction<{ matchId: string; countdown: number; lines: string[] }>
    ) {
      state.incomingMatch = null
      state.matchId = action.payload.matchId
      state.lines = action.payload.lines
      state.countdown = action.payload.countdown
      state.matchStarted = false
      state.challengeActive = true

    },
    updateCountdown(state, action: PayloadAction<number>) {
      state.countdown = action.payload
      state.challengeActive = true
    },
    startMatch(state, action: PayloadAction<string>) {
      state.matchStarted = true
      state.matchId = action.payload
      state.countdown = null
      state.challengeActive = true
    },
    playerJoined(state, action: PayloadAction<{ fronPlayerId: string; toPlayerId: string }>) {
      state.playerJoined = action.payload
      state.challengeActive = true
    },
    resetMatch(state) {
      return initialState
    },
    rejectMatchByReceiver(state, action: PayloadAction<string>) {
      state.incomingMatch = null  
      state.challengeActive = false
    },
    setChallengeRequestActive: (state, action) => {
      state.challengeRequestActive = action.payload
    },
    stopRunningChallenge(state) {
      state.matchStarted = false
    }
  },
})

export const {
  setIncomingMatch,
  matchAccepted,
  updateCountdown,
  startMatch,
  resetMatch,
  playerJoined,
  setChallengeSelectionData,
  clearIncomingMatch,
  rejectMatchByReceiver,
  setChallengeRequestActive,
  stopRunningChallenge
} = matchSlice.actions

export default matchSlice.reducer
