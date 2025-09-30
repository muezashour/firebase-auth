import { useContext, createContext, useState, useEffect } from "react";
import {
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
 onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
} from "firebase/auth";
import {auth} from '../firebase'

const AuthContext = createContext();

export const AuthContextProvider = ({ children }) => {
    const [user, setUser] = useState(null);

    const googleSignIn = () => {
        const provider = new GoogleAuthProvider();
        signInWithPopup(auth, provider);
    }

    const logOut = () => {
        return signOut(auth);
    }

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
            setUser(currentUser);
        });
        return () => {
            unsubscribe();
        };
    }, []);
    const signInWithEmail = async (email, password) => {
    return signInWithEmailAndPassword(auth, email, password);
};

const registerWithEmail = async (email, password) => {
    return createUserWithEmailAndPassword(auth, email, password);
};
    return(
        <AuthContext.Provider value={{ googleSignIn, logOut, user, signInWithEmail,registerWithEmail }}>{children}</AuthContext.Provider>
    )
};

export const UserContext = () => {
return useContext(AuthContext);
};
