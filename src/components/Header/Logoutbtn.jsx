import React from 'react'
import { useDispatch } from 'react-redux';
import authService from '../../appwrite/auth';
import { logout } from '../../store/authSlice';

function Logoutbtn() {

    const dispatch = useDispatch();

    const handleLogout = () => {
        // Dispatch the logout action 
        // if service succcessfully logout then only update the state
        authService.logout().then(()=>{
            dispatch(logout()) // directly call without store something
        })
    }
  return (
    <div>
        <button className='inline-block px-6 py-2 duration-200 hover:bg-blue-100 rounded-full' onClick={handleLogout}>
            Logout
            </button></div>
  )
}

export default Logoutbtn