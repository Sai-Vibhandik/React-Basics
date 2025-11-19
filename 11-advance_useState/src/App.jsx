import React, { useState } from 'react'

const App = () => {

  const [obj,setObj] = useState({user:"Virat Kohli", age:36})

  const btnClicked = ()=>{
    const newObj = {...obj}
    newObj.user = "Rohit Sharma"
    newObj.age = 40
    setObj(newObj)
  }


  const [arr,setArr] = useState([10,20,30,40])

  const btnClicked2 = ()=>{
    const newArr = [...arr]
    newArr.push(500)
    newArr[0] = 111
    setArr(newArr)
  }


  const [obj2,setObj2] = useState({name:"Messi",age:42,country:"Argentina"})

  const btnClicked3 = ()=>{
    setObj2(prev => ({...prev,name:"Ronaldo",age:38}))
  }






  const [num,setNum] = useState(0)

  const btnClicked4 = ()=>{
    // setNum(num+1)
    // setNum(num+1)
    // setNum(num+1)
    // setNum(num+1)
    // setNum(num+1)

    //Batch Update
    setNum(prev => (prev+1))
    setNum(prev => (prev+1))
    setNum(prev => (prev+1))
    setNum(prev => (prev+2))
  }






  return (
    <div>
      <h1>{obj.user}, {obj.age}</h1>
      <button onClick={btnClicked}>Click</button>

      <h1>{arr.join(", ")}</h1>
      <button onClick={btnClicked2}>click</button>

      <h1>{obj2.name}, {obj2.age}, {obj2.country} </h1>
      <button onClick={btnClicked3}>click</button>

      <h1>{num}</h1>
      <button onClick={btnClicked4}>click</button>



    </div>
  )
}

export default App
