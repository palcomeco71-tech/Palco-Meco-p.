const express = require('express');
const router = express.Router();
const { Conference, Registration } = require('../models');

// GET all conferences with registrations
router.get('/', async (req, res) => {
  try {
    const conferences = await Conference.findAll({
      include: ['registrations'],
    });
    res.json(conferences);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST new conference
router.post('/', async (req, res) => {
  try {
    const conference = await Conference.create(req.body);
    res.status(200).json(conference);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
