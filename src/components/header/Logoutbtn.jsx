import React from 'react'
import {useDispatch} from 'react-redux'
import authservice from '../../appwrite/auth'
import {logout} from '../../store/authslice'

function Logoutbtn() {
    const dispatch = useDispatch()
    const logouthandler = () => {
        authservice.logout().then(() => {
            dispatch(logout())
            //it is use to update the important information at store 
        })
    }
    return (
        <div>
           <button className='inline-bock px-6 py-2 duration-200 hover:bg-blue-100 rounded-full'
           onClick={logouthandler}>
            Logout
            </button> 
        </div>
    )
}

export default Logoutbtn
