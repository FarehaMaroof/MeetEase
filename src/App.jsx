import React from 'react'
import {Routes,Route,Link} from 'react-router-dom'
import Home from './pages/Home'
import Prev from './pages/Prev'
import Error from './pages/Error'
import Navbar from './components/ui/Navbar'
// import CardPage from './pages/CardPage'




function App() {
  return (
   <>


   


   
   <Routes>
    <Route path="/" element={<Home/>} />
     <Route path="/navbar" element={<Navbar/>} />
      <Route path="*" element={<Error/>} />
      {/* <Route path="/CardPage" element={<CardPage/>}/>  */}
   </Routes>
   </>
  )
}

export default App
