import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import { FormSchema } from '../types'
const KEY = 'forms_v1'
const load = (): FormSchema[] => { try { const s = localStorage.getItem(KEY); return s? JSON.parse(s) : [] } catch { return [] } }
const s = createSlice({ name:'forms', initialState: { forms: load() } as { forms: FormSchema[] }, reducers: {
  addForm(state, action: PayloadAction<FormSchema>) { state.forms.unshift(action.payload); localStorage.setItem(KEY, JSON.stringify(state.forms)) },
  deleteForm(state, action: PayloadAction<string>) { state.forms = state.forms.filter(f=>f.id!==action.payload); localStorage.setItem(KEY, JSON.stringify(state.forms)) },
  setForms(state, action: PayloadAction<FormSchema[]>) { state.forms = action.payload; localStorage.setItem(KEY, JSON.stringify(state.forms)) }
}})
export const { addForm, deleteForm, setForms } = s.actions
export default s.reducer
