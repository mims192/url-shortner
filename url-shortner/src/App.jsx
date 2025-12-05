import React from 'react'
import {createBrowserRouter, Link, RouterProvider} from 'react-router-dom'
import AppLayout from './layouts/appLayout'
import Landingpage from './pages/Landingpage'
import Dashboard from './pages/Dashboard'
import Auth from './pages/Auth'
import RedirectLink from './pages/RedirectLink'
import UrlProvider from './context'
import RequireAuth from './components/Requireauth'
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
        element:<RequireAuth>
           <Dashboard/>
        </RequireAuth>
       
      },
      {
        path:'/auth',
        element:<Auth/>
      },
      {
        path:'/link/:id',
        element:<RequireAuth><Link/></RequireAuth>

      },
      {
        path:':/id',
        element:<RedirectLink/>
      }
    ]
  }
])
function App() {
  return <UrlProvider>
       <RouterProvider router={router}/>
    </UrlProvider>
  
}

export default App
