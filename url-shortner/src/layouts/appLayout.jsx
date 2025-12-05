import React from 'react'
import { Outlet } from 'react-router-dom'
import Header from '../components/Header'
import Login from '../components/Login'

function AppLayout() {
  return (
    <div className='bg-slate-700' >
           <Header/>
    <main className='min-h-screen container'>
    
      
      <Outlet/>
    </main>

    <div className='p-10 text-cennter bg-gray-800 mt-10'>
        Made by mims
    </div>
    </div>
  )
}

export default AppLayout
