import express from 'express';
import {
  createBooking,
  getBookings,
  updateBookingStatus,
  deleteBooking,
  getBookingStats
} from '../controllers/bookingController.js';

const router = express.Router();

router.route('/')
  .post(createBooking)
  .get(getBookings);

router.get('/stats', getBookingStats);

router.route('/:id')
  .patch(updateBookingStatus)
  .delete(deleteBooking);

export default router;
