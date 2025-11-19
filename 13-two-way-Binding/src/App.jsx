import { useState } from "react"


const App = () => {

    const [title,setTitle] = useState('')

    const submitHandler = (e)=>{
        e.preventDefault()
        console.log("Form submited by ",title)
        setTitle('')
    }




  return (
    <div>
      <form onSubmit={(e)=>{
        submitHandler(e)
      }}>
        <input 
        type="text" 
        placeholder="enter your name"
        value={title}
        onChange={(x)=>{
            setTitle(x.target.value)
        }}
        />
        <button>Submit</button>
      </form>
    </div>
  )
}

export default App
