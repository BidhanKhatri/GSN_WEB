import { Router } from 'express';
import { createInquiry, getInquiries } from '../controllers/inquiryController.js';

const router = Router();

router.route('/').get(getInquiries).post(createInquiry);

export default router;
