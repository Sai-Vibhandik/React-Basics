import React from 'react'


// localStorage.setItem('user','Sai')  //It will Stay in browser even if we delete this line
// localStorage.setItem('age','22')

// const user = localStorage.getItem('user')
// const age = localStorage.getItem('age')
// console.log(user)
// console.log(age)

// localStorage.removeItem('user')   .............. // Removes the item form localStorage
// localStorage.removeItem('age')

// localStorage.clear() //..............Clears all the items in the localStorage

// const user ={
//   username: 'Sai',
//   age:23,
//   city:'Nashik'
// }

// localStorage.setItem('key1',JSON.stringify(user))

const obj = JSON.parse(localStorage.getItem('key1'))



console.log(obj)




const App = () => {
  return (
    <div>
      App
    </div>
  )
}

export default App
