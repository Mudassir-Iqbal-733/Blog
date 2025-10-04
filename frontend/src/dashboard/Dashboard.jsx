import React, { useContext, useEffect, useState } from 'react'
import PostsDataTable from '../components/PostsDataTable'
import CategoriesList from '../components/CategoriesList'
import { AuthContext } from '../context/AuthContext'
import axios from 'axios'
import { toast } from 'react-toastify';



const Dashboard = () => {
  const[ posts , setPosts] = useState()
  const authCtx = useContext(AuthContext)

  const notifyError = (msg) => toast.error(msg, {
    position: "top-right",
    autoClose: 2000,
    hideProgressBar: false,
    closeOnClick: false
  });

  const notifySuccess = (msg) => toast.success(msg, {
    position: "top-right",
    autoClose: 2000,
    hideProgressBar: false,
    closeOnClick: false
  });

   useEffect(() => {

    axios.get("http://localhost:3000/web/posts/user/all", {
      headers: {
        "Authorization": `Bearer ${authCtx.token}`
      }
    }).then(res => {
      setPosts(res.data.posts);

    }).catch((err) => {
      // authentication failed 401 due to bad token  
      if (err.status === 401) {
        authCtx.logout();
        navigator("/");
      }
    })
  }, [posts]);

  const handleDelete = async (id) => {
  try {
    const res = await axios.delete(`http://localhost:3000/web/posts/${id}`, {
      headers: { "Authorization": `Bearer ${authCtx.token}` }
    });

    if (res.status === 200 || res.status === 204) {
      setPosts(prevPosts => prevPosts.filter((p) => p._id !== id));
      notifySuccess("Post successfully deleted");
    }

  } catch (error) {
  if (error.response?.status === 403) {
    notifyError("You don’t have permission to delete this post");
  } else if (error.response?.status === 401) {
    notifyError("Session expired, please log in again");
    authCtx.logout();
    navigate("/");
  } else {
    notifyError(error.response?.data?.message || "Delete failed");
  }
}}


  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 px-10 mt-30">
      {/* Main Content */}
      <main className="md:col-span-2 space-y-6">

        <PostsDataTable posts={posts} onDelete={handleDelete} />
        

      </main>

      {/* Sidebar */}
      <aside className="bg-white p-4 rounded-lg shadow">
        
        <CategoriesList />
      </aside>
      
    </div>
  )
}

export default Dashboard