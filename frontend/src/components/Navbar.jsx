import React, { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { AuthContext } from "../context/AuthContext";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const authCtx = useContext(AuthContext);
  const navigator = useNavigate()

  return (
    <nav className="bg-emerald-700 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* Logo / Brand */}
          <div className="flex-shrink-0 text-2xl font-bold">
            <Link to="/">Mudassir</Link>
          </div>

          {/* Desktop Links */}
          {authCtx.isLogin ? (
          <div className="hidden md:flex space-x-6 items-center" >
            <button
             onClick={()=> navigator("/dashboard")}
              className="hidden md:inline-block px-3 py-1 rounded bg-white text-emerald-700 hover:bg-gray-100"
            >
              Dashboard
            </button>
            <button
              onClick={()=> navigator("post/create")}
              className="hidden md:inline-block px-3 py-1 rounded bg-amber-400 text-emerald-700 hover:bg-gray-100"
            >
             Create Post
            </button>
            <button
              onClick={()=> {
                authCtx.logout()
                navigator("/")
              }}
              className="hidden md:inline-block px-3 py-1 rounded bg-lime-500 text-emerald-700 hover:bg-gray-100"
            >
            Logout
            </button>
            </div>
          ) : (
            <div className="hidden md:flex space-x-6 items-center">
              <button
                onClick={()=> navigator("/login")}
                className="px-3 py-1 rounded bg-white text-emerald-700 hover:bg-gray-100"
              >
                Login
              </button>
              <button
               onClick={()=> navigator("/signup")}
                className="px-3 py-1 rounded bg-yellow-400 text-emerald-900 hover:bg-yellow-300"
              >
                Signup
              </button>
            </div>
          )}

          {/* Mobile Toggle Button */}
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)}>
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-emerald-600 px-4 pb-4 space-y-2">
         <button
              
              className="block py-2 w-full rounded bg-white text-emerald-700 text-center"
             onClick={()=> {
                navigator("/")
              }}
            >
             Home
            </button>
          
          

          {/* Mobile Auth Links */}
          {authCtx.isLogin ? (
           <>
            <Link
              to="/dashboard"
              className="block py-2 rounded bg-white text-emerald-700 text-center"
              onClick={() => setIsOpen(false)}
            >
              Dashboard
            </Link>
             <Link
              to="/post/create"
              className="block py-2 rounded bg-white text-emerald-700 text-center"
              onClick={() => setIsOpen(false)}
            >
              Create Post
            </Link>
             <button
              
              className="block py-2 w-full rounded bg-white text-emerald-700 text-center"
             onClick={()=> {
                authCtx.logout()
                navigator("/")
              }}
            >
              Logout
            </button>
           </>
          ) : (
            <>
              <Link
                to="/login"
                className="block py-2 rounded bg-white text-emerald-700 text-center"
                onClick={() => setIsOpen(false)}
              >
                Login
              </Link>
              <Link
                to="/signup"
                className="block py-2 rounded bg-yellow-400 text-emerald-900 text-center"
                onClick={() => setIsOpen(false)}
              >
                Signup
              </Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
