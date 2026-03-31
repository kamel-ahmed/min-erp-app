import type { TRoutes } from '@/types'
import { createSlice, type PayloadAction } from '@reduxjs/toolkit'

const initialState: { items: TRoutes[] } = {
  items: [],
}

const sidemenueSlice = createSlice({
  name: 'sidemenue',
  initialState,
  reducers: {
    setSideMenuItems: (state, action: PayloadAction<TRoutes[]>) => {
      state.items = action.payload
    },
  },
})

export const { setSideMenuItems } = sidemenueSlice.actions
export default sidemenueSlice.reducer