import express from 'express';
import upload from '../config/multer.js';
import {
  createApplication,
  getApplications,
  updateApplicationStatus,
} from '../controllers/application.controller.js';

const router = express.Router();

// Create application WITH documents
router.post(
  '/',
  upload.fields([
    { name: 'acceptance_letter', maxCount: 1 },
    { name: 'college_id', maxCount: 1 },
    { name: 'photo', maxCount: 1 },
  ]),
  createApplication
);

router.get('/', getApplications);
router.patch('/:id/status', updateApplicationStatus);

export default router;
