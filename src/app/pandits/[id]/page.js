'use client';

import React from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';

// Mock data testing ke liye (Real app me ye ID ke basis pr backend database se aayega)
const MOCK_PANDITS_DATA = {
  1: {
    name: "Pandit Rajesh Sharma",
    location: "Bhopal, MP",
    experience: 15,
    languages: ["Hindi", "Sanskrit"],
    bio: "Expert in Vedic rituals, Shrimad Bhagwat Katha, and Griha Pravesh Pujas. Serving the community for over 15 years with traditional accuracy.",
    rituals: [
      { name: "Satyanarayan Katha", price: 2100, duration: "2 Hours" },
      { name: "Griha Pravesh Puja", price: 5100, duration: "4 Hours" },
      { name: "Maha Havan", price: 3100, duration: "3 Hours" }
    ]
  },
  2: {
    name: "Pandit Alok Shastri",
    location: "Indore, MP",
    experience: 10,
    languages: ["Hindi", "English"],
    bio: "Specialized in corporate office pujas, Vastu Shanti, and digital consultation for mahurats. Modern approach with deep traditional roots.",
    rituals: [
      { name: "Satyanarayan Katha", price: 2500, duration: "2 Hours" },
      { name: "Vastu Shanti Puja", price: 7500, duration: "5 Hours" },
      { name: "Naamkaran Sanskar", price: 3500, duration: "2 Hours" }
    ]
  }
};

export default function PanditProfilePage() {
  const params = useParams();
  const id = params.id;
  
  // URL ID ke basis par right data fetch karna
  const pandit = MOCK_PANDITS_DATA[id];

  if (!pandit) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50">
        <h2 className="text-2xl font-bold text-gray-800">Pandit Profile Not Found</h2>
        <Link href="/" className="mt-4 text-orange-600 hover:underline">Go Back to Home</Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        
        {/* Profile Header Card */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8 mb-8 flex flex-col md:flex-row items-center md:items-start gap-6">
          <div className="w-24 h-24 bg-gradient-to-br from-orange-500 to-amber-500 rounded-full flex items-center justify-center text-white font-bold text-4xl shadow-md">
            {pandit.name[7] || pandit.name[0]}
          </div>
          <div className="flex-1 text-center md:text-left">
            <h2 className="text-3xl font-extrabold text-gray-900">{pandit.name}</h2>
            <p className="text-sm font-medium text-gray-500 mt-1">{pandit.location} • {pandit.experience} Years Experience</p>
            <div className="flex flex-wrap justify-center md:justify-start gap-2 mt-3">
              {pandit.languages.map((lang, idx) => (
                <span key={idx} className="text-xs bg-orange-50 text-orange-700 font-semibold px-3 py-1 rounded-full">
                  {lang}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Profile Main Body */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* About / Bio Section */}
          <div className="md:col-span-2 bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-4 pb-2 border-b border-gray-100">About Pandit Ji</h3>
            <p className="text-gray-600 leading-relaxed text-sm">{pandit.bio}</p>
          </div>

          {/* Side Ritual Booking Action */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex flex-col justify-between h-fit">
            <div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Need a Ceremony?</h3>
              <p className="text-xs text-gray-500 mb-4">Book customized slots directly with verified availability.</p>
            </div>
            <Link href="/booking" className="w-full bg-gradient-to-r from-orange-600 to-amber-500 hover:from-orange-700 hover:to-amber-600 text-white font-bold py-3 rounded-xl shadow-md transition text-center text-sm block">
              Proceed to Booking
            </Link>
          </div>

        </div>

        {/* Ritual Catalog / Services Offered */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mt-8">
          <h3 className="text-xl font-bold text-gray-900 mb-6 pb-2 border-b border-gray-100">Offered Rituals & Dakshina</h3>
          <div className="space-y-4">
            {pandit.rituals.map((ritual, idx) => (
              <div key={idx} className="flex justify-between items-center p-4 bg-gray-50 rounded-xl border border-gray-100 hover:border-orange-200 transition">
                <div>
                  <h4 className="font-bold text-gray-900 text-sm">{ritual.name}</h4>
                  <span className="text-xs text-gray-4xl text-gray-4xl text-gray-4xl text-gray-500">Duration: {ritual.duration}</span>
                </div>
                <div className="text-right">
                  <span className="text-md font-extrabold text-orange-600 block">₹{ritual.price}</span>
                  <Link href="/booking" className="text-xs text-amber-600 font-semibold hover:underline">Select</Link>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}