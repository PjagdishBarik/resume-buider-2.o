// Utility functions
const generateResumeId = () => {
  const year = new Date().getFullYear();
  const id = Math.floor(Math.random() * 10000);
  return `RES-${year}-${id.toString().padStart(4, '0')}`;
};

module.exports = { generateResumeId };

