import React, { useEffect, useState } from 'react'


const Ex_1 = () => {
  const [num,setNum] = useState(0) 
  const [num2,setNum2] = useState(0)
  
    useEffect(function(){
    console.log("Ex-1 ka Use Effect is running....")
     },[num])
  
  
    return (
      <div className='ex-1-div'>
        <h1>num is : {num}</h1>
        <h1>num 2 is {num2}</h1>
  
        <button onMouseEnter={()=>{
          setNum(num+1)
        }}
        onMouseLeave={()=>{
          setNum2(num2+10)
        }}>
          Click!!</button>
  
      </div>
    )
  }

export default Ex_1
