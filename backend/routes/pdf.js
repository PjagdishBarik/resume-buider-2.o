const express = require('express');
const puppeteer = require('puppeteer');
const path = require('path');
const fs = require('fs');
const Resume = require('../models/Resume');
const router = express.Router();

// POST generate PDF for resume ID
router.post('/:resumeId', async (req, res) => {
  try {
    const { resumeId } = req.params;
    const resume = await Resume.findOne({ resumeId });

    if (!resume) {
      return res.status(404).json({ error: 'Resume not found' });
    }

    // Generate password: UserName-DOB
    const password = `${resume.userData.personal.name}-${resume.userData.personal.dob}`;

    // HTML template
    let html = fs.readFileSync(path.join(__dirname, '../templates/resume-pdf.html'), 'utf8');
    
    // Simple template replace (improve with handlebars later)
    html = html.replace('{{name}}', resume.userData.personal.name || 'N/A');
    html = html.replace('{{email}}', resume.userData.personal.email || '');
    html = html.replace('{{phone}}', resume.userData.personal.phone || '');
    
    let skillsHtml = '';
    if (resume.userData.skills) {
      skillsHtml = resume.userData.skills.map(skill => `<span class="skill">${skill}</span>`).join('');
    }
    html = html.replace('{{#skills}}...{{/skills}}', skillsHtml);

    // Puppeteer PDF
    const browser = await puppeteer.launch();
    const page = await browser.newPage();
    await page.setContent(html, { waitUntil: 'networkidle0' });

    const pdfBuffer = await page.pdf({
      format: 'A4',
      printBackground: true,
      margin: {
        top: '20px',
        bottom: '20px',
        left: '20px',
        right: '20px',
      },
      // Password (owner password for editing restrictions)
      ownerPassword: password,
    });

    await browser.close();

    // Update download count
    resume.downloadCount += 1;
    await resume.save();

    res.set({
      'Content-Type': 'application/pdf',
      'Content-Disposition': `attachment; filename="${resumeId}.pdf"`,
    });

    res.send(pdfBuffer);
    res.json({ 
      message: 'PDF generated', 
      password,
      downloadUrl: `/api/pdf/${resumeId}/download` 
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'PDF generation failed' });
  }
});

module.exports = router;

