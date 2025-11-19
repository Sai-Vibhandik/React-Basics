import React from 'react'


const submitHandler = (e)=>{
  e.preventDefault()
  console.log("Form Submitted")
}

const App = () => {
  return (
    <div>
      <form onSubmit= {(e)=>{
        submitHandler(e)
      }}>
        <input type="text" placeholder='enter your name'/>
        <button>Submit</button>
      </form>
    </div>
  )
}

export default App
