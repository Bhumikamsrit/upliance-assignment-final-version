import React from 'react'
import { Paper, Typography } from '@mui/material'
import { useAppSelector } from '../hooks'
import FormRenderer from '../widgets/FormRenderer'

export default function Preview(){
  const fields = useAppSelector(s=>s.builder.fields)
  return (
    <Paper sx={{p:2}}>
      <Typography variant="h6">Preview</Typography>
      {fields.length===0 ? <Typography color="text.secondary">No fields. Add fields in /create or open a saved form.</Typography> : <FormRenderer fields={fields}/>}
    </Paper>
  )
}
