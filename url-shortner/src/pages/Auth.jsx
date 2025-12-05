import React ,{useEffect, useState} from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import Login from '../components/Login';
import Signup from '../components/Signup';
import { UrlState } from '../context';

function Auth() {
    const [showlogin,setShowlogin]=useState(false)
    const [searchParams]=useSearchParams();

    const [showhover,setshowhover]=useState(false)
    const navigate=useNavigate()
    const {isAuthenticated,loading} =UrlState()
    const longlink=searchParams.get("createNew")

    useEffect(()=>{
      if(isAuthenticated && !loading){
       navigate(`/dashboard?${longlink?`createNew=${longlink}`:""}`)
      }
    },[isAuthenticated,loading])


  return (
    <div className='mt-35 flex flex-col items-center'>
     
      <h1 className='text-5xl font-extrabold text-white'>
        {searchParams.get("createNew")?"Hold up!Lets sign up first":"Login/Signup"}
        </h1>
             
        <div className='grid bg-slate-800 w-[25%] mt-5 rounded grid-cols-2'>
      
                <button className='bg-slate-600 p-2 mt-2 mb-2 ml-2  text-white font-extrabold rounded hover:bg-slate-800' onClick={()=>setShowlogin(true)}><span>Login</span></button>
                
                
                 <button className='bg-slate-600 p-2 mt-2  mr-2 mb-2 text-white font-extrabold rounded hover:bg-slate-800' onClick={()=>setShowlogin(false)}><span>Signup</span></button>

              

      </div>
      
     
           <div className='w-[25%] bg-slate-800 ' >
               {showlogin ?  <Login/>:<Signup/>}
           </div> 
        
      
      
       
        
    </div>
  )
}

export default Auth
