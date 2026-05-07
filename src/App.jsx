import './App.css'
import React from 'react'
import NavBar from './Components/NavBar'
import Home from './Components/Pages/Home'
import { NavLink, Route, Routes } from 'react-router-dom'
import NF from './Components/Pages/NF'
import Women from './Components/Pages/Women'
import Men from './Components/Pages/Men'
import Cart from './Components/Pages/Cart'

const App = () => {
  return (
    <div>
      <NavBar/>
      <Routes>
        <Route path='' element={<Home/>}/>
        <Route path='/nf' element={<NF/>}/>
        <Route path='/men' element={<Men/>}/>
        <Route path='/women' element={<Women/>}/>
        <Route path='/cart' element={<Cart/>}/>
      </Routes>
    </div>
  )
}

export default App

