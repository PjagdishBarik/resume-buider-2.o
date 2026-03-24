const mongoose = require('mongoose');

const resumeSchema = new mongoose.Schema({
  resumeId: { type: String, unique: true, required: true },
  userData: {
    personal: {
      name: String,
      email: String,
      phone: String,
      dob: String // for password
    },
    skills: [String],
    experience: [{
      title: String,
      company: String,
      duration: String
    }],
    education: [{
      degree: String,
      institution: String,
      year: String
    }],
    // other sections...
  },
  analytics: {
    wordCount: Number,
    charCount: Number,
    readingTime: Number
  },
  shareHistory: [{
    method: String,
    recipient: String,
    timestamp: { type: Date, default: Date.now }
  }],
  downloadCount: { type: Number, default: 0 },
  expiresAt: Date,
  createdAt: { type: Date, default: Date.now },
  lastEdited: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Resume', resumeSchema);

