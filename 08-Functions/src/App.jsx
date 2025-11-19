import React from 'react'


const App = () => {

  function btnClicked(){
    console.log("Btn is clicked");
    
  }

  function mouseEnter(){
    console.log("Mouse entered")
  }

  function inputChanging(val){   // val is received from function inputchanging which is called inside onChange function. 
    console.log(val)
  }

  function mouseVal(val1,val2){
    console.log(`X-value: ${val1} and Y-value: ${val2} `)
  }


  return (
    <div onMouseMove={(elem)=>{
      mouseVal(elem.clientX,elem.clientY)
    }} className='main'>



      <h1>Open Console first</h1>


      <button onMouseEnter={mouseEnter} onClick={btnClicked}>Change User</button>



      <button onClick={btnClicked} >Explore This</button>



      <button onClick={function(){
        console.log("function inside onClick")
      }}> Click Again!!</button>



      <button onClick={()=>{
        console.log("Arrow function inside onClick")
      }}>Press here!!</button>

      


      <input 
      onChange={function(elem){
        inputChanging(elem.target.value)
      }} type="text" placeholder='enter name'/>



    </div>
  )
}

export default App
