import axios from'axios'
import { useState } from 'react'



const App = () => {

  const [data,setData] = useState([])

  const getData = async ()=>{
    const response = await axios.get('https://picsum.photos/v2/list')
    console.log(response.data)
    setData(response.data)
  } 


  return (
    <div className='main'>
      <button onClick={getData}>Get Data</button>
      <div className='dataDiv'>
        {data.map(function(elem,idx){
          return <h3 key={idx}> {idx} : Hello , {elem.author}</h3>
        })}
      </div>
    </div>
  )
}

export default App
