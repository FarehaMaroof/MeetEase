// import React from 'react'
// import { useSelector } from 'react-redux'
// import { useDispatch } from 'react-redux'
// import {remove} from '../redux/cardSlice'
// export default function CardPage() {
//     const {meetings}=useSelector((state)=>state.card)
   
//     const dispatch=useDispatch();

//     function handleRemove(){
//         dispatch(remove(meetings.id))

//     }
//     return (
//     <div>
//       <div className=" flex-col shadow-xl border-2 rounded-lg p-2 mt-20 w-[300px] h-[150px] mx-auto border-purple-950 gap-2 bg-purple-300 ">
//          <h1>Important meetings</h1>
        
//           {
//             meetings.map((meeting)=>(
//                <div>
//                 <h2>{meeting.title}</h2>
//                <p>{meeting.desc}</p>
//             <button onClick={()=>dispatch(remove(meeting.id))} className='text-red-800'>Delete</button>
//              </div>
             
//             ))
//           }
            
            
        

//       </div>
//     </div>
//   )
// }


// import React from 'react'
// import meetingImg from '../assets/meetingImg.jpg'

// function CardPage() {
//   return (
//     <div >
      
//      <img src="meetingImg.jpg" alt="" />
    
//     </div>
//   )
// }

// export default CardPage
