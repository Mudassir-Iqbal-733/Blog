import React, { useContext, useEffect } from 'react'
import { Link, Outlet, useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar'
import { AuthContext } from '../context/AuthContext'
import { MoveLeft } from 'lucide-react'


const DashboardLayout = () => {
  const authCtx = useContext(AuthContext);
  const navigator = useNavigate();

  useEffect(() => {
    if (authCtx.isLogin === false) {
      navigator("/login")
    }
  }, []);

  if (authCtx.isLogin === true) {
    return (
      <div>
        <div className="bg-gray-100 text-gray-800 min-h-screen">
          {/* Navbar */}
          <Navbar />
          <div className="container mx-auto p-4">
            <header className="mb-6 text-center">
              <h2 className="text-4xl font-bold text-emerald-600">Admin Dashboard</h2>
              {/* <p className="text-gray-600">Insights, Stories, and Ideas</p> */}
            </header>
            <div className='child-components'>
              <Outlet />
            </div>
           <span > <Link className='flex font-medium' to="/"><MoveLeft />Go to Home</Link></span>
          </div>
        </div>
        
      </div>
    )
  }

}

export default DashboardLayout