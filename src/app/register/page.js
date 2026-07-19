'use client';

import React, { useState } from 'react';
import Link from 'next/link';

export default function RegisterPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'user', // Default customer account type
  });

  const handleRegister = (e) => {
    e.preventDefault();
    alert(`Account created successfully for ${formData.name} as a ${formData.role}!`);
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center bg-gradient-to-b from-gray-50 to-orange-50/20 px-4">
      <div className="bg-white border border-gray-100 rounded-2xl shadow-xl p-6 md:p-8 w-full max-w-md">
        <h3 className="text-2xl font-bold text-gray-900 text-center mb-2">Create Account</h3>
        <p className="text-xs text-gray-500 text-center mb-6">Join PujaConnect to start booking ceremonies</p>
        
        <form onSubmit={handleRegister} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-gray-600 uppercase mb-1">Full Name</label>
            <input 
              type="text" 
              required 
              placeholder="Enter your name"
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              className="w-full border border-gray-300 rounded-xl p-3 bg-white text-gray-900 text-sm focus:ring-2 focus:ring-orange-500 focus:outline-none transition shadow-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-600 uppercase mb-1">Email Address</label>
            <input 
              type="email" 
              required 
              placeholder="name@example.com"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              className="w-full border border-gray-300 rounded-xl p-3 bg-white text-gray-900 text-sm focus:ring-2 focus:ring-orange-500 focus:outline-none transition shadow-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-600 uppercase mb-1">Password</label>
            <input 
              type="password" 
              required 
              placeholder="Create secure password"
              value={formData.password}
              onChange={(e) => setFormData({...formData, password: e.target.value})}
              className="w-full border border-gray-300 rounded-xl p-3 bg-white text-gray-900 text-sm focus:ring-2 focus:ring-orange-500 focus:outline-none transition shadow-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-600 uppercase mb-1">Register As</label>
            <select 
              value={formData.role}
              onChange={(e) => setFormData({...formData, role: e.target.value})}
              className="w-full border border-gray-300 rounded-xl p-3 bg-white text-gray-900 text-sm focus:ring-2 focus:ring-orange-500 focus:outline-none transition shadow-sm"
            >
              <option value="user">Devotee / Customer (User)</option>
              <option value="pandit">Verified Pandit Ji</option>
            </select>
          </div>

          <button type="submit" className="w-full bg-gradient-to-r from-orange-600 to-amber-500 hover:from-orange-700 hover:to-amber-600 text-white font-bold py-3 rounded-xl shadow-lg transition duration-200 text-sm mt-2">
            Register Now
          </button>
        </form>

        <p className="text-xs text-gray-500 text-center mt-6">
          Already have an account?{' '}
          <Link href="/login" className="text-orange-600 font-semibold hover:underline">
            Sign In
          </Link>
        </p>
      </div>
    </div>
  );
}