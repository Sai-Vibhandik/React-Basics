import React from 'react'

const RightCardContent = (props) => {
  return (
    <div className='absolute top-0 left-0 h-full w-full p-5 flex flex-col justify-between'>
        <h2 className='bg-white text-2xl font-medium rounded-full h-8 w-8 flex justify-center items-center'>{props.id+1}</h2>
        <div>
            <p className='text-shadow-2xs leading-relaxed text-white mb-10'>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Corrupti architecto nam a, laborum delectus quod!</p>
            <div className='flex justify-between'>
                <button style={{backgroundColor:props.color}} className=' text-white font-medium text-sm px-3 py-1 rounded-full '>{props.tag}</button>
                <button style={{backgroundColor:props.color}} className=' text-white text-sm font-medium px-3 py-1 rounded-full'><i className="ri-arrow-right-line"></i></button>
            </div>
        </div>

    </div>
    
  )
}

export default RightCardContent
