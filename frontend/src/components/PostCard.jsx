import React from "react";
import { Link } from "react-router-dom";

const PostCard = ({ post }) => {
  return (
    <div
      key={post._id}
      className="flex items-start border border-gray-200 rounded-lg shadow-md bg-white hover:shadow-lg transition p-4 gap-4"
    >
      {/* Image */}
      <img
        src={post?.image || "https://via.placeholder.com/150"}
        alt={post?.title || "Post image"}
        className="w-24 h-24 object-cover rounded-md flex-shrink-0"
      />

      {/* Content */}
      <div className="flex flex-col justify-between flex-1 min-w-0">
        {/* Title */}
        <Link to={`/post/${post._id}`}>
          <h2 className="text-lg font-semibold text-emerald-700 line-clamp-1">
            {post?.title}
          </h2>
        </Link>

        {/* Description */}
        <div
          className="text-gray-700 text-sm leading-relaxed line-clamp-2 mt-1"
          dangerouslySetInnerHTML={{ __html: post?.content || "" }}
        ></div>

        {/* Button */}
        <div className="mt-2">
          <Link
            to={`/post/${post._id}`}
            className="inline-block px-3 py-1 bg-emerald-700 text-white text-sm rounded hover:bg-emerald-800"
          >
            See Full Post..
          </Link>
        </div>
      </div>
    </div>
  );
};

export default PostCard;
