import axios from "axios"
import React, { useEffect, useState } from "react"
import { useParams, useNavigate } from "react-router-dom"

const PostDetails = () => {
  const [post, setPost] = useState()
  const params = useParams()
  const navigate = useNavigate()

  useEffect(() => {
    axios
      .get(`http://localhost:3000/web/posts/${params.id}`)
      .then((res) => {
        setPost(res.data.post)
       
        
      })
      .catch((err) => {
        console.error("Error fetching post:", err.response?.data || err.message)
      })
  }, [params.id])

   console.log(post);

  if (!post) {
    return <p className="text-center text-gray-500 mt-80">Loading post...</p>
  }

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-50 px-4">
      <div className="max-w-2xl w-full bg-white border border-gray-200 rounded-lg shadow-md p-6">
        <img
          src={post.image}
          alt={post.title}
          className="w-full h-64 object-cover rounded-md mb-4"
        />
        <span className="inline-block bg-emerald-400 text-white text-sm font-medium px-3 py-1 rounded-full">
          {post.category}
        </span>
        <h2 className="text-2xl font-bold text-emerald-700 mb-2 text-center">
          {post.title}
        </h2>
        <div className="flex items-center justify-center gap-2 text-sm text-gray-500 mb-4">
          {post.authorId?.image && (
            <img
              src={post.authorId.image}
              alt={post.authorId.username}
              className="w-8 h-8 rounded-full object-cover"
            />
          )}
          <span className="font-medium">
            {post.authorId?.username || "Unknown"}
          </span>
          • {new Date(post.createdAt).toLocaleDateString()}
        </div>

        {/* Correct way to render HTML content */}
        <div
          className="text-gray-700 leading-relaxed text-justify"
          dangerouslySetInnerHTML={{ __html: post.content }}
        ></div>

        <div className="mt-6 flex justify-center">
          <button
            onClick={() => navigate(-1)}
            className="px-5 py-2 bg-emerald-700 text-white rounded-lg hover:bg-emerald-800 transition"
          >
            ← Back
          </button>
        </div>
      </div>
    </div>
  )
}

export default PostDetails
