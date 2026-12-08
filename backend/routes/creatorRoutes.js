import express from 'express';
import {
  registerCreator,
  getCreators,
  updateCreator,
  sendGmailOtp,
  verifyGmailOtp,
  getEmailNotificationLogs
} from '../controllers/creatorController.js';

const router = express.Router();

router.post('/register', registerCreator);
router.post('/send-otp', sendGmailOtp);
router.post('/verify-otp', verifyGmailOtp);
router.get('/email-logs', getEmailNotificationLogs);
router.get('/', getCreators);
router.put('/:id', updateCreator);

export default router;
