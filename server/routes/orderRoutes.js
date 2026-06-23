import { Router } from 'express';
import { createOrder, getUserOrders, listAllOrders } from '../controllers/orderController.js';

const router = Router();

router.post('/', createOrder);
router.get('/admin', listAllOrders);
router.get('/:email', getUserOrders);

export default router;
