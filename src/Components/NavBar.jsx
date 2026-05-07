import React from 'react'
import '../assets/Styles/NavBar.css'
import { NavLink, Route, Routes } from 'react-router-dom'
import NF from './Pages/NF'

const NavBar = () => {
  return (
    <div>
      <div className="block1">
          <p>Enjoy GST Discounts on applicable products</p>
        </div>
      <div className="nav">
        
        <div className="mainhead">
          <h1><NavLink to=''>Converse</NavLink></h1>
        </div>
        <div className="mainoptions">
          <ul>
            <li><NavLink to='/nf'>New & Featured</NavLink></li>
            <li><NavLink to='/women'>Women</NavLink></li>
            <li><NavLink to='/men'>Men</NavLink></li>
            <li><NavLink to='/nf'>Limited Edition</NavLink></li>
            <li><NavLink to='/nf'>Sale</NavLink></li>
          </ul>


        </div>
        <div className="option">
          <ul>
            <li>sign in</li>
            <li>login</li>
            <li>wishlist</li>
            <li><NavLink to='/cart'>cart</NavLink></li>
            <li><input type="text" placeholder='search'/></li>
          </ul>
        </div>
      </div>
    </div>
  )
}

export default NavBar
