import { Router } from 'express';
import { listProducts, getProduct, listProductCategories } from '../controllers/productController.js';

const router = Router();

router.get('/', listProducts);
router.get('/categories', listProductCategories);
router.get('/:id', getProduct);

export default router;
