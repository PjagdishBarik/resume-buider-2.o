const express = require('express');
const router = express.Router();
const Resume = require('../models/Resume');
const { generateResumeId, saveMockResume, findMockResume } = require('../utils');

// Middleware to add isMongoConnected to req
router.use((req, res, next) => {
  req.isMongoConnected = req.app.locals.isMongoConnected ? req.app.locals.isMongoConnected() : false;
  next();
});

// GET connection status and all resumes (admin)
router.get('/', async (req, res) => {
  try {
    const isMongoConnected = req.isMongoConnected;
    if (isMongoConnected) {
      const resumes = await Resume.find({});
      res.json({ mongoConnected: true, resumes });
    } else {
      res.json({ mongoConnected: false, resumes: [] });
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST create resume
router.post('/', async (req, res) => {
  try {
  // Improved validation
    const errors = [];
    if (!req.body) errors.push('No data provided');
    if (!req.body.personal) errors.push('Personal info missing');
    if (!req.body.personal.name || req.body.personal.name.trim() === '') errors.push('Full name is required');
    
    if (errors.length > 0) {
      return res.status(400).json({ 
        error: 'Validation failed', 
        details: errors.join(', '),
        fix: 'Please fill your full name and try again'
      });
    }

    const userData = req.body;
    const resumeData = {
      userData,
      resumeId: generateResumeId(),
      expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000), // 24h
      downloadCount: 0,
      createdAt: new Date()
    };

    const isMongoConnected = req.isMongoConnected;
    let resume;

    if (isMongoConnected) {
      resume = new Resume(resumeData);
      await resume.save();
    } else {
      // Mock mode
      console.log('Using mock storage for resume:', resumeData.resumeId);
      resume = saveMockResume(resumeData);
    }

    console.log('Resume saved:', resume.resumeId);
    res.json(resume);
  } catch (err) {
    console.error('Save error:', err);
    res.status(500).json({ error: err.message });
  }
});

// GET resume by ID
router.get('/:resumeId', async (req, res) => {
  try {
    const { resumeId } = req.params;
    const isMongoConnected = req.isMongoConnected;

    let resume;
    if (isMongoConnected) {
      resume = await Resume.findOne({ resumeId });
    } else {
      resume = findMockResume(resumeId);
    }

    if (!resume) {
      return res.status(404).json({ error: 'Resume not found' });
    }
    res.json(resume);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Placeholder for other CRUD
router.put('/:id', async (req, res) => { res.status(501).json({ message: 'Not implemented' }); });
router.delete('/:id', async (req, res) => { res.status(501).json({ message: 'Not implemented' }); });

module.exports = router;

