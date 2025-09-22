import { useDispatch } from 'react-redux';
import './App.css'
import React, { useEffect, useState } from 'react';
import authService from './appwrite/auth';
import { login, logout } from './store/authSlice';
import { Footer, Header } from './components';
import { Outlet } from 'react-router-dom';

function App() {

const [loading, setLoading] = useState(true);

const dispatch = useDispatch()

useEffect(()=>{
authService.getCurrentUser()
.then((userData)=>{
  if(userData){
    //user is logged in
  dispatch(login(userData))
  } ///catch also
  else{
    //user is not logged in
    dispatch(logout())
  }
})
.catch((error) => {
  // This is expected when no user is logged in - not an actual error
  console.log("No active session - user not logged in");
  //user is not logged in
  dispatch(logout())
})
.finally(() => {
  setLoading(false) //set loading to false after checking user status
})
}, [])

  return loading ? (
    <div className='flex justify-center items-center h-screen'>
      <div className='text-2xl font-bold text-gray-700'>Loading...</div>
    </div>
  ) : (
    <div className='min-h-screen flex flex-wrap content-between bg-gray-400'>
      <div className='w-full block'>
        <Header />
        <main>
        {/* TODO:  */}
         <Outlet />
        </main>
  <Footer />
      </div>
    </div>
  );
}

export default App
