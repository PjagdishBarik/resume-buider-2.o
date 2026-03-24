require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;

let isMongoConnected = false;

app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.static(path.join(__dirname, 'public')));

mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/resumebuilder')
  .then(() => {
    console.log('✅ MongoDB connected');
    isMongoConnected = true;
  })
  .catch(err => {
    console.log('⚠️ MongoDB not connected (using mock mode):', err.message);
    console.log('Resume saves will work via in-memory storage');
    isMongoConnected = false;
  });

app.use((req, res, next) => {
  req.isMongoConnected = isMongoConnected;
  next();
});

app.use((err, req, res, next) => {
  console.error('Server Error:', err.stack);
  res.status(500).json({ 
    error: 'Internal server error',
    details: process.env.NODE_ENV === 'development' ? err.message : undefined 
  });
});

app.get('/', (req, res) => {
  res.json({ 
    message: 'Resume Builder Backend Running!',
    mongoConnected: isMongoConnected 
  });
});

app.use('/api/resumes', require('./routes/resumes'));
app.use('/api/pdf', require('./routes/pdf'));

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

