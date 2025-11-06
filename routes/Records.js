const express = require('express');
const router = express.Router();
const { Records, Registration } = require('../models');

// GET all records with registration info
router.get('/', async (req, res) => {
  try {
    const records = await Records.findAll({
      include: ['registration'],
    });
    res.json(records);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST new record
router.post('/', async (req, res) => {
  try {
    const record = await Records.create(req.body);
    res.status(201).json(record);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
