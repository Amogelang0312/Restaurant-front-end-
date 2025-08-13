import { useState } from 'react'
import { BrowserRouter, Routes , Route } from 'react-router-dom'
import './App.css'

function App() {

  return (
    <BrowserRouter>
    <Routes>
      <Route path= '/' element= {<h1>hello we are here</h1>}/>
      <Route path='/menu' element ={<h1>this is the new page</h1>}/>
    </Routes>
    </BrowserRouter>
  )
}

export default App
