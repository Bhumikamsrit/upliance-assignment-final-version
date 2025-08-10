import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import { Field } from '../types'
import { v4 as uuid } from 'uuid'

interface State { fields: Field[], selectedId: string | null }
const initial: State = { fields: [], selectedId: null }

const s = createSlice({
  name: 'builder',
  initialState: initial,
  reducers: {
    addField(state, action: PayloadAction<Partial<Field> | undefined>) {
      const p = action.payload || {}
      const id = p.id || uuid()
      const f: Field = { id, type: p.type || 'text', label: p.label || 'Untitled', required: p.required || false, defaultValue: p.defaultValue ?? '', options: p.options || [], validations: p.validations || [], derived: p.derived || null }
      state.fields.push(f)
      state.selectedId = id
    },
    updateField(state, action: PayloadAction<Field>) {
      state.fields = state.fields.map(x => x.id === action.payload.id ? action.payload : x)
    },
    deleteField(state, action: PayloadAction<string>) {
      state.fields = state.fields.filter(x => x.id !== action.payload)
      if (state.selectedId === action.payload) state.selectedId = state.fields[0]?.id || null
    },
    moveUp(state, action: PayloadAction<string>) {
      const i = state.fields.findIndex(x=>x.id===action.payload)
      if (i>0) { const t=state.fields[i-1]; state.fields[i-1]=state.fields[i]; state.fields[i]=t }
    },
    moveDown(state, action: PayloadAction<string>) {
      const i = state.fields.findIndex(x=>x.id===action.payload)
      if (i>=0 && i<state.fields.length-1) { const t=state.fields[i+1]; state.fields[i+1]=state.fields[i]; state.fields[i]=t }
    },
    setSelected(state, action: PayloadAction<string | null>) { state.selectedId = action.payload },
    setFields(state, action: PayloadAction<Field[]>) { state.fields = action.payload; state.selectedId = state.fields[0]?.id || null },
    reset(state) { state.fields=[]; state.selectedId=null }
  }
})
export const { addField, updateField, deleteField, moveUp, moveDown, setSelected, setFields, reset } = s.actions
export default s.reducer
