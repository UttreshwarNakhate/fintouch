import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import { SLICE_BASE_NAME } from './constants'

export type CommonState = {
    currentRouteKey: string
    currentPageTitle: string
}

export const initialState: CommonState = {
    currentRouteKey: '',
    currentPageTitle: ''
}

export const commonSlice = createSlice({
    name: `${SLICE_BASE_NAME}/common`,
    initialState,
    reducers: {
        setCurrentRouteKey: (state, action: PayloadAction<string>) => {
            state.currentRouteKey = action.payload
        },
        setCurrentPageTitle: (state, action: PayloadAction<string>) => {
            state.currentPageTitle = action.payload
        },
    },
})

export const { setCurrentRouteKey, setCurrentPageTitle } = commonSlice.actions

export default commonSlice.reducer
