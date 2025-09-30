import React from 'react'
import { UserContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";


const Account = () => {
    const { logOut ,user } = UserContext();
    const navigate = useNavigate();
    const handleGoogleSignOut = async () => {
    try {
        await logOut();
        navigate("/signin");

    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className=' min-h-screen flex flex-col justify-center'>
      <div className=' w-[300px] m-auto flex flex-col items-center justify-between'>
        <h1 className='text-center text-2xl font-bold pt-12'>Account</h1>
        <div className='flex flex-col items-center justify-center mt-10'>


          <p className='text-center pt-8 font-serif flex flex-col items-center justify-center text-2xl'>
            Welcome, {user?.displayName || user?.email?.split("@")[0] }
  </p>
        </div>
        <button onClick={handleGoogleSignOut} className='border shadow-2xl hover:bg-red-500 bg-red-400 text-red-50 cursor-pointer rounded-2xl py-2 px-5 mt-10'>Logout</button>
    </div>
      </div>

)
}

export default Account
