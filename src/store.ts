import { configureStore } from '@reduxjs/toolkit'
import builder from './slices/builder'
import forms from './slices/forms'
const store = configureStore({ reducer: { builder, forms } })
export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
export default store
