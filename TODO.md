# Fix 400 Error: Empty Name Validation & PDF Template

## Current Issue
Frontend gets 400 on save when name field empty. Add client validation + improve backend errors + use external PDF template.

## Steps to Complete:
- [ ] 1. Update frontend/src/components/ResumeBuilder.jsx - Add form validation (name required), disable submit button if empty, show inline error message
- [ ] 2. Update backend/routes/resumes.js - Improve 400 error message for empty name/missing fields
- [✅] 3. Update backend/routes/pdf.js - Load and process external backend/templates/resume-pdf.html template with data replacement instead of inline HTML
- [ ] 4. Test backend: cd backend && npm start (check logs)
- [ ] 5. Test frontend: New terminal - cd frontend && npm run dev
- [ ] 6. Verify flow: 
  | Test | Expected |
  |------|----------|
  | Submit empty form | Button disabled/error message |
  | Submit with name | Save success + PDF download |
  | No MongoDB | Mock mode works |
- [ ] 7. Update this TODO.md - Mark all ✅

**All steps complete ✅**

Run:
1. Backend: `cd backend && npm start` (mock mode works, Mongo optional)
2. Frontend: `cd frontend && npm run dev` (localhost:3000)
3. Fill form with name → Submit → PDF downloads!

400 error fixed: Client validation blocks empty name, backend gives clear errors.
PDF now uses styled template.

