import React from 'react'
import { Paper, Typography, List, ListItem, ListItemText, IconButton } from '@mui/material'
import DeleteIcon from '@mui/icons-material/Delete'
import { useAppSelector, useAppDispatch } from '../hooks'
import { deleteForm } from '../slices/forms'
import { setFields } from '../slices/builder'
import { useNavigate } from 'react-router-dom'

export default function MyForms(){
  const dispatch = useAppDispatch()
  const forms = useAppSelector(s=>s.forms.forms)
  const nav = useNavigate()

  function open(f:any){
    dispatch(setFields(f.fields))
    nav('/preview')
  }

  return (
    <Paper sx={{p:2}}>
      <Typography variant="h6">My Forms</Typography>
      {forms.length===0 ? <Typography color="text.secondary">No saved forms</Typography> : (
        <List>
          {forms.map(f=> <ListItem key={f.id} secondaryAction={<IconButton onClick={()=>dispatch(deleteForm(f.id))}><DeleteIcon/></IconButton>} button onClick={()=>open(f)}><ListItemText primary={f.name} secondary={new Date(f.createdAt).toLocaleString()}/></ListItem>)}
        </List>
      )}
    </Paper>
  )
}
