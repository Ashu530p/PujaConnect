'use client';

import React from 'react';
import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          
          {/* Logo Section */}
          <div className="flex-shrink-0 flex items-center">
            <Link href="/" className="text-2xl font-bold text-orange-600 tracking-wide">
              Puja<span className="text-gray-700">Connect</span>
            </Link>
          </div>
          
          {/* Navigation Links */}
          <div className="hidden md:flex space-x-8 font-medium">
            <Link href="/" className="text-gray-600 hover:text-orange-600 transition">
              Home
            </Link>
            <Link href="/booking" className="text-gray-600 hover:text-orange-600 transition">
              Book Puja
            </Link>
          </div>
          
          {/* Authentication Links */}
          <div className="flex space-x-4 items-center">
            <Link 
              href="/login" 
              className="px-4 py-2 border border-orange-500 text-orange-500 rounded-md hover:bg-orange-50 transition text-sm font-medium flex items-center justify-center h-10"
            >
              Login
            </Link>
            <Link 
              href="/register" 
              className="px-4 py-2 bg-orange-600 text-white rounded-md hover:bg-orange-700 transition text-sm font-medium flex items-center justify-center h-10"
            >
              Register
            </Link>
          </div>
          
        </div>
      </div>
    </nav>
  );
}