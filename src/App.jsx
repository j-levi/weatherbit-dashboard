import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Dashboard from './components/Dashboard'
import CityDetail from './components/CityDetail'
import './App.css'

const App = () => {
  return (
    <div className="app-container">
      {/* You can keep or remove your name/ID here */}
      <h1>James Levi Z23677798</h1>
      <Header />
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/city/:cityName" element={<CityDetail />} />
      </Routes>
    </div>
  )
}

export default App
