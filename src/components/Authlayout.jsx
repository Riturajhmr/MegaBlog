import React,{useState,useEffect} from 'react'
import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'


function  Protected({ children, authentication = true}) {

    const navigate = useNavigate()
    const [loader, setloader] = useState(true)
    const authstatus = useSelector(state => state.auth.status) 
    // ask from store that user is logged in or not

    //todo: make it more easy to understand.

    //another way: let authvalue = authstatus ===true ? true : false
    useEffect(() => {
        //true && (false !==true) = true, means not authenticated
        if(authentication && authstatus !== authentication){
            navigate("/login")
        } 
        //false && (true !== true) = false, means authenticated
        else if (!authentication && authstatus !== authentication) {
            navigate("/")
        }
        setloader(false)
    },[authstatus, navigate, authentication])

    return (
       loader ? <h1>Loading...</h1> : [children]
    )
}

export default  Protected
