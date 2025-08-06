import React from 'react'
import { Link } from 'react-router-dom'

import meetingImg from '../assets/meetingImg.jpg'
import logo from '../assets/logo.jpg'


function Home() {

 
  return (
    <>
    <div>
      <div className="w-full h-[100px] bg-purple-300 p-5">
        <div className="flex justify-between items-center gap-3">
        <div className="flex gap-2 justify-start items-center ">
       <img src={logo} className='w-[60px] border-amber-50 border-2 rounded-full object-cover' />
       <h1 className='font-extrabold text-purple-950 '>MeetEase</h1>
      
        </div>
          <div className="flex justify-end gap-2">
            <button className='py-2 px-5 border-neutral-700 bg-purple-950 cursor-pointer text-white rounded-2xl '>Login </button>
          <button className='py-2 px-5 border-neutral-700 bg-white cursor-pointer text-purple-900 rounded-2xl '>Sign-up </button>
          </div>
        </div>
       
       
        </div>
        <div className="flex gap-3 text-center mt-10 items-center justify-center">
           <img src={meetingImg} className="w-[100px] border-amber-50 border-2 rounded-xl"/  >  
           <Link to='/navbar'><button className='py-2 px-5 border-neutral-700 bg-purple-950 cursor-pointer text-white rounded-2xl '>Start Organising </button></Link>
        </div>
        <p className='w-[700px] text-center mx-auto font-light text-purple-900  bg-purple-200 rounded-xl p-9 mt-5'>
           MeetEase lets users effortlessly schedule and manage meetings with clarity and precision. With a sleek interface, organizers can assign each meeting a name, a date, and a detailed description, while also flagging it as important or unimportant using priority tags. This ensures everyone can immediately see which meetings demand urgent attention and which are more casual or informational.
          Click on Start Oganising to get started.
        </p>
        
      </div>
      
            
    </>
  )
}

export default Home
