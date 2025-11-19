import React, { useState } from 'react'

const Screen = () => {

    const [num,setNum] = useState(0)

    function increaseNum(){
        setNum(num+1)
        console.log(num)
    }

    function decreaseNum(){
        setNum(num-1)
        console.log(num)
    }

    function increaseByFive(){
        setNum(num+5)
        console.log(num)
    }

    function decreaseByFive(){
        setNum(num-5)
    }


  return (
    <div className='main'>
        <div className='screen'>
            <h1>{num}</h1>
        </div>
        <div className='btn'>
            <button onClick={increaseNum}>Increase</button>
            <button onClick={decreaseNum}>Decrease</button>
            <button onClick={increaseByFive}>Increase by 5</button>
            <button onClick={decreaseByFive}>Decrease by 5</button>
        </div>
    </div>
  )
}

export default Screen
