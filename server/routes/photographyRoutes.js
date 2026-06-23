import { Router } from 'express';
import { listPhotographers, getPhotographer, listPhotographyCategories } from '../controllers/photographyController.js';
const router = Router();
router.get('/', listPhotographers);
router.get('/categories', listPhotographyCategories);
router.get('/:id', getPhotographer);
export default router;
