import React from 'react'

const Navbar = () => {
  return (
    <div className='flex items-center justify-between px-14 pt-5 pb-10'>
      <h4 className='bg-black text-sm text-white px-6 py-2 rounded-full uppercase'>
        Target Audience
        </h4>
      <button className='bg-gray-200 px-3 py-2 text-sm uppercase rounded-full tracking-wider'>
        Digital Banking Platform
        </button>
    </div>
  )
}

export default Navbar
