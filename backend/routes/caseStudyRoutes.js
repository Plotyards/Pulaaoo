import express from 'express';
import { getCaseStudies } from '../controllers/caseStudyController.js';

const router = express.Router();

router.get('/', getCaseStudies);

export default router;
