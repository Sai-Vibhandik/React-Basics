import React from 'react'
import {useNavigate} from 'react-router-dom'

const Navbar2 = () => {

    const navigate = useNavigate() 



  return (
    <div className='py-2 px-5 bg-cyan-600'>
      <button 
      onClick={()=>{
        navigate('/')

      }} 
      className='font-medium bg-green-800 px-5 py-1 active:scale-95 cursor-pointer m-2 rounded'> Return to Home</button>
      <button
       onClick={()=>{
        navigate(-1)
       }} 
       className='font-medium bg-green-800 px-5 py-1 active:scale-95 cursor-pointer m-2 rounded'>Back</button>
      <button onClick={()=>{
        navigate(+1)
      }} className='font-medium bg-green-800 px-5 py-1 active:scale-95 cursor-pointer m-2 rounded'>Next</button>
    </div>
  )
}

export default Navbar2
