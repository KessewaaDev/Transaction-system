import { Outlet } from "react-router-dom"
import  '../App.css'
import Sidebar from "../Sidebar"
import Title from "../Title"


const Rootlayout = () => {
  return (
    <div>
      <div className='app-container'>
      <Title />
    </div>
    <div className='main-content'>
    <Sidebar />
    
    </div>
    <div className='content-area'>
      <Outlet />
  
    </div>

    </div>
  )
}

export default Rootlayout