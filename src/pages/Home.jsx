import React from 'react'
import { Link } from "react-router-dom";
import { UserContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
const Home = () => {
   const navigate = useNavigate();
    const { user,logOut } = UserContext();

    const handleGoogleSignOut = async () => {
    try {
        await logOut();
        navigate("/signin");
    } catch (error) {
    console.log(error);
    }
};
  return (
      <div className=' min-h-screen flex flex-col justify-center items-center'>
      <h1 className='text-2xl text-center font-bold pt-8 mb-6'>Home Page</h1>
      <div className='flex items-center justify-between gap-4'>
        {user != null ? <button onClick={handleGoogleSignOut} className="border-gray-50 cursor-pointer p-3 shadow-md rounded-2xl bg-gray-50 hover:bg-gray-200">Logout</button> :  <Link className="border-gray-50 p-2 shadow-md text-white rounded-2xl bg-blue-600 hover:bg-blue-200" to='/signin'>Sign In</Link> }
      {user != null && <Link to='/account' className="border-gray-50 p-2 shadow-md rounded-2xl bg-green-600 text-white hover:bg-green-200">Go to Account</Link>}
</div>

    </div>
  )
}
export default Home
