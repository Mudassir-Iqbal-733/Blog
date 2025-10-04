import React, { useEffect, useState } from 'react'
import Navbar from '../components/Navbar'
import PostCard from '../components/PostCard';
import CategoriesList from '../components/CategoriesList';
import axios from 'axios';
import { useLoadingBar } from "react-top-loading-bar";
import { Button, DatePicker } from "antd";
import HeroSection from '../components/HeroSection';
import Footer from '../components/Footer';
const { RangePicker } = DatePicker;


const Home = () => {
  const [posts, setPosts] = useState([]);
  const [category ,setCategory] = useState()
  const [dateRange, setDateRange] = useState([]);
  const { start, complete } = useLoadingBar({
    color: "blue",
    height: 2,
  });
  


 
   useEffect(() => {
    let q = '';
    if (category != null) {
      q += `?category=${category}`;
    }


    const getAllPosts = () => {
      start()
      axios.get(`http://localhost:3000/web/posts/all${q}`).then((res) => {
        setPosts(res.data.posts)

      }).catch(er => console.log(er.message)).finally(() => {
        complete();
      })

    }

    getAllPosts();

  }, [category]);
 
  return (
    <div>
      <Navbar />
      
 
    <HeroSection />
      
      <div className="min-h-screen bg-gray-100 py-8 px-4 sm:px-6 lg:px-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">

          <div className="lg:col-span-2 space-y-6">
             {
              (posts.length <= 0) ? <p className='text-xl text-red-400 text-center'>No posts found</p> : null
            }
            {posts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>

          <aside className="bg-white border border-gray-200 rounded-lg shadow-md p-5 h-fit">
           <CategoriesList category={category} setCategory={setCategory} />
          </aside>

        </div>
        
      </div>
     
    </div>
  )
}

export default Home
