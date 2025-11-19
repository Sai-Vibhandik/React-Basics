import React from 'react'

const Card = (props) => {
  return (
    <div className='card'>
        <img src={props.img}/>
        <h1>{props.user}, {props.age}</h1>
        <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Repellat, facilis dignissimos voluptatum provident dolores neque!</p>
        <button>View Profile</button>
      
    </div>
  )
}

export default Card
