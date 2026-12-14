import express from 'express';
import {
  registerEditor,
  getEditorProfile,
  listEditors,
  getEditorWorkPool,
  claimOrderAsEditor,
  deliverOrderAsEditor
} from '../controllers/editorController.js';

const router = express.Router();

router.post('/register', registerEditor);
router.get('/profile', getEditorProfile);
router.get('/work-pool', getEditorWorkPool);
router.post('/claim-order/:orderId', claimOrderAsEditor);
router.post('/deliver-order/:orderId', deliverOrderAsEditor);
router.get('/', listEditors);

export default router;
