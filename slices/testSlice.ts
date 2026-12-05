import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { ContentFilter, HindiTypingMode, Language } from './featuresSelectorSlice'

export interface Keystroke {
    key: string
    type: 'char' | 'backspace' | 'other'
    correct?: boolean
    index?: number
    time: number
}
interface CorrectWord {
    word: string           // actual word text
    startIndex: number     // char index where word started
    endIndex: number       // char index where word ended
    typedAt: number        // seconds since test start
}
interface WrongLetter {
    index: number       // index inside the word
    expected: string
    typed: string
}

interface WrongWord {
    word: string
    startIndex: number
    endIndex: number
    wrongLetters: WrongLetter[]
    typedAt: number
}
export interface TestState {
    /* test run */
    startedAt: number | null
    testSessionId: string | null
    duration: number
    isRunning: boolean

    totalCharsServed: number
    correctChars: number
    wrongChars: number
    backspaceCount: number
    completedLines: number
    // correctWords: number
    totalKeyPresses: number
    isCompleted: boolean
    keystrokes: Keystroke[]
    correctWords: CorrectWord[]
    wrongWords: WrongWord[]

    rawWPM: number
    netWPM: number
    accuracy: number
    selectedOption?: {
        language?: Language
        hindiMode?: HindiTypingMode
        time?: string
        category?: string
        difficulty?: string
        content: ContentFilter[]
        customText?: string | null
    }
}

const initialState: TestState = {
    startedAt: null,
    testSessionId: null,
    duration: 30, // ✅ default 30s
    isRunning: false,
    isCompleted: false,

    totalCharsServed: 0,
    correctChars: 0,
    wrongChars: 0,
    completedLines: 0,
    totalKeyPresses: 0,
    backspaceCount: 0,
    correctWords: [],
    wrongWords: [],

    rawWPM: 0,
    netWPM: 0,
    accuracy: 0,

    keystrokes: [],
}

const testSlice = createSlice({
    name: 'test',
    initialState,
    reducers: {
        startTest(state, action: PayloadAction<number | undefined>) {
            state.startedAt = action.payload ?? Date.now()
            // state.duration = 30
            state.isRunning = true
            state.isCompleted = false
            state.totalCharsServed = 0
            state.correctChars = 0
            state.wrongChars = 0
            state.completedLines = 0
            state.wrongWords = []
            state.correctWords = []
            state.keystrokes = []
            state.totalKeyPresses = 0
            state.backspaceCount = 0
            state.rawWPM = 0
            state.netWPM = 0
            state.accuracy = 0
        },
        setTestSessionId(state, action: PayloadAction<string | null>) {
            state.testSessionId = action.payload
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
        completedLine(state) {
            state.completedLines++
        },
        setDuration(state, action: PayloadAction<number>) {
            state.duration = action.payload
        },
        resetDuration(state){
            state.duration = 30
        },
        resetTest(state) {
            state.startedAt = null
            state.testSessionId = null
            state.isRunning = false
            state.isCompleted = false
            state.totalCharsServed = 0
            state.correctChars = 0
            state.wrongChars = 0
            state.completedLines = 0
            state.totalKeyPresses = 0   // ✅ reset
            state.rawWPM = 0
            state.netWPM = 0
            state.accuracy = 0
            state.backspaceCount = 0
            state.keystrokes = []
            state.correctWords = []
            state.wrongWords = []

        },
        completeTest(state) {
            // state.isRunning = false
            state.isCompleted = true   // ✅ ONLY when timer ends
        },
        recordKeystroke(
            state,
            action: PayloadAction<Omit<Keystroke, 'time'>>
        ) {
            if (!state.isRunning || !state.startedAt) return

            const elapsed =
                (Date.now() - state.startedAt) / 1000

            state.keystrokes.push({
                ...action.payload,
                time: elapsed,
            })
        },
        calculateResult(state) {
            if (!state.startedAt) return

            const elapsedSeconds =
                (Date.now() - state.startedAt) / 1000

            const minutes = elapsedSeconds / 60

            if (minutes <= 0) {
                state.rawWPM = 0
                state.netWPM = 0
                state.accuracy = 0
                return
            }

            const rawWPM =
                (state.totalCharsServed / 5) / minutes

            const netWPM =
                ((state.correctChars - state.wrongChars) / 5) / minutes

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
        backspacePressed(state) {
            if (!state.isRunning) return
            state.backspaceCount += 1
        },
        recordCorrectWord(
            state,
            action: PayloadAction<Omit<CorrectWord, 'typedAt'>>
        ) {
            if (!state.startedAt) return

            const time =
                (Date.now() - state.startedAt) / 1000

            state.correctWords.push({
                ...action.payload,
                typedAt: time,
            })
        },
        recordWrongWord(
            state,
            action: PayloadAction<Omit<WrongWord, 'typedAt'>>
        ) {
            if (!state.startedAt) return

            const time =
                (Date.now() - state.startedAt) / 1000

            state.wrongWords.push({
                ...action.payload,
                typedAt: time,
            })
        }



    },

})

export const {
    startTest,
    setTestSessionId,
    stopTest,
    recordChar,
    completedLine,
    setDuration,
    recordKeyPress,
    resetTest,
    calculateResult,
    completeTest,
    backspacePressed,
    recordKeystroke,
    recordCorrectWord,
    recordWrongWord,
    resetDuration
} = testSlice.actions

export default testSlice.reducer
