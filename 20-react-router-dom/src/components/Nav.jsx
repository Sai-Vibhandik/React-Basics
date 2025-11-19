import React from 'react'
import { Link, Links } from 'react-router-dom'

const Nav = () => {
  return (
    <div>

      <div className='nav'>
        <h3>React Router</h3>
        <div>

          {/* <a href="/">Home</a> .............// this will reload the page when we change the path 
          <a href="/about">About</a>
          <a href="/contact">Contact</a> */} 

          {/* To stop reloading everytime the path changes we use 'Link' tag provided by react-router-dom */}
            <Link to = '/'>Home</Link>
            <Link to='/about' >About</Link>
            <Link to='/contact' >Contact</Link>
            <Link to={'product'}>Product</Link> 
        
        </div>
      </div>
    </div>
  )
}

export default Nav
