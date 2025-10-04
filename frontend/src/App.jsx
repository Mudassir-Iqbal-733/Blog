import { Route, Routes } from "react-router-dom"
import Signup from "./pages/Signup"
import Login from "./pages/Login"
import Home from "./pages/Home"
import DashboardLayout from "./dashboard/DashboardLayout"
import Dashboard from "./dashboard/Dashboard"
import PostDetails from "./components/PostDetails"
import CreatePost from "./components/CreatePost"
import { ToastContainer } from 'react-toastify';
import Footer from "./components/Footer"




const App = () => {
  return (
    <>
    <Routes>
      <Route path="/" element={<Home />} />
       <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/post/:id" element={<PostDetails />} />
        

      <Route path="/dashboard" element={<DashboardLayout />}>
        <Route index element={<Dashboard />} />
        <Route path="post/create" element={<CreatePost />} />
      </Route>
    </Routes>
    <ToastContainer />

     <Footer />
    </>
  )
}

export default App