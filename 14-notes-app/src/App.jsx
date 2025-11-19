import React, { useState } from 'react'
import { X } from 'lucide-react';

const App = () => {


  const [title,setTitle] = useState('')
  const [details,setDetails] = useState('')

  const [task,setTask] = useState([])

  const submitHandler = (e)=>{
    e.preventDefault()
    
    const copyTask = [...task] 
    copyTask.push({title,details})
    setTask(copyTask)

    setTitle('')
    setDetails('')
   
  }

  const deleteNote = (idx)=>{
    const copyTask_2 = [...task]
    copyTask_2.splice(idx,1)
    setTask(copyTask_2)
  }




  




  return (
    <div className='min-h-screen lg:flex bg-black text-white'> 
      <form 
      onSubmit={(e)=>{
        submitHandler(e)
      }} 
      className='flex gap-4 lg:w-1/2 items-start flex-col p-10'>
        <h1 className='text-3xl font-bold'>Add Notes</h1>


        {/* Heading vala input */}
        <input 
        type="text" 
        placeholder='Enter Heading' 
        className='px-5 w-full font-medium py-2 border-2 outline-none rounded'
        value={title}
        onChange={(e)=>{
          setTitle(e.target.value)
        }}
        />


        {/* details wala text */}
        <textarea 
        type="text" 
        placeholder='Enter details...' 
        className='px-5 w-full font-medium h-40 py-2 flex items-start flex-row border-2 outline-none rounded'
        value={details}
        onChange={(e)=>{
          setDetails(e.target.value)
        }}    
        />

        <button 
        className='bg-white active:scale-95 font-medium w-full outline-none text-black px-5 py-2 rounded'
        >
          Add Notes
        </button>

      </form>


    <div className="lg:w-1/2 lg:border-l-2 p-10"> 
      <h1 className="text-4xl font-bold">Recent Notes</h1> 
      <div className='flex flex-wrap items-start justify-start gap-5 mt-6 h-90% overflow-auto'>
        {task.map(function(elem,idx){
          return <div key={idx} 
            className="flex justify-between flex-col items-start relative  h-52 w-40 rounded-xl text-black pt-8 pb-2 px-5 bg-cover 
            bg-[url('https://static.vecteezy.com/system/resources/previews/010/793/873/non_2x/a-lined-note-paper-covered-with-transparent-tape-on-a-yellow-background-with-a-white-checkered-pattern-free-png.png')]">

            <div 
            className='overflow-y-auto -mr-2 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]'>
              <h3 className='leading-tight text-xl font-bold'>{elem.title}</h3>
              <p className='mt-2 leading-tight text-xs font-semibold text-gray-700'>
                {elem.details}</p>
            </div>

            <button 
            onClick={()=>{
              deleteNote(idx)
            }} 
            className='w-full mt-2 cursor-pointer active:scale-95 bg-red-600 text-xs rounded font-bold text-white'>Delete Note</button>
            
          </div>

        })}
      </div> 
    </div>

</div>
  )
}

export default App
