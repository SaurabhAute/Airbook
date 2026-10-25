const mongoose = require('mongoose');

const BookingSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  flight: { type: mongoose.Schema.Types.ObjectId, ref: 'Flight', required: true },
  passengers: [{
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    passportNumber: { type: String }
  }],
  bookingReference: { type: String, required: true, unique: true },
  totalAmount: { type: Number, required: true },
  paymentMethod: { type: String, default: 'Visa / Mastercard' },
  paymentStatus: { type: String, enum: ['Pending', 'Completed', 'Failed'], default: 'Completed' },
  refundStatus: { type: String, enum: ['None', 'Processing', 'Refunded'], default: 'None' },
  transactionId: { type: String },
  status: { type: String, enum: ['Confirmed', 'Cancelled'], default: 'Confirmed' }
}, { timestamps: true });

module.exports = mongoose.model('Booking', BookingSchema);
