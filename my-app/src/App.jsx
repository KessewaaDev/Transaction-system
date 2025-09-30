

import './App.css'

import {  Route, createBrowserRouter, createRoutesFromElements, RouterProvider } from 'react-router-dom'
import Dashboard from './pages/Dashboard'
import Network from './pages/Network'
import Products from './pages/Products'
import Sales from './pages/Sales'
import Settings from './pages/Settings'
import Rootlayout from './layout/Rootlayout'


function App() {
const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path='/' element= {<Rootlayout />}>
      <Route index element= {<Dashboard />}/>
      <Route path='network' element= {<Network />}/>
      <Route path='products' element= {<Products />}/>
      <Route path='sales' element= {<Sales/>}/>
      <Route path='settings' element= {<Settings />}/>

    </Route>
  )
)
  

  return (
    <>
    <RouterProvider router={router} />
    </>
  )
}

export default App
