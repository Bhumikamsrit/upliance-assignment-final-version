import React, { useState } from 'react'
import { Grid, Paper, Button, Box, Typography, TextField } from '@mui/material'
import FieldList from '../widgets/FieldList'
import FieldEditor from '../widgets/FieldEditor'
import { useAppDispatch, useAppSelector } from '../hooks'
import { addField, deleteField, moveUp, moveDown, setSelected, setFields } from '../slices/builder'
import { addForm } from '../slices/forms'
import { v4 as uuid } from 'uuid'

export default function Create(){
  const dispatch = useAppDispatch()
  const fields = useAppSelector(s=>s.builder.fields)
  const selectedId = useAppSelector(s=>s.builder.selectedId)
  const [formName, setFormName] = useState('')

  function add(type: string){
    dispatch(addField({ type }))
  }

  function save(){
    if (!formName.trim()) { alert('Enter form name'); return }
    if (fields.length===0) { alert('Add fields'); return }
    const id = uuid()
    dispatch(addForm({ id, name: formName, createdAt: new Date().toISOString(), fields }))
    dispatch(setFields([]))
    dispatch(setSelected(null))
    setFormName('')
    alert('Saved')
  }

  return (
    <Grid container spacing={2}>
      <Grid item xs={12} md={4}>
        <Paper sx={{p:2}}>
          <Typography variant="h6">Add field</Typography>
          <Box sx={{display:'flex',gap:1,flexWrap:'wrap',mt:1}}>
            {['text','number','textarea','select','radio','checkbox','date'].map(t=> <Button key={t} variant="outlined" onClick={()=>add(t)}>{t}</Button>)}
          </Box>
          <Box sx={{mt:2}}>
            <Typography>Fields</Typography>
            <FieldList fields={fields} onDelete={(id)=>dispatch(deleteField(id))} onSelect={(f)=>dispatch(setSelected(f.id))} onMoveUp={(id)=>dispatch(moveUp(id))} onMoveDown={(id)=>dispatch(moveDown(id))} selectedId={selectedId}/>
          </Box>
          <Box sx={{mt:2}}>
            <TextField label="Form name" fullWidth value={formName} onChange={e=>setFormName(e.target.value)}/>
            <Button variant="contained" sx={{mt:1}} onClick={save}>Save Form</Button>
          </Box>
        </Paper>
      </Grid>
      <Grid item xs={12} md={8}>
        <Paper sx={{p:2}}>
          <Typography variant="h6">Field editor</Typography>
          <FieldEditor/>
        </Paper>
      </Grid>
    </Grid>
  )
}
