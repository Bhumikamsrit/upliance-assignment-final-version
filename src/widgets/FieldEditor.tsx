import React, { useEffect, useState } from 'react'
import { TextField, Switch, FormControlLabel, Button, Typography, FormControl, InputLabel, Select, MenuItem, OutlinedInput } from '@mui/material'
import { useAppDispatch, useAppSelector } from '../hooks'
import { updateField } from '../slices/builder'
import { Field } from '../types'
import { evalFormula } from '../utils/derived'

export default function FieldEditor(){
  const fields = useAppSelector(s=>s.builder.fields)
  const selectedId = useAppSelector(s=>s.builder.selectedId)
  const dispatch = useAppDispatch()
  const [local, setLocal] = useState<Field | null>(null)
  const [tryRes, setTryRes] = useState<string>('')

  useEffect(()=> {
    const f = fields.find(x=>x.id===selectedId) || null
    setLocal(f ? JSON.parse(JSON.stringify(f)) : null)
    setTryRes('')
  }, [selectedId, fields])

  if (!local) return <Typography color="text.secondary">Select a field to edit (or add one).</Typography>

  function save(){
    dispatch(updateField(local))
    alert('Field saved')
  }

  function tryEval(){
    if (!local || !local.derived || !local.derived.formula) { setTryRes('No formula'); return }
    const map: Record<string, any> = {}
    fields.forEach(f => map[f.id] = f.defaultValue ?? '')
    const r = evalFormula(local.derived.formula, map)
    setTryRes(r===null ? 'Error' : String(r))
  }

  return (
    <div style={{display:'flex',flexDirection:'column',gap:12}}>
      <TextField label="Label" value={local.label} onChange={e=>setLocal({...local, label:e.target.value})}/>
      <FormControlLabel control={<Switch checked={!!local.required} onChange={e=>setLocal({...local, required:e.target.checked})}/>} label="Required" />
      <TextField label="Default value" value={local.defaultValue ?? ''} onChange={e=>setLocal({...local, defaultValue:e.target.value})}/>
      {(local.type==='select' || local.type==='radio' || local.type==='checkbox') && <TextField label="Options (comma separated)" value={(local.options||[]).join(',')} onChange={e=>setLocal({...local, options: e.target.value.split(',').map(s=>s.trim())})}/>}
      <TextField label="Validations (comma sep e.g. notEmpty,minLength:3,maxLength:10,email,password)" value={(local.validations||[]).map(v=>v.type+(v.value?':'+v.value:'')).join(',')} onChange={e=>{
        const arr=e.target.value.split(',').map(s=>s.trim()).filter(Boolean)
        const val=arr.map(r=>{ const [t,v]=r.split(':'); return { type: t as any, value: v? Number(v): undefined } })
        setLocal({...local, validations: val})
      }}/>
      <div>
        <Typography variant="subtitle2">Derived field (optional)</Typography>
        <FormControl fullWidth>
          <InputLabel id="parents">Parents</InputLabel>
          <Select labelId="parents" multiple value={local.derived?.parentIds||[]} onChange={e=>setLocal({...local, derived: {...local.derived, parentIds: e.target.value as string[]}} as any)} input={<OutlinedInput label="Parents"/>}>
            {fields.map(f=> <MenuItem key={f.id} value={f.id}>{f.label} ({f.id})</MenuItem>)}
          </Select>
        </FormControl>
        <TextField label="Formula (use {{id}})" value={local.derived?.formula||''} onChange={e=>setLocal({...local, derived: {...local.derived, formula: e.target.value}} as any)} fullWidth/>
        <div style={{display:'flex',gap:8,alignItems:'center'}}>
          <Button variant="outlined" onClick={tryEval}>Try evaluate</Button>
          <div>{tryRes}</div>
        </div>
      </div>
      <Button variant="contained" onClick={save}>Save Field</Button>
    </div>
  )
}
