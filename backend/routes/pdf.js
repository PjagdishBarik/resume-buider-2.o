const express = require('express');
const puppeteer = require('puppeteer');
const path = require('path');
const fs = require('fs');
const Resume = require('../models/Resume');
const { findMockResume, updateMockResume } = require('../utils');
const router = express.Router();

// Middleware to add isMongoConnected to req
router.use((req, res, next) => {
  req.isMongoConnected = req.app.locals.isMongoConnected ? req.app.locals.isMongoConnected() : false;
  next();
});

// POST generate PDF for resume ID
router.post('/:resumeId', async (req, res) => {
  let browser = null;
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

    // Generate password
    const name = resume.userData?.personal?.name || 'User';
    const dob = resume.userData?.personal?.dob || '0000';

    // Load external styled template
    const templatePath = path.join(__dirname, '../templates/resume-pdf.html');
    let html = fs.readFileSync(templatePath, 'utf8');

    // Replace placeholders
    html = html.replace(/{{name}}/g, name);
    html = html.replace(/{{email}}/g, resume.userData?.personal?.email || '');
    html = html.replace(/{{phone}}/g, resume.userData?.personal?.phone || '');

    // Skills HTML
    const skillsHtml = Array.isArray(resume.userData?.skills) 
      ? resume.userData.skills.filter(Boolean).map(skill => `<span class="skill">${skill}</span>`).join('')
      : '';
    html = html.replace(/{{skills}}/g, skillsHtml);

    // Experience HTML
    const experienceHtml = Array.isArray(resume.userData?.experience) 
      ? resume.userData.experience.map(exp => `
        <div class="experience-item">
          <h3 class="job-title">${exp.title || ''} - ${exp.company || ''}</h3>
          <p class="company-duration">${exp.duration || ''}</p>
        </div>
      `).join('')
      : '<p class="company-duration">No experience listed</p>';
    html = html.replace(/{{experience}}/g, experienceHtml);

    // Education HTML
    const educationHtml = Array.isArray(resume.userData?.education) 
      ? resume.userData.education.map(edu => `
        <div class="education-item">
          <h3 class="job-title">${edu.degree || ''}</h3>
          <p class="company-duration">${edu.institution || ''} (${edu.year || ''})</p>
        </div>
      `).join('')
      : '<p class="company-duration">No education listed</p>';
    html = html.replace(/{{education}}/g, educationHtml);

    // Puppeteer - simplified reliable config for Windows
    browser = await puppeteer.launch({
      headless: true,
      args: [
        '--no-sandbox',
        '--disable-setuid-sandbox',
        '--disable-dev-shm-usage',
        '--disable-gpu',
        '--no-first-run'
      ]
    });

    const page = await browser.newPage();
    await page.setContent(html, { waitUntil: 'domcontentloaded' });

    const pdfBuffer = await page.pdf({
      format: 'A4',
      printBackground: true,
      preferCSSPageSize: true
    });

    await browser.close();
    browser = null;

    // Update download count
    if (isMongoConnected) {
      resume.downloadCount = (resume.downloadCount || 0) + 1;
      await resume.save();
    } else {
      await updateMockResume(resumeId, { downloadCount: (resume.downloadCount || 0) + 1 });
    }

    // Send PDF
    res.set({
      'Content-Type': 'application/pdf',
      'Content-Disposition': `attachment; filename="${resumeId}.pdf"`,
      'Content-Length': pdfBuffer.length
    });
    res.send(pdfBuffer);

  } catch (err) {
    console.error('PDF Error:', err);
    if (browser) await browser.close().catch(() => {});
    res.status(500).json({ error: 'PDF generation failed', details: err.message });
  }
});

module.exports = router;

