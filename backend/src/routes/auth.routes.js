import express from 'express';
import {
  loginUser,
  createIntern,
} from '../controllers/auth.controller.js';
import { protect, authorize } from '../middleware/auth.middleware.js';

const router = express.Router();

router.post('/login', loginUser);
router.post('/create-intern', protect, authorize('lndc'), createIntern);

export default router;