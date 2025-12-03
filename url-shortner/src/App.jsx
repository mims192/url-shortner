import React from 'react'
import {createBrowserRouter, Link, RouterProvider} from 'react-router-dom'
import AppLayout from './layouts/appLayout'
import Landingpage from './pages/Landingpage'
import Dashboard from './pages/Dashboard'
import Auth from './pages/Auth'
import RedirectLink from './pages/RedirectLink'
const router=createBrowserRouter([
  {
    element:<AppLayout/>,
    children:[
      {
        path:'/',
        element:<Landingpage/>

      },
      {
        path:'/dashboard',
        element:<Dashboard/>
      },
      {
        path:'/auth',
        element:<Auth/>
      },
      {
        path:'/link/:id',
        element:<Link/> 

      },
      {
        path:':/id',
        element:<RedirectLink/>
      }
    ]
  }
])
function App() {
  return (
    <div>
       <RouterProvider router={router}/>
    </div>
  )
}

export default App
