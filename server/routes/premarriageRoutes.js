import { Router } from 'express';
import { listPackages, getPackage, listPremarriageCategories } from '../controllers/premarriageController.js';
const router = Router();
router.get('/', listPackages);
router.get('/categories', listPremarriageCategories);
router.get('/:id', getPackage);
export default router;
