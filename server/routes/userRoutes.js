import { Router } from 'express';
import { registerUser, loginUser, listAllUsers } from '../controllers/userController.js';

const router = Router();

router.post('/register', registerUser);
router.post('/login', loginUser);
router.get('/admin', listAllUsers);

export default router;
