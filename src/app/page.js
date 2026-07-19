'use client';

import React, { useState } from 'react';
import HeroSection from '../components/HeroSection';
import PanditCard from '../components/PanditCard';

// Sample static data testing ke liye
const MOCK_PANDITS = [
  {
    id: 1,
    name: "Pandit Rajesh Sharma",
    location: "Bhopal, MP",
    experience: 15,
    languages: ["Hindi", "Sanskrit"],
    basePrice: 2100
  },
  {
    id: 2,
    name: "Pandit Alok Shastri",
    location: "Indore, MP",
    experience: 10,
    languages: ["Hindi", "English"],
    basePrice: 3500
  }
];

export default function HomePage() {
  const [pandits, setPandits] = useState(MOCK_PANDITS);

  const handleSearch = (filters) => {
    console.log("Searching with filters:", filters);
    // Yahan backend API hit hogi baad me filtering ke liye
  };

  return (
    <div className="min-h-screen pb-12">
      <HeroSection onSearch={handleSearch} />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        <h3 className="text-2xl font-bold text-gray-900 mb-6">Available Pandits Nearby</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {pandits.map((pandit) => (
            <PanditCard key={pandit.id} pandit={pandit} />
          ))}
        </div>
      </div>
    </div>
  );
}