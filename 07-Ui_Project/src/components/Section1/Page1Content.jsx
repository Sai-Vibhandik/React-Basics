import React from 'react'
import LeftContent from './LeftContent'
import RightContent from './RightContent'

const Page1Content = (props) => {
  return (
    <div className='pb-16 pt-6 px-4 h-[90vh] flex justify-between items-center gap-8 '>
      <LeftContent />
      <RightContent users={props.users} />
    </div>
  )
}

export default Page1Content
