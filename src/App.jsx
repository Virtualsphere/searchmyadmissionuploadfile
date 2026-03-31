import { useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import ExcelManagerPage from './pages/ExcelManagerPage'
import './App.css'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<ExcelManagerPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
