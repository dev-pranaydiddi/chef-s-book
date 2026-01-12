import React from 'react'
import { Outlet } from 'react-router-dom'
import Navbar from './components/partial/Navbar'

function Layout() {
  return (
    <>
    <Outlet/>
    </>
  )
}

export  {Layout}