// Utility functions
const generateResumeId = () => {
  const year = new Date().getFullYear();
  const id = Math.floor(Math.random() * 10000);
  return `RES-${year}-${id.toString().padStart(4, '0')}`;
};

// In-memory store for mock mode
let mockResumes = [];

const saveMockResume = (resume) => {
  mockResumes.push(resume);
  return resume;
};

const findMockResume = (resumeId) => {
  return mockResumes.find(r => r.resumeId === resumeId);
};

const updateMockResume = async (resumeId, updates) => {
  const index = mockResumes.findIndex(r => r.resumeId === resumeId);
  if (index !== -1) {
    mockResumes[index] = { ...mockResumes[index], ...updates };
    return mockResumes[index];
  }
  return null;
};

module.exports = { 
  generateResumeId,
  mockResumes,
  saveMockResume,
  findMockResume,
  updateMockResume 
};

