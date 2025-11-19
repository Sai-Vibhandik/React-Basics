import React from 'react'
import { useState } from 'react'
import { createContext } from 'react'
export const ThemeDataContext = createContext()   // 1) context Created

const ThemeContext = (props) => {

    const [theme,setTheme] = useState('light')
    

  return (
    <div>
        {/* --------2)Passing data----------- */}

      <ThemeDataContext.Provider value={[theme,setTheme]}>  
        {props.children}
      </ThemeDataContext.Provider>
    </div>
  )
}

export default ThemeContext
