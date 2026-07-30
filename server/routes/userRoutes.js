import { Router } from 'express';
import { getUserById, getUsers, updateProfile } from '../controllers/userController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = Router();

router.use(protect);
router.get('/', getUsers);
router.patch('/profile', updateProfile);
router.get('/:id', getUserById);

export default router;
