import React from 'react'
import { useNavigate } from 'react-router-dom'
import { Logo, Logoutbtn, Container } from '../index'
import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'

function Header() {

const navigate = useNavigate()
const authStatus =  useSelector((state)=>state.auth.status)
 
  const navItems = [
   {
      name: 'Home',
      slug: "/",
      active: true
    }, 
    {
      name: "Login",
      slug: "/login",
      active: !authStatus,
  },
  {
      name: "Signup",
      slug: "/signup",
      active: !authStatus,
  },
  {
      name: "All Posts",
      slug: "/all-posts",
      active: authStatus,
  },
  {
      name: "Add Post",
      slug: "/add-post",
      active: authStatus,
  },
  ]

  return (
    <header className='py-3 shadow bg-indigo-600 text-white'>
      <Container>
{/* //nav bar */}
<nav className='flex flex-wrap items-center gap-3'>
  <div className='mr-4'>
    <Link to='/'>
    <Logo width='100px' />
    </Link>
  </div>

  <ul className='flex ml-auto flex-wrap items-center gap-2'>
    {
      navItems.map((item)=>
      item.active && (
        <li key={item.name}>
          <button className='inline-bock px-6 py-2 duration-200 rounded-full text-white hover:bg-white/10' onClick={()=>{navigate(item.slug)}}>

       {item.name}
          </button>
        </li>
      ))
    }
    {
      //logout button
      authStatus && (
        <li>
          <Logoutbtn />
        </li>
      )
    }
  </ul>
</nav>
      </Container>
    </header>
  )
}


export default Header