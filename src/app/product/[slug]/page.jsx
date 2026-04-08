"use client"
import { useParams } from 'next/navigation'
import React, { useEffect, useState } from 'react'

function Page() {
  const { slug } = useParams()
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch(`https://dummyjson.com/products/${slug}`)
      .then(res => res.json())
      .then(res => {
        setData(res)
        setLoading(false)
      })
  }, [slug])

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen text-xl font-semibold">
        Loading...
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4">
      <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-lg overflow-hidden grid md:grid-cols-2 gap-6 p-6">
        
        {/* Image Section */}
        <div className="flex justify-center items-center">
          <img
            src={data.thumbnail}
            alt={data.title}
            className="rounded-xl w-full h-80 object-cover hover:scale-105 transition duration-300"
          />
        </div>

        {/* Content Section */}
        <div className="flex flex-col justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-800 mb-3">
              {data.title}
            </h1>

            <p className="text-gray-600 mb-4">
              {data.description}
            </p>

            <p className="text-2xl font-semibold text-green-600 mb-4">
              ${data.price}
            </p>

            <div className="flex items-center gap-2 mb-4">
              <span className="text-yellow-500 text-lg">⭐</span>
              <span className="text-gray-700">{data.rating}</span>
            </div>
          </div>

          {/* Buttons */}
          <div className="flex gap-4 mt-4">
            <button className="bg-green-600 text-white px-6 py-2 rounded-xl hover:bg-green-700 transition">
              Add to Cart
            </button>

            <button className="border border-gray-300 px-6 py-2 rounded-xl hover:bg-gray-100 transition">
              Buy Now
            </button>
          </div>
        </div>

      </div>
    </div>
  )
}

export default Page