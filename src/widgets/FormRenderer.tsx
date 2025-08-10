import React, { useEffect, useState } from 'react'
import { Field } from '../types'
import { Box, TextField, Checkbox, FormControlLabel, Button, RadioGroup, Radio, Select, MenuItem, FormHelperText } from '@mui/material'
import { evalFormula } from '../utils/derived'

export default function FormRenderer({ fields }: { fields: Field[] }){
  const init: Record<string, any> = {}
  fields.forEach(f => init[f.id] = f.defaultValue ?? (f.type==='checkbox'?false:''))
  const [values, setValues] = useState<Record<string, any>>(init)
  const [errors, setErrors] = useState<Record<string,string>>({})

  useEffect(()=>{
    fields.forEach(f=>{
      if (f.derived) {
        const val = evalFormula(f.derived.formula, values)
        setValues(prev=> ({...prev, [f.id]: val}))
      }
    })
  }, [JSON.stringify(values), fields])

  function validate(){
    const err: Record<string,string>={}
    fields.forEach(f=>{
      const v = values[f.id]
      if (f.required && (v==='' || v===null || v===undefined || (Array.isArray(v)&&v.length===0))) { err[f.id]='Required'; return }
      (f.validations||[]).forEach(val=>{
        if (val.type==='notEmpty' && (v===''||v==null)) err[f.id]= 'Cannot be empty'
        if (val.type==='minLength' && typeof v==='string' && v.length < (val.value||0)) err[f.id]='Too short'
        if (val.type==='maxLength' && typeof v==='string' && v.length > (val.value||Infinity)) err[f.id]='Too long'
        if (val.type==='email' && typeof v==='string' && !/^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/.test(v)) err[f.id]='Invalid email'
        if (val.type==='password' && typeof v==='string' && !/(?=.*\d).{8,}/.test(v)) err[f.id]='Password must be 8+ and include a number'
      })
    })
    setErrors(err)
    return Object.keys(err).length===0
  }

  function handleSubmit(){
    if (validate()) alert('Valid: '+JSON.stringify(values))
    else alert('Validation errors')
  }

  function renderField(f: Field){
    const err = errors[f.id]
    switch(f.type){
      case 'text': return <TextField label={f.label} fullWidth margin="normal" value={values[f.id]||''} onChange={e=>setValues(v=>({...v,[f.id]:e.target.value}))} helperText={err} error={!!err}/>
      case 'number': return <TextField label={f.label} type="number" fullWidth margin="normal" value={values[f.id]||''} onChange={e=>setValues(v=>({...v,[f.id]:e.target.value}))} helperText={err} error={!!err}/>
      case 'textarea': return <TextField label={f.label} multiline rows={4} fullWidth margin="normal" value={values[f.id]||''} onChange={e=>setValues(v=>({...v,[f.id]:e.target.value}))} helperText={err} error={!!err}/>
      case 'select': return (<div><Select fullWidth value={values[f.id]||''} onChange={e=>setValues(v=>({...v,[f.id]:e.target.value}))}><MenuItem value="">Select</MenuItem>{(f.options||[]).map(o=><MenuItem key={o} value={o}>{o}</MenuItem>)}</Select>{err && <FormHelperText error>{err}</FormHelperText>}</div>)
      case 'radio': return (<div><RadioGroup value={values[f.id]||''} onChange={e=>setValues(v=>({...v,[f.id]:e.target.value}))}>{(f.options||[]).map(o=><FormControlLabel key={o} value={o} control={<Radio/>} label={o}/>)}</RadioGroup>{err && <FormHelperText error>{err}</FormHelperText>}</div>)
      case 'checkbox': return <FormControlLabel control={<Checkbox checked={!!values[f.id]} onChange={e=>setValues(v=>({...v,[f.id]:e.target.checked}))}/>} label={f.label}/>
      case 'date': return <TextField type="date" label={f.label} InputLabelProps={{shrink:true}} fullWidth margin="normal" value={values[f.id]||''} onChange={e=>setValues(v=>({...v,[f.id]:e.target.value}))}/>
      default: return null
    }
  }

  return (
    <Box component="form" noValidate>
      {fields.map(f=> <div key={f.id}>{renderField(f)}</div>)}
      <Button variant="contained" sx={{mt:2}} onClick={handleSubmit}>Submit</Button>
    </Box>
  )
}
