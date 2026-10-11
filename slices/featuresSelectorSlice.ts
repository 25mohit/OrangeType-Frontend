import { createSlice, type PayloadAction } from '@reduxjs/toolkit'

export type Language = 'en' | 'hi'
export type HindiTypingMode = 'combined' | 'individual'
export type MenuKey = 'time' | 'content' | 'category' | 'custom' | 'difficulty' | 'language' | 'hindiMode'
export type ContentFilter = 'numbers' | 'punctuation' | 'caps'

interface FeaturesSelectorState {
    activeMenu: MenuKey | null
    selected: {
        language?: Language
        hindiMode?: HindiTypingMode
        time?: string
        category?: string
        difficulty?: string
        content: ContentFilter[]
        customText?: string | null
    }
}

const initialState: FeaturesSelectorState = {
    activeMenu: null,
    selected: {
        language: 'en',
        hindiMode: 'combined',
        time: '30s',
        category: 'normal',
        difficulty: 'medium',
        content: [],
        customText: null,
    },
}

const featuresSelectorSlice = createSlice({
    name: 'featuresSelector',
    initialState,
    reducers: {
        setActiveMenu(state, action: PayloadAction<MenuKey | null>) {
            state.activeMenu = action.payload
        },
        setMenuSelection(
            state,
            action: PayloadAction<{ menu: MenuKey; value: string }>
        ) {
            const { menu, value } = action.payload

            if (menu === 'content') {
                const content = state.selected.content

                if (content.includes(value as ContentFilter)) {
                    state.selected.content = content.filter(v => v !== value)
                } else {
                    content.push(value as ContentFilter)
                }
                state.selected.category = ''
                state.selected.customText = null
                return
            }

            if (menu === 'language') {
                state.selected.language = value as Language
                state.selected.customText = null

                if (value !== 'en') {
                    state.selected.content = []
                    state.selected.category = 'normal'
                } else {
                    state.selected.hindiMode = 'combined'
                }

                return
            }

            if (menu === 'hindiMode') {
                state.selected.hindiMode = value as HindiTypingMode
                return
            }

            if (menu === 'time') {
                state.selected.time = value
                return
            }

            if (menu === 'difficulty') {
                state.selected.difficulty = value
                state.selected.customText = null
                return
            }

            if (menu === 'category') {
                state.selected.category = value
                state.selected.content = []
                state.selected.customText = null
            }
        },
        resetAll(state) {
            state.activeMenu = null
            state.selected = {
                language: 'en',
                hindiMode: 'combined',
                time: '30s',
                content: [],
                category: 'normal',
                difficulty: 'medium',
                customText: null,
            }
        },
        clearContent(state) {
            state.selected.content = []
        },
        clearCategory(state) {
            state.selected.category = ''
        },
        setCustomText(state, action: PayloadAction<string>) {
            state.selected.customText = action.payload
            state.selected.category = ''
            state.selected.content = []
        },

        clearCustomText(state) {
            state.selected.customText = null
        },
    },
})

export const {
    setActiveMenu,
    setMenuSelection,
    resetAll,
    clearContent,
    setCustomText,
    clearCustomText,
    clearCategory
} = featuresSelectorSlice.actions

export default featuresSelectorSlice.reducer
