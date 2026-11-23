import express from 'express';
import {
  getTalents,
  getTalentById,
  createTalent
} from '../controllers/talentController.js';

const router = express.Router();

router.route('/')
  .get(getTalents)
  .post(createTalent);

router.route('/:id')
  .get(getTalentById);

export default router;
