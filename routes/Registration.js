const express = require('express');
const router = express.Router();
const { Registration, Attendee, Conference, Payment, Records } = require('../models');

// GET all registrations with associations
router.get('/', async (req, res) => {
  try {
    const registrations = await Registration.findAll({
      include: ['attendee', 'conference', 'payments', 'records'],
    });
    res.json(registrations);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST new registration
router.post('/', async (req, res) => {
  try {
    const registration = await Registration.create(req.body);
    res.status(201).json(registration);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
