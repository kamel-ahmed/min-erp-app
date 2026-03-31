import { configureStore } from '@reduxjs/toolkit'
import langReducer from '@/features/langSlice'
import sidemenueReducer from '@/features/sidemenueSlice'
export const store = configureStore({
  reducer: {
    lang: langReducer,
    sidemenu: sidemenueReducer,
  },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
