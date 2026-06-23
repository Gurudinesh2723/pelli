import { Router } from 'express';
import { listCaterers, getCaterer, listCateringCategories } from '../controllers/cateringController.js';
const router = Router();
router.get('/', listCaterers);
router.get('/categories', listCateringCategories);
router.get('/:id', getCaterer);
export default router;
