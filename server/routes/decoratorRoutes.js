import { Router } from 'express';
import { listDecorators, getDecorator, listDecoratorCategories } from '../controllers/decoratorController.js';
const router = Router();
router.get('/', listDecorators);
router.get('/categories', listDecoratorCategories);
router.get('/:id', getDecorator);
export default router;
