const express = require('express');
const router = express.Router();
const Resume = require('../models/Resume');
const { generateResumeId } = require('../utils');

// GET all resumes (admin)
router.get('/', async (req, res) => {
  try {
    const resumes = await Resume.find();
    res.json(resumes);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST create resume
router.post('/', async (req, res) => {
  try {
    const data = req.body;
    data.resumeId = generateResumeId();
    data.expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000); // 24h
    const resume = new Resume(data);
    await resume.save();
    res.json(resume);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Placeholder for other CRUD
router.get('/:id', async (req, res) => { /* impl */ });
router.put('/:id', async (req, res) => { /* impl */ });
router.delete('/:id', async (req, res) => { /* impl */ });

module.exports = router;

