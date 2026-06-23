import { Router } from 'express';
import { listJewellery, getJewelleryItem, listJewelleryCategories } from '../controllers/jewelleryController.js';

const router = Router();

router.get('/', listJewellery);
router.get('/categories', listJewelleryCategories);
router.get('/:id', getJewelleryItem);

export default router;
