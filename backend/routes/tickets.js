const express = require('express');
const Ticket = require('../models/Ticket');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

// @route   POST /api/tickets
// @desc    Create a new support ticket / enquiry
router.post('/', protect, async (req, res) => {
  const { type, subject, description } = req.body;

  try {
    const ticket = await Ticket.create({
      user: req.user._id,
      type,
      subject,
      description,
      status: 'Open',
      responses: []
    });

    res.status(201).json(ticket);
  } catch (error) {
    console.error('Ticket Creation Error:', error);
    if (error.name === 'ValidationError') {
      return res.status(400).json({ message: Object.values(error.errors).map(val => val.message).join(', ') });
    }
    res.status(500).json({ message: 'Server Error' });
  }
});

// @route   GET /api/tickets
// @desc    Get all tickets for the logged in user
router.get('/', protect, async (req, res) => {
  try {
    const tickets = await Ticket.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(tickets);
  } catch (error) {
    console.error('Ticket Fetch Error:', error);
    res.status(500).json({ message: 'Server Error' });
  }
});

// @route   POST /api/tickets/:id/reply
// @desc    Add a message to a ticket
router.post('/:id/reply', protect, async (req, res) => {
  const { content } = req.body;

  try {
    const ticket = await Ticket.findOne({ _id: req.params.id, user: req.user._id });
    if (!ticket) {
      return res.status(404).json({ message: 'Ticket not found' });
    }

    ticket.responses.push({
      sender: 'User',
      content
    });

    // Automatically change status to In Progress if it was Open
    if (ticket.status === 'Open') {
      ticket.status = 'In Progress';
    }

    await ticket.save();

    res.json(ticket);
  } catch (error) {
    console.error('Ticket Reply Error:', error);
    res.status(500).json({ message: 'Server Error' });
  }
});

module.exports = router;
