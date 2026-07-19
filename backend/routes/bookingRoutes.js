const express = require('express');
const router = express.Router();
const Booking = require('../models/Booking');

// 1. CREATE: New Booking API Endpoint (POST /api/bookings)
router.post('/', async (req, res) => {
  try {
    const { fullName, phone, date, time, address } = req.body;
    
    const newBooking = new Booking({
      fullName,
      phone,
      date,
      time,
      address
    });

    const savedBooking = await newBooking.save();
    res.status(201).json({ success: true, data: savedBooking });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error processing booking', error: error.message });
  }
});

// 2. READ: Get All Bookings for Dashboard (GET /api/bookings)
router.get('/', async (req, res) => {
  try {
    const bookings = await Booking.find().sort({ createdAt: -1 });
    res.status(200).json({ success: true, data: bookings });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error fetching bookings' });
  }
});

module.exports = router;