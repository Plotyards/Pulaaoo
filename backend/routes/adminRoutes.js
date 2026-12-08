import express from 'express';
import {
  getAuditLogs,
  getStaffAccounts,
  createStaffAccount,
  updateStaffAccount,
  deleteStaffAccount
} from '../controllers/adminController.js';

const router = express.Router();

router.get('/audit-logs', getAuditLogs);
router.get('/staff', getStaffAccounts);
router.post('/staff', createStaffAccount);
router.patch('/staff/:id', updateStaffAccount);
router.delete('/staff/:id', deleteStaffAccount);

export default router;
