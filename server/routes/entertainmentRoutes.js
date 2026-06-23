import { Router } from 'express';
import { listEntertainers, getEntertainer, listEntertainmentCategories } from '../controllers/entertainmentController.js';
const router = Router();
router.get('/', listEntertainers);
router.get('/categories', listEntertainmentCategories);
router.get('/:id', getEntertainer);
export default router;
