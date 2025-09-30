import { Routes, Route } from 'react-router-dom'
import './index.css'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Signin from './pages/signin'
import Account from './pages/Account'
import { AuthContextProvider } from './context/AuthContext'
import Protected from './components/protected'
import SignUp from './pages/SignUp'
import AOS from "aos";
import "aos/dist/aos.css";

import { useEffect } from 'react'
function App() {

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
    });
  }, []);

  return (
    <div>
      <AuthContextProvider>
        <Navbar />
      <Routes>
        <Route path='/' element={<Home />} />
          <Route path='/signin' element={<Signin />} />
          <Route path='/signup' element={<SignUp />} />
          <Route path='/account' element={<Protected>
            <Account />
        </Protected>  } />
      </Routes>
      </AuthContextProvider>

    </div>
  )
}

export default App
