import React, { useEffect, useState } from 'react'


const Ex_2 = () => {

    const [a,setA]  = useState(0)
    const [b,setB] = useState(0)

    function aChange(){
        console.log("a change hogya ")
    }

    function bChange(){
        console.log("b change hogya")
    }

    useEffect(function(){
        aChange()
    },[a])

    useEffect(function(){
        bChange()
    },[b])


  return (
    <div className='ex-2-div'>
      <h1>a = {a}</h1>

      <button 
      onClick={()=>{
        setA(a+1)

      }}>Click</button>


      <h1>b = {b}</h1>

      <button 
      onClick={()=>{
        setB(b-1)

      }}>
        Click</button>

    </div>
  )
}

export default Ex_2
