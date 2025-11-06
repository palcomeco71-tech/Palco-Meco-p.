const express = require('express');
const router = express.Router();
const { Payment, Registration } = require('../models');

// GET all payments with registration info
router.get('/', async (req, res) => {
  try {
    const payments = await Payment.findAll({
      include: ['registration'],
    });
    res.json(payments);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST new payment
router.post('/', async (req, res) => {
  try {
    const payment = await Payment.create(req.body);
    res.status(201).json(payment);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
