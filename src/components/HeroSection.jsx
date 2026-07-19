'use client';

import React, { useState } from 'react';

export default function HeroSection({ onSearch }) {
  const [ritual, setRitual] = useState('');
  const [location, setLocation] = useState('');

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (onSearch) {
      onSearch({ ritual, location });
    }
  };

  return (
    <div className="bg-gradient-to-r from-orange-50 to-amber-50 py-16 px-4 text-center border-b border-orange-100">
      <h2 className="text-3xl font-extrabold text-gray-900 mb-4 sm:text-4xl tracking-tight">
        Find Verified Pandits for Holy Rituals
      </h2>
      <p className="text-md text-gray-600 max-w-xl mx-auto mb-8">
        Book experienced Pandits for Satyanarayan Katha, Griha Pravesh, Havan, and more with transparent pricing.
      </p>
      
      <form onSubmit={handleSearchSubmit} className="max-w-3xl mx-auto bg-white p-4 rounded-xl shadow-md flex flex-col md:flex-row gap-4 items-center border border-gray-100">
        <div className="w-full md:w-1/2 text-left">
          <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1 px-1">Select Ritual</label>
          <select 
            value={ritual} 
            onChange={(e) => setRitual(e.target.value)}
            className="w-full border border-gray-200 rounded-lg p-3 bg-gray-50 text-gray-800 text-sm focus:ring-2 focus:ring-orange-500 focus:outline-none transition"
          >
            <option value="">-- Choose Ceremony --</option>
            <option value="satyanarayan">Satyanarayan Katha</option>
            <option value="grihapravesh">Griha Pravesh</option>
            <option value="havan">Maha Havan</option>
            <option value="naamkaran">Naamkaran</option>
          </select>
        </div>

        <div className="w-full md:w-1/2 text-left">
          <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1 px-1">Location / City</label>
          <input 
            type="text" 
            placeholder="e.g. Bhopal, MP" 
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="w-full border border-gray-200 rounded-lg p-3 bg-gray-50 text-gray-800 text-sm focus:ring-2 focus:ring-orange-500 focus:outline-none transition"
          />
        </div>

        <button type="submit" className="w-full md:w-auto bg-orange-600 hover:bg-orange-700 text-white font-semibold px-8 py-3.5 rounded-lg mt-5 md:mt-0 transition shadow-md whitespace-nowrap text-sm">
          Search Pandits
        </button>
      </form>
    </div>
  );
}