import { createSlice, PayloadAction } from '@reduxjs/toolkit'

export type MenuKey = 'time' | 'content' | 'category' | 'custom' | 'difficulty'
export type ContentFilter = 'numbers' | 'punctuation' | 'caps'

interface FeaturesSelectorState {
    activeMenu: MenuKey | null
    selected: {
        time?: string
        category?: string
        custom?: string
        difficulty?: string
        content: ContentFilter[] // 👈 multi-select
        customText?: string | null // 👈 NEW
    }
}

const initialState: FeaturesSelectorState = {
    activeMenu: null,
    selected: {
        time: '',
        category: '',
        custom: '',
        difficulty: '',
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

            // 🟢 MULTI-SELECT (content)
            if (menu === 'content') {
                const content = state.selected.content

                if (content.includes(value as ContentFilter)) {
                    state.selected.content = content.filter(v => v !== value)
                } else {
                    content.push(value as ContentFilter)
                }
                return
            }

            // 🔵 SINGLE-SELECT (time, category, custom)
            state.selected[menu] = value
        },
        resetAll(state) {
            state.activeMenu = null
            state.selected = { content: [] }
        },
        clearContent(state) {
            state.selected.content = []
        },
        clearCategory(state) {
            state.selected.category = ''
        },
        setCustomText(state, action: PayloadAction<string>) {
            state.selected.customText = action.payload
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
