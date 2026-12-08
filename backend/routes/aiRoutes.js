import express from 'express';
import { chatWithAICoach } from '../controllers/aiController.js';

const router = express.Router();

router.post('/chat', chatWithAICoach);

export default router;
