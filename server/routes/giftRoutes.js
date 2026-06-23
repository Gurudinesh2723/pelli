import { Router } from 'express';
import { listGifts, getGift, listGiftCategories } from '../controllers/giftController.js';
const router = Router();
router.get('/', listGifts);
router.get('/categories', listGiftCategories);
router.get('/:id', getGift);
export default router;
