import React from 'react';
import Link from 'next/link';

export default function PanditCard({ pandit }) {
  return (
    <div className="bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 flex flex-col justify-between">
      <div className="p-6">
        {/* Top Header: Avatar & Name */}
        <div className="flex items-center gap-4 mb-4">
          <div className="w-14 h-14 bg-gradient-to-br from-orange-500 to-amber-500 rounded-full flex items-center justify-center text-white font-bold text-xl shadow-inner">
            {pandit.name[0]}
          </div>
          <div>
            <h3 className="text-lg font-bold text-gray-900 leading-snug">{pandit.name}</h3>
            <p className="text-xs font-medium text-gray-500 flex items-center gap-1 mt-0.5">
              <span className="inline-block w-2 h-2 bg-green-500 rounded-full"></span>
              {pandit.location} • {pandit.experience} Yrs Exp
            </p>
          </div>
        </div>
        
        {/* Languages Section */}
        <div className="mb-4">
          <span className="text-[10px] font-bold uppercase tracking-wider bg-gray-100 px-2 py-0.5 rounded text-gray-500">
            Languages
          </span>
          <div className="flex flex-wrap gap-1.5 mt-1.5">
            {pandit.languages.map((lang, idx) => (
              <span key={idx} className="text-xs bg-orange-50 text-orange-700 px-2.5 py-0.5 rounded-full font-medium">
                {lang}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Pricing & Booking Button Footer */}
      <div className="flex justify-between items-center bg-gray-50 px-6 py-4 border-t border-gray-100">
        <div>
          <span className="text-[10px] uppercase tracking-wider font-bold text-gray-500 block">
            Dakshina
          </span>
          <span className="text-xl font-extrabold text-orange-600">₹{pandit.basePrice}</span>
        </div>
        
        {/* Connects to the Dynamic Profile Page */}
        <Link 
          href={`/pandits/${pandit.id}`} 
          className="bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-semibold px-4 py-2 rounded-xl text-xs shadow-sm transition-all duration-200 text-center"
        >
          View Profile
        </Link>
      </div>
    </div>
  );
}