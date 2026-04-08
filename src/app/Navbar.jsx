"use client"
import Link from 'next/link'
import React, { useState } from 'react'

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <nav className="bg-green-950 text-white shadow-md sticky top-0 z-50">
      
      <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
        
        {/* Logo */}
        <h1 className="text-xl font-bold tracking-wide">
          <Link href="/">🌿 MySite</Link>
        </h1>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-8 font-medium">
          <li>
            <Link href="/" className="hover:text-green-300 transition">
              Home
            </Link>
          </li>
          <li>
            <Link href="/about" className="hover:text-green-300 transition">
              About
            </Link>
          </li>
          <li>
            <Link href="/contact" className="hover:text-green-300 transition">
              Contact
            </Link>
          </li>
        </ul>

      </div>
    </nav>
  )
}

export default Navbar