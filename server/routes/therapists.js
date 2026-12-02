const express = require('express');
const router = express.Router();
const Therapist = require('../models/Therapist');
const { isDbConnected } = require('../config/db');
const { initialTherapists } = require('../seed/seedData');

// Memory fallback store (used when MongoDB is not connected)
let fallbackTherapists = [...initialTherapists.map((t, idx) => ({ ...t, _id: `t-${idx + 1}` }))];

// ── GET all ──────────────────────────────────────────────────────────────────
router.get('/', async (req, res) => {
  try {
    if (isDbConnected()) {
      const therapists = await Therapist.find().sort({ createdAt: -1 });
      return res.json(therapists);
    }
    return res.json(fallbackTherapists);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ── GET single ───────────────────────────────────────────────────────────────
router.get('/:id', async (req, res) => {
  try {
    if (isDbConnected()) {
      const therapist = await Therapist.findById(req.params.id);
      if (!therapist) return res.status(404).json({ message: 'Therapist not found' });
      return res.json(therapist);
    }
    const found = fallbackTherapists.find((t) => t._id === req.params.id);
    if (!found) return res.status(404).json({ message: 'Therapist not found' });
    return res.json(found);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ── POST create ──────────────────────────────────────────────────────────────
router.post('/', async (req, res) => {
  try {
    if (isDbConnected()) {
      const therapist = new Therapist(req.body);
      const saved = await therapist.save();
      return res.status(201).json(saved);
    }
    const newTherapist = { ...req.body, _id: `t-${Date.now()}` };
    fallbackTherapists.unshift(newTherapist);
    return res.status(201).json(newTherapist);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// ── PUT update ───────────────────────────────────────────────────────────────
router.put('/:id', async (req, res) => {
  try {
    if (isDbConnected()) {
      const updated = await Therapist.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true, runValidators: true }
      );
      if (!updated) return res.status(404).json({ message: 'Therapist not found' });
      return res.json(updated);
    }
    const idx = fallbackTherapists.findIndex((t) => t._id === req.params.id);
    if (idx === -1) return res.status(404).json({ message: 'Therapist not found' });
    fallbackTherapists[idx] = { ...fallbackTherapists[idx], ...req.body };
    return res.json(fallbackTherapists[idx]);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// ── DELETE ───────────────────────────────────────────────────────────────────
router.delete('/:id', async (req, res) => {
  try {
    if (isDbConnected()) {
      const deleted = await Therapist.findByIdAndDelete(req.params.id);
      if (!deleted) return res.status(404).json({ message: 'Therapist not found' });
      return res.json({ message: 'Therapist deleted' });
    }
    const before = fallbackTherapists.length;
    fallbackTherapists = fallbackTherapists.filter((t) => t._id !== req.params.id);
    if (fallbackTherapists.length === before) return res.status(404).json({ message: 'Therapist not found' });
    return res.json({ message: 'Therapist deleted' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
