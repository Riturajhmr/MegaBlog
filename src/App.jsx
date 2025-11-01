import React, {useState,useEffect} from "react"
import {useDispatch} from "react-redux"
import authservice from "./appwrite/auth"
import {login,logout } from "./store/authslice"
import {Header,Footer} from "./components/index"
import {Outlet} from 'react-router-dom'

function App() {
    const [loading,setloading] = useState(true);
    const dispatch = useDispatch()

    useEffect(() => {
     authservice.getcurrentuser()
     .then((userdata) => {
      if(userdata) {
        dispatch(login({userdata}))
      }else{
        dispatch(logout())
      }
     })
     .finally(() => setloading(false ))
    },[])

  return !loading ? (
    <div className="min-h-screen flex flex-wrap content-between bg-gray-400">
      <dev className="w-full block text-center">
         <Header/>
         <main>
          todo: <Outlet/>
         </main>
         <Footer/>
      </dev>
    </div>
  ) : null
}

export default App
