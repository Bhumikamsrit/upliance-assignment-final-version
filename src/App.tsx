import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import { AppBar, Toolbar, Typography, Button, Container } from '@mui/material'
import Create from './views/Create'
import Preview from './views/Preview'
import MyForms from './views/MyForms'

export default function App(){
  return (
    <>
      <AppBar position="static"><Toolbar><Typography sx={{flex:1}}>Form Builder</Typography>
      <Button color="inherit" component={Link} to="/create">Create</Button>
      <Button color="inherit" component={Link} to="/preview">Preview</Button>
      <Button color="inherit" component={Link} to="/myforms">My Forms</Button>
      </Toolbar></AppBar>
      <Container sx={{mt:3}}>
        <Routes>
          <Route path="/" element={<Create/>}/>
          <Route path="/create" element={<Create/>}/>
          <Route path="/preview" element={<Preview/>}/>
          <Route path="/myforms" element={<MyForms/>}/>
        </Routes>
      </Container>
    </>
  )
}
