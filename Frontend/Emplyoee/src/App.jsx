import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import ListAllEmployee from './Component/ListAllEmployee'
import Header from './Component/Header'
import Footer from './Component/Footer'
import { createBrowserRouter,RouterProvider } from "react-router-dom"
import NewEmp from './Component/NewEmp'

function App() {
  

  const router = createBrowserRouter([
    {
      path:"/",
      element:<ListAllEmployee/>
   },{
    path:"/emp",
    element:<ListAllEmployee/>
   },{
    path:"/add",
    element:<NewEmp/>
   },{
    path:"/update/:id",
    element:<NewEmp/>
   }
])

  return (
    <>
      <Footer/>
      <Header/>
      <RouterProvider router={router}></RouterProvider>
      
    </>
  )
}

export default App
