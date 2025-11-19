import React from 'react'

const Navbar = (props) => {

    function changeTheme(){             // function to change the theme
        console.log('theme changed')
        props.setTheme('Dark')   
    }
  
    return (
    <div>
      <button onClick={changeTheme}>Change Theme</button>
    </div>
  )
}

export default Navbar
