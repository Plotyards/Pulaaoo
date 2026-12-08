import express from 'express';
import {
  createOrder,
  getOrders,
  getOrderById,
  updateOrderStatus,
  assignOrder,
  deliverOrder,
  addMessage,
  addReview
} from '../controllers/orderController.js';

const router = express.Router();

router.post('/', createOrder);
router.get('/', getOrders);
router.get('/:id', getOrderById);
router.patch('/:id/status', updateOrderStatus);
router.patch('/:id/assign', assignOrder);
router.patch('/:id/deliver', deliverOrder);
router.post('/:id/messages', addMessage);
router.post('/:id/review', addReview);

export default router;
