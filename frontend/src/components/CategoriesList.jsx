import React from 'react'

const CategoriesList = ({category,setCategory}) => {
     const categories = ["Tech", "Travel", "Food", "Lifestyle", "Entertainment"];
    return (
        <div>
            <h3 className="text-lg font-semibold text-emerald-700 mb-4">
              Categories
            </h3>
            <ul className="space-y-3">
              <li className="px-3 py-2 bg-gray-100 rounded hover:bg-emerald-100 cursor-pointer transition">
                <a href="#" onClick={(e)=>{
                  e.preventDefault()
                  setCategory(null)
                }}>All Posts</a>
              </li>
              {categories.map((cat, i) => (
                <li key={i} className="px-3 py-2 bg-gray-100 rounded hover:bg-emerald-100 cursor-pointer transition">
                <a  href="#" onClick={(e)=>{
                  e.preventDefault()
                   setCategory(cat.toLocaleLowerCase())
                }}>{cat}</a>
              </li>
              ))}
            </ul>
        </div>
    )
}

export default CategoriesList



 