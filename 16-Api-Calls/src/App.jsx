import axios from 'axios'

const App = () => {

  // 1) Basic => 
  
  async function getData(){
    const response = await fetch('https://jsonplaceholder.typicode.com/todos/1') // await - wait utill the response is received (code will not execute beyonf this line untill response is received ) 
    console.log( "Basic Function Response : ",response)

    const basic_data = await(response.json()) // beacuse .json() is also async function
    console.log("Basic function Data : ",basic_data)
  }



  // 2) Using Arrow function =>

    const arrow_func_data = async ()=>{
      const response_2 = await fetch('https://jsonplaceholder.typicode.com/todos/1')
      console.log("Arrow function Response",response_2)

      const arrow_data = await(response_2.json())
      console.log("Arrow Function data : ",arrow_data)
    }


    // 3) Using axios =>

    const axios_data = async ()=>{
      const response_3 = await axios.get('https://jsonplaceholder.typicode.com/todos/1')
      console.log("axios response : ",response_3)

      const axios_data = (response_3.data)
      console.log("axios Data : ",axios_data) // no need of .json()

      // else we can get it by destructuring : 
      
      // const {data} = await axios.get('https://jsonplaceholder.typicode.com/todos/1')
      // console.log(data)
    }

  


  return (
    <div>
      <h1>Open Console</h1>
      <button onClick={()=>{
        getData()
        arrow_func_data()
        axios_data()
      }}>Get Data</button>
    </div>
  )
}

export default App
