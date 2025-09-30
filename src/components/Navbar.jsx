import React from "react";
import { Link } from "react-router-dom";
import { UserContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const Navbar = () => {

    const navigate = useNavigate();
    const { user, logOut } = UserContext();

    const handleGoogleSignOut = async () => {
    try {
        await logOut();
        navigate("/signin");
    } catch (error) {
    console.log(error);
    }
};
return (
    <div className="flex justify-between  w-full p-4 shadow-md fixed top-0 left-0 z-50 bg-white">
    <h1 className="text-center text-xl font-bold">
        <Link to='/'>Firebase Google Auth & Context</Link>
        </h1>
     


    </div>
);
};

export default Navbar;
