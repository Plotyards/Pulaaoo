import express from 'express';
import {
  calculateShootCost,
  createShootBooking,
  getShootBookings
} from '../controllers/shootController.js';

const router = express.Router();

router.post('/calculate', calculateShootCost);
router.route('/')
  .post(createShootBooking)
  .get(getShootBookings);

export default router;
