import express from 'express';
import { calculateScope, saveQuote } from '../controllers/calculatorController.js';

const router = express.Router();

router.post('/calculate', calculateScope);
router.post('/save-quote', saveQuote);

export default router;
