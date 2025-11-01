import React from 'react'
import {Container,Logo,Logoutbtn} from '../index'
import { useNavigate } from 'react-router-dom'
import {useSelector} from 'react-redux'
import { Link } from 'react-router-dom'

function Header() {
    const authstatus = useSelector((state) => state.auth.status)
    const navigate = useNavigate()

    const navitems = [
        {
          name: 'Home',
          slug: "/",
          active: true
        }, 
        {
          name: "Login",
          slug: "/login",
          active: !authstatus,
      },
      {
          name: "Signup",
          slug: "/signup",
          active: !authstatus,
      },
      {
          name: "All Posts",
          slug: "/all-posts",
          active: authstatus,
      },
      {
          name: "Add Post",
          slug: "/add-post",
          active: authstatus,
      },
      ]


    return (
        <header className='py-3 shadow bg-gray-500'>
            <Container>
                <nav className='flex'>
                    <div className='mr-4'>
                        <Link to='/'>
                            <Logo width='70px'/>
                        </Link>
                    </div>
                    <ul className='flex ml-auto'>
                        {navitems.map((item) =>
                        item.active ?(
                            <li>
                            <li key={item.name}>
                                <button
                                onClick={() => navigate(item.slug)}
                                className='inline-bock px-6 py-2 duration-200 hover:bg-blue-100 rounded-full'>
                                    {item.name}
                                </button>
                            </li>
                            </li>
                        ) :null
                    )}
                    {authstatus && (
                        <li>
                            <Logoutbtn/>
                        </li>
                    )}
                    </ul>
                </nav>
            </Container>
        </header>
    )
}

export default Header

//key should be apply where, the html tag is repeating.
// {authstatus && ()} this function is work only when authstatus is true, otherwise not.