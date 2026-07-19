import React from 'react';
import BookingForm from '../../components/BookingForm';

export default function BookingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-orange-50/30 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <BookingForm />
      </div>
    </div>
  );
}