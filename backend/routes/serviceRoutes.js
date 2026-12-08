import express from 'express';
import { getServices, updateService } from '../controllers/serviceController.js';

const router = express.Router();

router.get('/', getServices);
router.put('/:id', updateService);

export default router;
