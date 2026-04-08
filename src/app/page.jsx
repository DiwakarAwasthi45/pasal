"use client"
import Link from 'next/link'
import React, { useEffect, useState } from 'react'

function Page() {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('https://dummyjson.com/products')
      .then(res => res.json())
      .then(res => {
        setData(res.products)
        setLoading(false)
      })
  }, [])

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen text-xl font-semibold">
        Loading products...
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4">
      <div className="max-w-7xl mx-auto">
        
        {/* Title */}
        <h1 className="text-3xl font-bold text-gray-800 mb-8 text-center">
          All Products
        </h1>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {data.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl shadow-md hover:shadow-xl transition duration-300 overflow-hidden"
            >
              
              {/* Image */}
              <div className="overflow-hidden">
                <img
                  src={item.thumbnail}
                  alt={item.title}
                  className="w-full h-48 object-cover hover:scale-105 transition duration-300"
                />
              </div>

              {/* Content */}
              <div className="p-4">
                <h2 className="text-lg font-semibold text-gray-800 line-clamp-1">
                  {item.title}
                </h2>

                <p className="text-green-600 font-bold text-lg mt-1">
                  ${item.price}
                </p>

                <p className="text-gray-500 text-sm mt-2 line-clamp-2">
                  {item.description}
                </p>

                {/* Button */}
                <Link href={`/product/${item.id}`}>
                  <button className="mt-4 w-full bg-green-600 text-white py-2 rounded-xl hover:bg-green-700 transition">
                    View Details
                  </button>
                </Link>
              </div>

            </div>
          ))}
        </div>

      </div>
    </div>
  )
}

export default Page