import React from 'react'
import { List, ListItem, ListItemText, IconButton, ListItemButton } from '@mui/material'
import DeleteIcon from '@mui/icons-material/Delete'
import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward'
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward'
import { Field } from '../types'

export default function FieldList({ fields, onDelete, onSelect, onMoveUp, onMoveDown, selectedId }: { fields: Field[], onDelete:(id:string)=>void, onSelect:(f:Field)=>void, onMoveUp:(id:string)=>void, onMoveDown:(id:string)=>void, selectedId?:string|null }) {
  return (
    <List>
      {fields.map(f => (
        <ListItem key={f.id} secondaryAction={
          <>
            <IconButton onClick={()=>onMoveUp(f.id)}><ArrowUpwardIcon/></IconButton>
            <IconButton onClick={()=>onMoveDown(f.id)}><ArrowDownwardIcon/></IconButton>
            <IconButton onClick={()=>onDelete(f.id)}><DeleteIcon/></IconButton>
          </>
        }>
          <ListItemButton selected={selectedId===f.id} onClick={()=>onSelect(f)}>
            <ListItemText primary={f.label || '(no label)'} secondary={f.type+' — '+f.id}/>
          </ListItemButton>
        </ListItem>
      ))}
    </List>
  )
}
