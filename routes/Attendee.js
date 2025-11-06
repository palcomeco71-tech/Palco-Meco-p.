const express = require('express');
const router = express.Router();
const { Attendee, Registration } = require('../models');

// GET all attendees with their registrations
router.get('/', async (req, res) => {
  try {
    const attendees = await Attendee.findAll({
      include: ['registrations'],
    });
    res.json(attendees);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST new attendee
router.post('/', async (req, res) => {
  try {
    const attendee = await Attendee.create(req.body);
    res.status(201).json(attendee);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
