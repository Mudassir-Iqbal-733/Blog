import React from 'react'
import HeroImg from '../assets/hero-img.jpg'

const HeroSection = () => {
  return (
    <div 
      className="relative h-[70vh] bg-cover bg-center" 
      style={{ backgroundImage: `url(${HeroImg})` }}
    >
      {/* Black overlay with opacity */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* Text content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center text-white px-4">
        <h1 className="text-3xl sm:text-5xl font-bold mb-4">
          Welcome to Our Blog
        </h1>
        <p className="max-w-2xl text-lg sm:text-xl">
          Discover insightful articles, explore diverse categories, and stay updated with the latest posts. 
          We share knowledge, stories, and ideas to inspire your journey.
        </p>
      </div>
    </div>
  )
}

export default HeroSection
