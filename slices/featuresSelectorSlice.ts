import { createSlice, PayloadAction } from '@reduxjs/toolkit'

type MenuKey = 'time' | 'content' | 'category' | 'custom'

interface FeaturesSelectorState {
    activeMenu: MenuKey | null
    selected: Partial<Record<MenuKey, string>>
}

const initialState: FeaturesSelectorState = {
    activeMenu: null,
    selected: {},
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
            state.selected[action.payload.menu] = action.payload.value
        },
        resetAll(state) {
            state.activeMenu = null
            state.selected = {}
        },
    },
})

export const {
    setActiveMenu,
    setMenuSelection,
    resetAll,
} = featuresSelectorSlice.actions

export default featuresSelectorSlice.reducer
