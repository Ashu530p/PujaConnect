'use client';

import React, { useState } from 'react';

export default function BookingForm() {
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    pujaType: 'satyanarayan',
    date: '',
    time: '',
    address: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Puja Booking Requested successfully for ${formData.fullName}!`);
    console.log("Booking Data Sent to Backend:", formData);
  };

  return (
    <div className="bg-white border border-gray-100 rounded-2xl shadow-xl p-6 md:p-8 max-w-xl mx-auto">
      <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
        Book Your Holy Ritual
      </h3>
      
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">Your Full Name</label>
          <input 
            type="text" 
            required 
            placeholder="Enter your name"
            value={formData.fullName}
            onChange={(e) => setFormData({...formData, fullName: e.target.value})}
            className="w-full border border-gray-300 rounded-xl p-3 bg-white text-gray-900 text-sm focus:ring-2 focus:ring-orange-500 focus:border-orange-500 focus:outline-none transition shadow-sm"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">Phone Number</label>
          <input 
            type="tel" 
            required 
            placeholder="Enter mobile number"
            value={formData.phone}
            onChange={(e) => setFormData({...formData, phone: e.target.value})}
            className="w-full border border-gray-300 rounded-xl p-3 bg-white text-gray-900 text-sm focus:ring-2 focus:ring-orange-500 focus:border-orange-500 focus:outline-none transition shadow-sm"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Select Date</label>
            <input 
              type="date" 
              required 
              value={formData.date}
              onChange={(e) => setFormData({...formData, date: e.target.value})}
              className="w-full border border-gray-300 rounded-xl p-3 bg-white text-gray-900 text-sm focus:ring-2 focus:ring-orange-500 focus:border-orange-500 focus:outline-none transition shadow-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Select Time</label>
            <input 
              type="time" 
              required 
              value={formData.time}
              onChange={(e) => setFormData({...formData, time: e.target.value})}
              className="w-full border border-gray-300 rounded-xl p-3 bg-white text-gray-900 text-sm focus:ring-2 focus:ring-orange-500 focus:border-orange-500 focus:outline-none transition shadow-sm"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">Puja Venue Address</label>
          <textarea 
            rows="3" 
            required 
            placeholder="Complete address where puja will be conducted"
            value={formData.address}
            onChange={(e) => setFormData({...formData, address: e.target.value})}
            className="w-full border border-gray-300 rounded-xl p-3 bg-white text-gray-900 text-sm focus:ring-2 focus:ring-orange-500 focus:border-orange-500 focus:outline-none transition resize-none shadow-sm"
          ></textarea>
        </div>

        <button type="submit" className="w-full bg-gradient-to-r from-orange-600 to-amber-500 hover:from-orange-700 hover:to-amber-600 text-white font-bold py-3.5 rounded-xl shadow-lg transition duration-200 text-sm mt-2">
          Confirm Booking Request
        </button>
      </form>
    </div>
  );
}