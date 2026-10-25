const mongoose = require('mongoose');

const MessageSchema = new mongoose.Schema({
  sender: { type: String, enum: ['User', 'Agent', 'System'], required: true },
  content: { type: String, required: true },
  timestamp: { type: Date, default: Date.now }
});

const TicketSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  type: { type: String, enum: ['Enquiry', 'Complaint', 'Custom Trip'], required: true },
  subject: { type: String, required: true },
  description: { type: String, required: true },
  status: { type: String, enum: ['Open', 'In Progress', 'Resolved'], default: 'Open' },
  responses: [MessageSchema]
}, { timestamps: true });

module.exports = mongoose.model('Ticket', TicketSchema);
