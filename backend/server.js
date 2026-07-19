const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const mongoose = require('mongoose');
const bookingRoutes = require('./routes/bookingRoutes');

dotenv.config();

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Database Connectivity (MongoDB)
mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/puja-connect')
  .then(() => console.log('MongoDB connection established successfully!'))
  .catch((err) => console.error('Database connection crash error:', err));

// Route Handlers Configuration
app.use('/api/bookings', bookingRoutes);

app.get('/', (req, res) => {
  res.send('PujaConnect Backend Server is running perfectly...');
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server successfully started on port ${PORT}`);
});