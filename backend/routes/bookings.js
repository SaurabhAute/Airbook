const express = require('express');
const Booking = require('../models/Booking');
const Flight = require('../models/Flight');
const { protect } = require('../middleware/authMiddleware');
const { sendBookingEmail } = require('../services/emailService');

const router = express.Router();

// @route   POST /api/bookings
// @desc    Create a new booking with payment processing & automated email confirmation
router.post('/', protect, async (req, res) => {
  const { flightId, passengers, totalAmount, paymentMethod } = req.body;

  try {
    const flight = await Flight.findById(flightId);

    if (!flight) {
      return res.status(404).json({ message: 'Flight not found' });
    }

    if (flight.seatsAvailable < passengers.length) {
      return res.status(400).json({ message: 'Not enough seats available' });
    }

    const bookingReference = 'AB-' + Math.random().toString(36).substring(2, 9).toUpperCase();
    const transactionId = 'TXN-' + Date.now().toString().slice(-6) + Math.random().toString(36).substring(2, 6).toUpperCase();

    const booking = await Booking.create({
      user: req.user._id,
      flight: flightId,
      passengers,
      bookingReference,
      totalAmount,
      paymentMethod: paymentMethod || 'Visa / Mastercard',
      paymentStatus: 'Completed',
      transactionId
    });

    // Update available seats
    flight.seatsAvailable -= passengers.length;
    await flight.save();

    // Trigger automated email dispatch
    const ticketHTML = await sendBookingEmail(req.user, flight, booking);

    res.status(201).json({
      ...booking._doc,
      ticketHTML
    });
  } catch (error) {
    console.error('Booking Creation Error:', error);
    if (error.name === 'ValidationError') {
      return res.status(400).json({ message: Object.values(error.errors).map(val => val.message).join(', ') });
    }
    res.status(500).json({ message: 'Server Error' });
  }
});

// @route   GET /api/bookings/mybookings
// @desc    Get logged in user's bookings
router.get('/mybookings', protect, async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user._id }).populate('flight');
    // Filter out bookings whose flight was deleted (e.g. by reseed)
    const validBookings = bookings.filter(b => b.flight !== null);
    res.json(validBookings);
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
});

// @route   PATCH /api/bookings/:id/cancel
// @desc    Cancel a booking and initiate refund
router.patch('/:id/cancel', protect, async (req, res) => {
  try {
    const booking = await Booking.findOne({ _id: req.params.id, user: req.user._id });
    
    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    if (booking.status === 'Cancelled') {
      return res.status(400).json({ message: 'Booking is already cancelled' });
    }

    booking.status = 'Cancelled';
    booking.refundStatus = 'Processing';
    await booking.save();

    // Optionally: restore flight seats here
    const flight = await Flight.findById(booking.flight);
    if (flight) {
      flight.seatsAvailable += booking.passengers.length;
      await flight.save();
    }

    res.json(booking);
  } catch (error) {
    console.error('Cancellation Error:', error);
    res.status(500).json({ message: 'Server Error' });
  }
});

module.exports = router;
