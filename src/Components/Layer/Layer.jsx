import React from 'react'
// import x  from './Layer.module.css'
import Navbar from '../Navbar/Navbar'
import { Outlet } from 'react-router'
function Layer() {
  
  return (
    <>
    <Navbar/>
    <Outlet/>
    </>
  )
  
}

export default Layer