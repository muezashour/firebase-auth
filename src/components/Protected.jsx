import React from 'react'
import { Navigate } from "react-router-dom";

import { UserContext } from "../context/AuthContext";

const Protected = ({children}) => {
    const { user } = UserContext();

    if (!user) {
        return <Navigate to='/signin' />;
    }
return children
}

export default Protected
