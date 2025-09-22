import React from 'react'
import { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'

// To protect routes which require authentication

function AuthProtection({children, authentication = true}) {
const navigate = useNavigate();
const [loader , setLoader] = useState(true);
const authStatus = useSelector((state) => state.auth.status);

useEffect(()=>{
// if(authentication && authStatus !== authentication){
//     navigate('/login');
// }
// else if(!authentication && authStatus !== authentication){
//     navigate('/');
// }
// if(authStatus == true){
//     navigate('/');
// }
// else if(authStatus == false){
//     navigate('/login');
// }
  if(authentication && authStatus !== authentication){
            navigate("/login")
        } else if(!authentication && authStatus !== authentication){
            navigate("/")
        }
setLoader(false);

},[authStatus, navigate, authentication])

  return loader ? <div>Loading...</div> : <>{children}</>
}

export default AuthProtection