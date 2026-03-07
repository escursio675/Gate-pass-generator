// import express from 'express';
// import upload from '../config/multer.js';
// import { protect } from '../middleware/auth.middleware.js';
// import {
//   createApplication,
//   getApplications,
//   updateApplicationStatus,
//   getMyApplication,
// } from '../controllers/application.controller.js';

// const router = express.Router();

// // Get logged-in intern's application
// router.get('/me', protect, getMyApplication);

// // Create application WITH documents
// router.post(
//   '/',
//   protect,
//   upload.fields([
//     { name: 'acceptance_letter', maxCount: 1 },
//     { name: 'college_id', maxCount: 1 },
//     { name: 'photo', maxCount: 1 },
//   ]),
//   createApplication
// );

// // Get applications by status (L&DC / Security / CISF)
// router.get('/', protect, getApplications);

// // Update application status
// router.patch('/:id/status', protect, updateApplicationStatus);

// export default router;


import express from 'express';
import upload from '../config/multer.js';
import {
  protect,
  authorize,
} from '../middleware/auth.middleware.js';

import {
  createApplication,
  getApplications,
  updateApplicationStatus,
  getMyApplication,
} from '../controllers/application.controller.js';

const router = express.Router();

/* ===================== INTERN ROUTES ===================== */

// Get logged-in intern's application
router.get(
  '/me',
  protect,
  authorize('intern'),
  getMyApplication
);

// Create application with documents (Intern only)
router.post(
  '/',
  protect,
  authorize('intern'),
  upload.fields([
    { name: 'acceptance_letter', maxCount: 1 },
    { name: 'college_id', maxCount: 1 },
    { name: 'photo', maxCount: 1 },
  ]),
  createApplication
);

/* ===================== OFFICER ROUTES ===================== */

// Get applications by status (L&DC / Security / CISF)
router.get(
  '/',
  protect,
  authorize('lndc', 'security', 'cisf'),
  getApplications
);

// Update application status (L&DC / Security / CISF)
router.patch(
  '/:id/status',
  protect,
  authorize('lndc', 'security', 'cisf'),
  updateApplicationStatus
);

export default router;
