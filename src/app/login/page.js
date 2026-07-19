'use client';

import React, { useState } from 'react';
import Link from 'next/link';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    alert(`Logged in successfully as: ${email}`);
    // Backend JWT authentication endpoint integration yahan hogi
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center bg-gradient-to-b from-gray-50 to-orange-50/20 px-4">
      <div className="bg-white border border-gray-100 rounded-2xl shadow-xl p-6 md:p-8 w-full max-w-md">
        <h3 className="text-2xl font-bold text-gray-900 text-center mb-2">Welcome Back</h3>
        <p className="text-xs text-gray-500 text-center mb-6">Login to book rituals and manage requests</p>
        
        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-gray-600 uppercase mb-1">Email Address</label>
            <input 
              type="email" 
              required 
              placeholder="name@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border border-gray-300 rounded-xl p-3 bg-white text-gray-900 text-sm focus:ring-2 focus:ring-orange-500 focus:outline-none transition shadow-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-600 uppercase mb-1">Password</label>
            <input 
              type="password" 
              required 
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border border-gray-300 rounded-xl p-3 bg-white text-gray-900 text-sm focus:ring-2 focus:ring-orange-500 focus:outline-none transition shadow-sm"
            />
          </div>

          <button type="submit" className="w-full bg-gradient-to-r from-orange-600 to-amber-500 hover:from-orange-700 hover:to-amber-600 text-white font-bold py-3 rounded-xl shadow-lg transition duration-200 text-sm mt-2">
            Sign In
          </button>
        </form>

        <p className="text-xs text-gray-500 text-center mt-6">
          Don't have an account?{' '}
          <Link href="/register" className="text-orange-600 font-semibold hover:underline">
            Register here
          </Link>
        </p>
      </div>
    </div>
  );
}