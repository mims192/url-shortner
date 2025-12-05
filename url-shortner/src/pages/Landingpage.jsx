import React, { useState } from 'react'
import Accordin from '../components/Accordin'
import { useNavigate } from 'react-router-dom';

function Landingpage() {
    const [longurl,setlongurl]=useState();
    const navigate=useNavigate();
    const handleshorten=(e)=>{
        e.preventDefault();
        if(longurl) navigate(`/auth?createNew=${longurl}`)
    }
  return (
    <div>
    <div className='flex flex-col items-center'>
        <h2 className='my-10 sm:my-16 text-3xl sm:text-6xl lg:text-7xl text-white text-center font-extrabold '>The only url shortner <br/>you will ever need!</h2>
        <form onSubmit={handleshorten} className='sm:h-14 flex flex-col sm:flex-row w-full md:w-3/4 gap-2'>
        <input type='url' placeholder='Enter the url' className='h-full text-white w-full border border-white rounded p-4' value={longurl} onChange={(e)=>setlongurl(e.target.value)} ></input>
        <button className='bg-white rounded p-3' type='submit'>Shorten</button>
        </form>
        
       
      
    </div>
    <Accordin/>
    </div>
  )
}

export default Landingpage
