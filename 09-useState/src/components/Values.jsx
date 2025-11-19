import React, { useState } from 'react'



const Values = () => {


    const [num,setNum] = useState(20)
    const [userName,setUserName] = useState("Triple H")
    const [users,setUsers] = useState([100,200,300,400])
    const [isChanged,setIsChanged]  =useState(false)
      
    function changeNum(){
      setNum(50)
      setUserName("Shawn Michaels")
      setUsers([20,30,100,])
      setIsChanged(true)
    }


  return (
    <div>
        <h1>
            Value of num is <span className={isChanged ? 'changed-val' : 'normal'}>{num}</span> <br /> 
            UserName is <span className={isChanged ? 'changed-val' : 'normal'}>{userName}</span> <br /> 
            Array is <span className={isChanged ? 'changed-val' : 'normal'}>{users.join(", ")}</span> 
        </h1>
        <button onClick={changeNum}>click</button>
    </div>
  )
}

export default Values
