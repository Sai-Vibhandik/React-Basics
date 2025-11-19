import React from 'react'
import Section1 from './components/Section1/Section1'
import Section2 from './components/Section2/Section2'

const App = () => {


  const users =[
    {
      img:'https://media.istockphoto.com/id/1493371876/photo/happy-indian-office-going-working-professional-sexy-beautiful-secretary-wearing-eyewear.jpg?s=612x612&w=0&k=20&c=nyfwRIC_HAYy1HzVCZcHN7THbMuoKKnCkfapuHQM5NE=',
      intro: '',
      color: 'royalblue',
      tag: 'Satisfied'
    },
    {
      img: 'https://media.istockphoto.com/id/637234046/photo/success-hard-work-gets-you-there.jpg?s=612x612&w=0&k=20&c=R9u9fB5XwQct2dSeimXuS13FLp_1DULFdFcQQ6Fvo_Q=',
      intro: '',
      color: 'lightseagreen',
      tag : 'Underserved'
    },
    {
      img: 'https://media.istockphoto.com/id/2163956876/photo/young-indian-businesswoman-professional-employee-using-pc-doing-online-banking-analysing-at.jpg?s=612x612&w=0&k=20&c=MUD6-K9x-oFT3fGvmL64AANk6oAOXPKFRRO05Qbi9hs=',
      intro: '',
      color: 'gray',
      tag : 'Underbanked'
    },
    {
      img: 'https://media.istockphoto.com/id/2207820767/photo/smiling-colleagues-cooperating-while-working-on-touchpad-in-the-office.jpg?s=612x612&w=0&k=20&c=vevyFkb2VvHHAp_c8qSEuOSZ6GHIDT6S3Ka_D1YkZoU=',
      intro: '',
      color: 'pink',
      tag : 'Undervalued'
    }
  ]

  return (
    <div>
      <Section1 users={users}/>
      <Section2 />
    </div>
  )
}

export default App
App