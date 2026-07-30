import { Router } from 'express';
import { getMessages, sendMessage } from '../controllers/messageController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = Router();

router.use(protect);
router.get('/:id', getMessages);
router.post('/', sendMessage);

export default router;
